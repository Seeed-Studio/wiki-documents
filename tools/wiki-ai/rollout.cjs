#!/usr/bin/env node
'use strict';

/**
 * Staged country rollout for the Wiki AI gateway.
 *
 *   node rollout.cjs status  [--hours 24] [--json]
 *   node rollout.cjs advance [--hours 24] [--apply] [--confirm-eu-privacy]
 *
 * Stages: 1 US; 2 adds GB, CA, AU, IN and JP; 3 adds the EU and Switzerland; 4 opens every country ("*"). A stage
 * moves on once it has been held for --hours and the gates passed over that time, measured from the gateway's
 * per-minute metrics.jsonl: chat p95 under 45 s, queue wait p95 under 20 s, chat errors under 2%, model 429s under
 * 1% of model calls, and worker event-loop delay p99 under 200 ms. The EU stage also needs --confirm-eu-privacy.
 * `advance` without --apply only reports. The gateway reads the changed countryAllow without a restart.
 */

const fs = require('fs');
const path = require('path');

const EU = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'];
const FIRST_WAVE = ['US', 'GB', 'CA', 'AU', 'IN', 'JP'];
const STAGES = [
  {name: 'US', countries: ['US']},
  {name: 'English-speaking countries and Japan', countries: FIRST_WAVE},
  {name: 'EU and Switzerland', countries: [...FIRST_WAVE, ...EU, 'CH'], privacy: true},
  {name: 'Every country', countries: ['*']},
];
const GATES = {chatP95Seconds: 45, queueP95Seconds: 20, errorRate: 0.02, llmRateLimited: 0.01, loopP99Ms: 200, minChats: 10};
const FAILED = ['chat_failed', 'chat_upstream_busy', 'chat_refused_queue_full', 'chat_refused_too_long', 'chat_refused_no_workers'];

function percentile(values, fraction) {
  if (!values.length) {
    return 0;
  }
  const sorted = [...values].sort((left, right) => left - right);
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * fraction))];
}

function sameCountries(left, right) {
  return [...left].sort().join(',') === [...right].sort().join(',');
}

function stageOf(countryAllow) {
  return STAGES.findIndex((stage) => sameCountries(stage.countries, countryAllow || []));
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  fs.writeFileSync(`${file}.tmp`, `${JSON.stringify(value, null, 2)}\n`, {mode: 0o600});
  fs.renameSync(`${file}.tmp`, file);
}

/** The gate measures over the last `hours` of metrics.jsonl. */
function measure(metricsFile, hours, now = Date.now()) {
  const since = now - hours * 3600000;
  const chats = [];
  const waits = [];
  const loops = [];
  const counts = Object.create(null);
  let llmCalls = 0;
  let llmRateLimited = 0;
  let minutes = 0;
  let text = '';
  try {
    text = fs.readFileSync(metricsFile, 'utf8');
  } catch {
    text = '';
  }
  for (const line of text.split('\n')) {
    if (!line.trim()) {
      continue;
    }
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    if (Date.parse(row.ts) < since) {
      continue;
    }
    minutes += 1;
    chats.push(...(row.chatSeconds || []));
    waits.push(...(row.queueSeconds || []));
    for (const [name, value] of Object.entries(row.counts || {})) {
      counts[name] = (counts[name] || 0) + value;
    }
    const signals = row.signals || {};
    llmCalls += signals.llmCalls || 0;
    llmRateLimited += signals.llmRateLimited || 0;
    if (signals.llmCalls || signals.loopP99) {
      loops.push(signals.loopP99 || 0);
    }
  }
  const failed = FAILED.reduce((total, name) => total + (counts[name] || 0), 0);
  const answered = counts.chat_completed || 0;
  return {
    hoursCovered: Math.round((minutes / 60) * 10) / 10,
    chats: answered,
    failed,
    chatP95Seconds: percentile(chats, 0.95),
    queueP95Seconds: percentile(waits, 0.95),
    errorRate: answered + failed ? failed / (answered + failed) : 0,
    llmRateLimited: llmCalls ? llmRateLimited / llmCalls : 0,
    loopP99Ms: percentile(loops, 0.95),
    availability: {open: counts.availability_open || 0, busy: counts.availability_busy || 0, closed: counts.availability_closed || 0},
  };
}

/** Why the measured window does not allow the next stage; empty when it does. */
function blockers(measured, heldHours, hours) {
  const reasons = [];
  if (heldHours < hours) {
    reasons.push(`the stage has been held ${heldHours.toFixed(1)} h of ${hours} h`);
  }
  if (measured.hoursCovered < hours * 0.8) {
    reasons.push(`metrics cover ${measured.hoursCovered} h of ${hours} h`);
  }
  if (measured.chats < GATES.minChats) {
    reasons.push(`${measured.chats} answered chats, fewer than ${GATES.minChats}`);
  }
  if (measured.chatP95Seconds >= GATES.chatP95Seconds) {
    reasons.push(`chat p95 ${measured.chatP95Seconds} s is not under ${GATES.chatP95Seconds} s`);
  }
  if (measured.queueP95Seconds >= GATES.queueP95Seconds) {
    reasons.push(`queue wait p95 ${measured.queueP95Seconds} s is not under ${GATES.queueP95Seconds} s`);
  }
  if (measured.errorRate >= GATES.errorRate) {
    reasons.push(`chat errors ${(measured.errorRate * 100).toFixed(1)}% are not under ${GATES.errorRate * 100}%`);
  }
  if (measured.llmRateLimited >= GATES.llmRateLimited) {
    reasons.push(`model 429s ${(measured.llmRateLimited * 100).toFixed(1)}% are not under ${GATES.llmRateLimited * 100}%`);
  }
  if (measured.loopP99Ms >= GATES.loopP99Ms) {
    reasons.push(`event-loop delay p99 ${measured.loopP99Ms} ms is not under ${GATES.loopP99Ms} ms`);
  }
  return reasons;
}

