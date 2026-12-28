'use strict';

// Builds a small real MMDB file for tests. Production lookups never call this.

const MARKER = Buffer.from([0xab, 0xcd, 0xef, 0x4d, 0x61, 0x78, 0x4d, 0x69, 0x6e, 0x64, 0x2e, 0x63, 0x6f, 0x6d]);

function encodeHeader(type, size) {
  let flag = size;
  let extra = Buffer.alloc(0);
  if (size >= 65821) {
    const rest = size - 65821;
    flag = 31;
    extra = Buffer.from([(rest >> 16) & 0xff, (rest >> 8) & 0xff, rest & 0xff]);
  } else if (size >= 285) {
    const rest = size - 285;
    flag = 30;
    extra = Buffer.from([(rest >> 8) & 0xff, rest & 0xff]);
  } else if (size >= 29) {
    flag = 29;
    extra = Buffer.from([size - 29]);
  }
  if (type <= 7) {
    return Buffer.concat([Buffer.from([(type << 5) | flag]), extra]);
  }
  return Buffer.concat([Buffer.from([flag, type - 7]), extra]);
}

function encodeString(text) {
  const payload = Buffer.from(String(text), 'utf8');
  return Buffer.concat([encodeHeader(2, payload.length), payload]);
}

function encodeUint(type, value) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error('uint');
  }
  if (value === 0) {
    return encodeHeader(type, 0);
  }
  const bytes = [];
  let rest = value;
  while (rest > 0) {
    bytes.push(rest & 0xff);
    rest = Math.floor(rest / 256);
  }
  bytes.reverse();
  return Buffer.concat([encodeHeader(type, bytes.length), Buffer.from(bytes)]);
}

function encodeBool(value) {
  return encodeHeader(14, value ? 1 : 0);
}

function encodePointer(offset) {
  if (!Number.isInteger(offset) || offset < 0) {
    throw new Error('pointer');
  }
  if (offset < 2048) {
    return Buffer.from([(1 << 5) | ((offset >> 8) & 7), offset & 0xff]);
  }
  if (offset < 526336) {
    const adjusted = offset - 2048;
    return Buffer.from([
      (1 << 5) | (1 << 3) | ((adjusted >> 16) & 7),
      (adjusted >> 8) & 0xff,
      adjusted & 0xff,
    ]);
  }
  const adjusted = offset - 526336;
  if (adjusted > 0x7ffffff) {
    throw new Error('pointer');
  }
  return Buffer.from([
    (1 << 5) | (2 << 3) | ((adjusted >> 24) & 7),
    (adjusted >> 16) & 0xff,
    (adjusted >> 8) & 0xff,
    adjusted & 0xff,
  ]);
}

function encodeMap(entries) {
  const parts = [encodeHeader(7, entries.length)];
  for (const [key, value] of entries) {
    parts.push(encodeString(key), value);
  }
  return Buffer.concat(parts);
}

function encodeArray(items) {
  return Buffer.concat([encodeHeader(11, items.length), ...items]);
}

function encodeCountry(iso, geoname, eu) {
  return encodeMap([
    ['geoname_id', encodeUint(6, geoname)],
    ['is_in_european_union', encodeBool(eu)],
    ['names', encodeMap([['en', encodeString(iso === 'CN' ? 'China' : 'Name')]])],
    ['iso_code', encodeString(iso)],
  ]);
}

function ipv4Bits(ip) {
  const parts = ip.split('.').map((part) => Number(part));
  const bits = new Array(96).fill(0);
  for (const part of parts) {
    for (let shift = 7; shift >= 0; shift -= 1) {
      bits.push((part >> shift) & 1);
    }
  }
  return bits;
}

function ipv6Bits(ip) {
  const halves = ip.toLowerCase().split('::');
  const parseSide = (side) => (side === '' ? [] : side.split(':').map((group) => Number.parseInt(group, 16)));
  const left = parseSide(halves[0]);
  const right = halves.length === 1 ? [] : parseSide(halves[1]);
  const groups = halves.length === 1 ? left : [...left, ...new Array(8 - left.length - right.length).fill(0), ...right];
  const bits = [];
  for (const group of groups) {
    for (let shift = 15; shift >= 0; shift -= 1) {
      bits.push((group >> shift) & 1);
    }
  }
  return bits;
}

function insert(nodes, bits, dataOffset) {
  let index = 0;
  for (let i = 0; i < bits.length; i += 1) {
    const bit = bits[i];
    const last = i === bits.length - 1;
    const current = nodes[index][bit];
    if (last) {
      nodes[index][bit] = {kind: 'data', offset: dataOffset};
      return;
    }
    if (!current || current.kind !== 'node') {
      const next = nodes.length;
      nodes.push([null, null]);
      nodes[index][bit] = {kind: 'node', index: next};
      index = next;
      continue;
    }
    index = current.index;
  }
}