function rollout(command, options) {
  const configPath = options.config || path.join(__dirname, 'gateway.config.local.json');
  const config = readJson(configPath, null);
  if (!config) {
    throw new Error(`Cannot read ${configPath}.`);
  }
  const stateDir = path.dirname(config.stateFile || configPath);
  const metricsFile = config.metricsFile || path.join(stateDir, 'metrics.jsonl');
  const stateFile = options.stateFile || path.join(stateDir, 'rollout-state.json');
  const now = options.now || Date.now();
  const index = stageOf(config.countryAllow);
  let state = readJson(stateFile, null);
  if (!state || state.stage !== index) {
    state = {stage: index, since: new Date(now).toISOString()};
    writeJson(stateFile, state);
  }
  const heldHours = (now - Date.parse(state.since)) / 3600000;
  const measured = measure(metricsFile, options.hours, now);
  const next = index >= 0 && index < STAGES.length - 1 ? STAGES[index + 1] : null;
  const reasons = index < 0 ? ['countryAllow does not match a rollout stage'] : next ? blockers(measured, heldHours, options.hours) : ['every country is already open'];
  if (next && next.privacy && !options.confirmEuPrivacy) {
    reasons.push('confirm the privacy notice and data retention for EU visitors with --confirm-eu-privacy');
  }
  const report = {
    stage: index >= 0 ? {number: index + 1, name: STAGES[index].name} : null,
    since: state.since,
    heldHours: Math.round(heldHours * 10) / 10,
    next: next ? {number: index + 2, name: next.name, countries: next.countries} : null,
    measured,
    gates: GATES,
    ready: reasons.length === 0,
    blockers: reasons,
    applied: false,
  };
  if (command === 'advance' && options.apply && report.ready) {
    const stamp = new Date(now).toISOString().replace(/[-:]/g, '').slice(0, 15);
    fs.copyFileSync(configPath, `${configPath}.before-rollout-${stamp}`);
    writeJson(configPath, {...config, countryAllow: next.countries});
    writeJson(stateFile, {stage: index + 1, since: new Date(now).toISOString()});
    report.applied = true;
  }
  return report;
}

function print(report) {
  const lines = [];
  lines.push(report.stage ? `Stage ${report.stage.number}: ${report.stage.name}, held ${report.heldHours} h since ${report.since}` : 'Custom countryAllow');
  const m = report.measured;
  lines.push(`Over ${m.hoursCovered} h: ${m.chats} answered chats, ${m.failed} failed; chat p95 ${m.chatP95Seconds} s; queue p95 ${m.queueP95Seconds} s; ` +
    `errors ${(m.errorRate * 100).toFixed(1)}%; model 429s ${(m.llmRateLimited * 100).toFixed(1)}%; event-loop p99 ${m.loopP99Ms} ms`);
  lines.push(`Availability answers: ${m.availability.open} open, ${m.availability.busy} busy, ${m.availability.closed} closed`);
  if (report.next) {
    lines.push(report.ready ? `Ready for stage ${report.next.number}: ${report.next.name}.` : `Stage ${report.next.number} (${report.next.name}) waits: ${report.blockers.join('; ')}.`);
  }
  if (report.applied) {
    lines.push(`countryAllow is now ${report.next.countries.join(', ')}.`);
  }
  return lines.join('\n');
}

function parseArgs(argv) {
  const options = {hours: 24, apply: false, confirmEuPrivacy: false, json: false};
  const command = argv[0];
  for (let index = 1; index < argv.length; index += 1) {
    const flag = argv[index];
    if (flag === '--hours') {
      options.hours = Number(argv[++index]);
    } else if (flag === '--config') {
      options.config = argv[++index];
    } else if (flag === '--apply') {
      options.apply = true;
    } else if (flag === '--confirm-eu-privacy') {
      options.confirmEuPrivacy = true;
    } else if (flag === '--json') {
      options.json = true;
    } else {
      throw new Error(`Unknown option ${flag}.`);
    }
  }
  if (!['status', 'advance'].includes(command) || !Number.isFinite(options.hours) || options.hours < 1 || options.hours > 168) {
    throw new Error('Usage: node rollout.cjs status|advance [--hours 24] [--apply] [--confirm-eu-privacy] [--json]');
  }
  return {command, options};
}

if (require.main === module) {
  try {
    const {command, options} = parseArgs(process.argv.slice(2));
    const report = rollout(command, options);
    console.log(options.json ? JSON.stringify(report, null, 2) : print(report));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}

module.exports = {STAGES, GATES, measure, rollout, stageOf};