function encodeNode(left, right, recordSize) {
  const max = recordSize === 24 ? 0xffffff : recordSize === 28 ? 0xfffffff : 0xffffffff;
  if (left > max || right > max) {
    throw new Error('record does not fit');
  }
  if (recordSize === 24) {
    const buf = Buffer.alloc(6);
    write24(buf, 0, left);
    write24(buf, 3, right);
    return buf;
  }
  if (recordSize === 28) {
    const buf = Buffer.alloc(7);
    buf[0] = (left >> 16) & 0xff;
    buf[1] = (left >> 8) & 0xff;
    buf[2] = left & 0xff;
    buf[3] = ((left >>> 24) << 4) | ((right >>> 24) & 0x0f);
    buf[4] = (right >> 16) & 0xff;
    buf[5] = (right >> 8) & 0xff;
    buf[6] = right & 0xff;
    return buf;
  }
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(left >>> 0, 0);
  buf.writeUInt32BE(right >>> 0, 4);
  return buf;
}

function write24(buf, offset, value) {
  buf[offset] = (value >> 16) & 0xff;
  buf[offset + 1] = (value >> 8) & 0xff;
  buf[offset + 2] = value & 0xff;
}

function resolveSlot(slot, nodeCount) {
  if (!slot) {
    return nodeCount;
  }
  if (slot.kind === 'node') {
    return slot.index;
  }
  return nodeCount + 16 + slot.offset;
}

function buildCountryFixture(entries, options = {}) {
  const recordSize = options.recordSize || 24;
  const gapBytes = Number.isInteger(options.gapBytes) ? options.gapBytes : 2500;
  const countries = new Map();
  for (const entry of entries) {
    if (entry.shape === 'registered-only') {
      continue;
    }
    const stored = entry.storedIso || entry.iso;
    if (!countries.has(stored)) {
      countries.set(stored, encodeCountry(stored, entry.geoname || 1, entry.eu === true));
    }
  }
  const keys = [...countries.keys()];
  const parts = [];
  const countryOffsets = new Map();
  let cursor = 0;
  if (keys.length > 0) {
    countryOffsets.set(keys[0], 0);
    parts.push(countries.get(keys[0]));
    cursor += countries.get(keys[0]).length;
  }
  const gap = Buffer.alloc(gapBytes, 0x61);
  const gapOffset = cursor;
  parts.push(gap);
  cursor += gap.length;
  for (const key of keys.slice(1)) {
    countryOffsets.set(key, cursor);
    const blob = countries.get(key);
    parts.push(blob);
    cursor += blob.length;
  }
  const recordOffsets = [];
  const recordBlobs = [];
  for (const entry of entries) {
    recordOffsets.push(cursor);
    const stored = entry.storedIso || entry.iso;
    const fields = [
      ['continent', encodeMap([['code', encodeString('AS')], ['geoname_id', encodeUint(6, 6255147)]])],
      ['alias', encodePointer(gapOffset)],
      ['registered_country', encodeMap([['iso_code', encodeString(entry.registered || 'US')]])],
    ];
    if (entry.shape !== 'registered-only') {
      fields.push(['country', encodePointer(countryOffsets.get(stored))]);
    }
    const blob = encodeMap(fields);
    recordBlobs.push(blob);
    cursor += blob.length;
  }
  const nodes = [[null, null]];
  entries.forEach((entry, index) => {
    const bits = entry.ip.includes(':') ? ipv6Bits(entry.ip) : ipv4Bits(entry.ip);
    insert(nodes, bits, recordOffsets[index]);
  });
  const nodeCount = nodes.length;
  const tree = Buffer.concat(nodes.map((pair) => encodeNode(resolveSlot(pair[0], nodeCount), resolveSlot(pair[1], nodeCount), recordSize)));
  const metadata = encodeMap([
    ['binary_format_major_version', encodeUint(5, 2)],
    ['binary_format_minor_version', encodeUint(5, 0)],
    ['build_epoch', encodeUint(9, 1764670000)],
    ['database_type', encodeString('WikiAI-Country-Test')],
    ['description', encodeMap([['en', encodeString('Synthetic country database for Wiki AI gateway tests')]])],
    ['ip_version', encodeUint(5, 6)],
    ['languages', encodeArray([encodeString('en')])],
    ['node_count', encodeUint(6, nodeCount)],
    ['record_size', encodeUint(5, recordSize)],
  ]);
  return Buffer.concat([tree, Buffer.alloc(16), ...parts, ...recordBlobs, MARKER, metadata]);
}

module.exports = {
  buildCountryFixture,
};
