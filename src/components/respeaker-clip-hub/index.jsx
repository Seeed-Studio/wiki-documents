import React, { useCallback, useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { useHistory, useLocation } from '@docusaurus/router';
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCode,
  FiCopy,
  FiCpu,
  FiGithub,
  FiHelpCircle,
  FiMic,
} from 'react-icons/fi';
import copy from './content';
import {
  guideHref,
  guides,
  heroAngles,
  homeGuides,
  hubRoutes,
  projects,
  projectSubmitUrl,
  source,
  tools,
  tutorialGroups,
} from './data';
import {
  GradientButton,
  HeroBackground,
  TiltCard,
  glass,
} from './Effects';
import { HaloTabs, Segmented } from './HaloTabs';
import { AgentTerminal } from './AgentTerminal';
import { AgentIcon } from './AgentIcons';
import HubSearch from './Search';
import styles from './styles.module.css';

const icons = { mic: FiMic, code: FiCode, chip: FiCpu };
const artPath = 'https://files.seeedstudio.com/wiki/reSpeaker_Clip/clip_hub/';
const product = 'reSpeaker Clip';

export function normalizeClipLocale(locale) {
  const value = String(locale || 'en').toLowerCase();

  if (value === 'cn' || value === 'zh-cn' || value.startsWith('zh-')) {
    return 'cn';
  }

  if (value === 'ja' || value.startsWith('ja-')) return 'ja';
  if (value === 'es' || value.startsWith('es-')) return 'es';

  if (value === 'pt' || value === 'pt-br' || value === 'pt_br' || value.startsWith('pt-')) {
    return 'pt-br';
  }

  return 'en';
}

function projectCopy(item, locale) {
  return item[locale] || item.en;
}

function terminalLinesFor(tool, locale) {
  const lines = tool.terminalLines;
  if (Array.isArray(lines)) return lines;
  return lines[locale] || lines.en || [];
}

function Navigation({ page, text }) {
  return (
    <div className={styles.navWrap}>
      <nav className={`${glass} ${styles.nav}`} data-glass="" aria-label={text.navLabel}>
        <div className={styles.navLinks}>
          {['home', 'tutorials', 'agents', 'projects'].map((key) => (
            <Link key={key} to={hubRoutes[key]} aria-current={key === page ? 'page' : undefined}>
              {text.nav[key]}
            </Link>
          ))}
        </div>
        <span className={styles.brand}>
          <span className={styles.brandDot} aria-hidden="true" />
          <FiMic aria-hidden="true" />
          <span>{product}</span>
        </span>
      </nav>
    </div>
  );
}

// Unified clickable liquid-glass card used across Home (Tutorials, Agents, FAQ) and Tutorials page.
// `brandIcon` renders an official agent mark in its own badge so it keeps its
// brand colours rather than inheriting the accent-green `.hubCardTag` colour.
function HubLinkCard({ to, tag, icon, brandIcon, title, description, footer }) {
  return (
    <TiltCard as={Link} to={to} className={`${glass} ${styles.hubCard}`} data-glass="">
      {brandIcon ? (
        <div className={styles.hubCardTop}>
          <span className={styles.hubCardBrandBadge}>{brandIcon}</span>
          <span className={styles.hubCardBrandMeta}>
            <span className={styles.hubCardBrandTag}>{tag}</span>
            <FiArrowRight className={styles.hubCardArrow} aria-hidden="true" />
          </span>
        </div>
      ) : (
        <div className={styles.hubCardTop}>
          <span className={styles.hubCardTag}>
            {icon && <span className={styles.hubCardIcon} aria-hidden="true">{icon}</span>}
            <span>{tag}</span>
          </span>
          <FiArrowRight className={styles.hubCardArrow} aria-hidden="true" />
        </div>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      {footer && <span className={styles.hubCardFoot}>{footer}</span>}
    </TiltCard>
  );
}

// Unified clickable liquid-glass card for Community Projects on Home (entire card jumps to project guide).
function HomeProjectCard({ item, locale, text }) {
  const image = useBaseUrl(`${artPath}${item.cover || ''}`);
  const { title, description } = projectCopy(item, locale);
  const destination = item.guide || hubRoutes.projects;

  return (
    <TiltCard as={Link} to={destination} className={`${glass} ${styles.hubProjectCard}`} data-glass="">
      {item.cover && (
        <div className={styles.projectCoverWrap}>
          <img className={styles.projectCover} src={image} alt="" width="800" height="450" loading="lazy" />
        </div>
      )}
      <div className={styles.projectBody}>
        <div className={styles.hubCardTop}>
          <span className={styles.category}>{text.categories[item.category]}</span>
          <FiArrowRight className={styles.hubCardArrow} aria-hidden="true" />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className={styles.author}>{item.author}</span>
      </div>
    </TiltCard>
  );
}

// Full project card on the /projects page (keeps explicit Tutorial / Source code / Demo links).
function ProjectDetailCard({ item, locale, text }) {
  const image = useBaseUrl(`${artPath}${item.cover || ''}`);
  const { title, description } = projectCopy(item, locale);

  return (
    <TiltCard as="article" className={`${glass} ${styles.projectCard}`} data-glass="">
      {item.cover && (
        <div className={styles.projectCoverWrap}>
          <img className={styles.projectCover} src={image} alt="" width="800" height="450" loading="lazy" />
        </div>
      )}
      <div className={styles.projectBody}>
        <span className={styles.category}>{text.categories[item.category]}</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <p className={styles.author}>{item.author}</p>
        <div className={styles.projectLinks}>
          {item.guide && (
            <Link to={item.guide}>
              {text.guide}
              <FiArrowRight aria-hidden="true" />
            </Link>
          )}
          {item.code && (
            <Link href={item.code}>
              {text.code}
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          )}
          {item.demo && (
            <Link href={item.demo}>
              {text.demo}
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </TiltCard>
  );
}

function PromptCopyBox({ text }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.promptBlock}>
      <div className={styles.promptHeader}>
        <h3>{text.promptTitle}</h3>
        <button type="button" className={styles.copyButton} onClick={handleCopy}>
          {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          <span>{copied ? text.copied : text.copyPrompt}</span>
        </button>
      </div>
      <pre className={styles.prompt}>{text.prompt}</pre>
      <p className={styles.expected}>{text.expected}</p>
    </div>
  );
}

// Dedicated interactive Agent workbench rendered exclusively on /respeaker_clip_hub/agents/.
function AgentWorkbench({ text, locale }) {
  const { search, pathname, hash } = useLocation();
  const history = useHistory();
  const validIds = tools.map((t) => t.id);

  // Start with 'codex' to match SSG HTML during hydration, then sync from ?agent=.
  const [selected, setSelected] = useState('codex');

  useEffect(() => {
    const param = new URLSearchParams(search).get('agent');
    if (param && validIds.includes(param)) {
      setSelected(param);
    }
  }, [search]);

  function handleChange(id) {
    setSelected(id);
    const params = new URLSearchParams(search);
    params.set('agent', id);
    history.replace({ pathname, search: params.toString(), hash });
  }

  const tabItems = tools.map((tool) => ({
    id: tool.id,
    label: tool.name,
    icon: <AgentIcon id={tool.id} size={16} />,
    content: (
      <div className={styles.agentSplit}>
        <div className={`${glass} ${styles.agentStepsPane}`} data-glass="">
          <ol className={styles.agentStepList}>
            <li>
              <span className={styles.stepNum} aria-hidden="true">01</span>
              <div className={styles.stepBody}>
                <Link href={tool.setup}>
                  {text.setup}
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </li>
            <li>
              <span className={styles.stepNum} aria-hidden="true">02</span>
              <div className={styles.stepBody}>
                <span>
                  {text.repository}{' '}
                  <Link href={source}>
                    GitHub
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </span>
                <code className={styles.cloneCommand}>{`git clone ${source}.git`}</code>
              </div>
            </li>
            <li>
              <span className={styles.stepNum} aria-hidden="true">03</span>
              <div className={styles.stepBody}>
                <span>{text.openTool[tool.id]}</span>
                <code className={styles.cloneCommand}>{tool.command}</code>
              </div>
            </li>
          </ol>
          <PromptCopyBox text={text} />
          <div className={styles.agentPaneLinks}>
            <Link className={styles.textLink} href={`${source}/blob/main/skills/clip-sdk/SKILL.md`}>
              {text.sdkSkill}
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.agentTerminalPane}>
          <AgentTerminal
            agentName={tool.name}
            command={tool.command}
            lines={terminalLinesFor(tool, locale)}
            replayLabel={text.replay}
            demoLabel={text.terminalDemo(tool.name)}
          />
        </div>
      </div>
    ),
  }));

  return (
    <HaloTabs
      items={tabItems}
      value={selected}
      onChange={handleChange}
      ariaLabel={text.tabsLabel}
    />
  );
}

function Home({ locale, text, title, description }) {
  const [angleId, setAngleId] = useState('dual');
  const home = text.home;

  const angleUrls = {
    dual: useBaseUrl(`${artPath}clip_hero_render.webp`),
    front: useBaseUrl(`${artPath}clip_front_render.webp`),
    clip: useBaseUrl(`${artPath}clip_magnetic_render.webp`),
    patch: useBaseUrl(`${artPath}clip_patch_render.webp`),
    lanyard: useBaseUrl(`${artPath}clip_lanyard_render.webp`),
    dock: useBaseUrl(`${artPath}clip_dock_render.webp`),
  };

  const activeAngle = heroAngles.find((a) => a.id === angleId) ?? heroAngles[0];
  const angleItems = heroAngles.map((angle) => ({
    id: angle.id,
    label: home.angles[angle.id],
  }));

  return (
    <>
      <header className={styles.heroStage}>
        <div className={styles.heroInner}>
          <div className={styles.hero}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>{home.eyebrow}</span>
              </span>
              <h1>
                <span className={styles.heroBrandLine}>
                  reSpeaker <strong>Clip</strong>
                </span>
                <span className={styles.heroSubTitle}>{title.slice(product.length).trim()}</span>
              </h1>
              <p className={styles.heroLead}>{description}</p>
              <div className={styles.actions}>
                <GradientButton to={hubRoutes.tutorials}>
                  {home.primary}
                  <FiArrowRight aria-hidden="true" />
                </GradientButton>
                <GradientButton variant="secondary" href={source}>
                  <FiGithub aria-hidden="true" />
                  {home.github}
                </GradientButton>
              </div>
            </div>

            <div className={styles.heroVisualColumn}>
              <div className={styles.heroArt}>
                <img
                  key={activeAngle.id}
                  src={angleUrls[activeAngle.id]}
                  width={activeAngle.width}
                  height={activeAngle.height}
                  alt={`${product} — ${home.angles[activeAngle.id]}`}
                  fetchPriority="high"
                />
              </div>
              <Segmented
                ariaLabel={home.angleLabel}
                value={activeAngle.id}
                onChange={setAngleId}
                items={angleItems}
              />
            </div>
          </div>
        </div>
      </header>

      <div className={styles.homeBody}>
        <section className={styles.homeBand}>
          <div className={styles.bandHead}>
            <div>
              <h2>{home.guideTitle}</h2>
              <p className={styles.bandIntro}>{home.guideIntro}</p>
            </div>
            <div className={styles.bandActions}>
              <HubSearch text={text} locale={locale} compact />
              <Link to={hubRoutes.tutorials} className={styles.textLink}>
                {home.guideLink}
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className={styles.cardGrid3}>
            {homeGuides.map(({ key, group }) => {
              const [guideTitle, guideDesc] = text.tutorials.guides[key];
              const groupMeta = tutorialGroups.find((g) => g.id === group);
              const Icon = groupMeta ? icons[groupMeta.icon] : FiCode;
              return (
                <HubLinkCard
                  key={key}
                  to={guideHref(key, text.tutorials.anchors)}
                  tag={home.groupShort[group]}
                  icon={<Icon />}
                  title={guideTitle}
                  description={guideDesc}
                />
              );
            })}
          </div>
        </section>

        <section className={styles.homeBand}>
          <div className={styles.bandHead}>
            <div>
              <h2>{home.agentTitle}</h2>
              <p className={styles.bandIntro}>{home.agentIntro}</p>
            </div>
            <Link to={hubRoutes.agents} className={styles.textLink}>
              {home.agentLink}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.cardGrid4}>
            {tools.map((tool) => {
              const [mode, summary] = home.agentCards[tool.id];
              return (
                <HubLinkCard
                  key={tool.id}
                  to={`${hubRoutes.agents}?agent=${tool.id}#develop`}
                  tag={mode}
                  brandIcon={<AgentIcon id={tool.id} size={22} />}
                  title={tool.name}
                  description={summary}
                  footer={tool.command}
                />
              );
            })}
          </div>
        </section>

        <section className={styles.homeBand}>
          <div className={styles.bandHead}>
            <div>
              <h2>{home.projectTitle}</h2>
              <p className={styles.bandIntro}>{home.projectIntro}</p>
            </div>
            <Link to={hubRoutes.projects} className={styles.textLink}>
              {home.projectLink}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.cardGrid3}>
            {projects.map((item) => (
              <HomeProjectCard key={item.id} item={item} locale={locale} text={text.projects} />
            ))}
          </div>
        </section>

        <section className={styles.homeBand}>
          <HubLinkCard
            to={guides.faq}
            tag={home.faqTag}
            icon={<FiHelpCircle />}
            title={home.faqTitle}
            description={home.faqDesc}
          />
        </section>
      </div>
    </>
  );
}

function Tutorials({ text }) {
  return (
    <div className={styles.tutorials}>
      {tutorialGroups.map(({ id, icon, keys }) => {
        const Icon = icons[icon];
        const [title, description] = text.group[id];

        return (
          <section key={id} className={styles.tutorialBand}>
            <div className={styles.tutorialBandHead}>
              <Icon className={styles.guideIcon} aria-hidden="true" />
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </div>
            <div className={styles.cardGrid2}>
              {keys.map((key, idx) => {
                const [guideTitle, guideDesc] = text.guides[key];
                return (
                  <HubLinkCard
                    key={key}
                    to={guideHref(key, text.anchors)}
                    tag={String(idx + 1).padStart(2, '0')}
                    title={guideTitle}
                    description={guideDesc}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Workflow({ title, steps, to, label }) {
  return (
    <TiltCard as="section" className={`${glass} ${styles.workflow}`} data-glass="">
      <h3>{title}</h3>
      <ol>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <Link className={styles.textLink} to={to}>
        {label}
        <FiArrowRight aria-hidden="true" />
      </Link>
    </TiltCard>
  );
}

function Agents({ text, locale }) {
  return (
    <>
      <nav className={styles.jumpLinks} aria-label={text.sections}>
        <Link className={glass} to="#voice">
          {text.voiceTitle}
          <FiArrowDown aria-hidden="true" />
        </Link>
        <Link className={glass} to="#develop">
          {text.developTitle}
          <FiArrowDown aria-hidden="true" />
        </Link>
      </nav>

      <section className={styles.section}>
        <h2>
          <Link id="voice" to="#voice" className={styles.headingAnchor}>
            {text.voiceTitle}
          </Link>
        </h2>
        <p className={styles.sectionIntro}>{text.voiceIntro}</p>
        <div className={styles.workflowGrid}>
          <Workflow
            title={text.voicePlugin}
            steps={text.dshSteps}
            to={guides.dsh}
            label={text.dshGuide}
          />
          <Workflow
            title={text.voiceManual}
            steps={text.manualSteps}
            to={text.transcriptionAnchor ? `${guides.start}#${text.transcriptionAnchor}` : guides.start}
            label={text.transcriptionGuide}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>
          <Link id="develop" to="#develop" className={styles.headingAnchor}>
            {text.developTitle}
          </Link>
        </h2>
        <p className={styles.sectionIntro}>{text.developIntro}</p>
        <AgentWorkbench text={text} locale={locale} />
        <section className={`${glass} ${styles.firmware}`} data-glass="">
          <h3>
            <Link href={`${source}/blob/main/skills/clip-dev/SKILL.md`}>
              {text.firmwareSkill}
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </h3>
          <p>{text.firmwareIntro}</p>
          <Link className={styles.textLink} to={guides.at}>
            {text.atGuide}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </section>
      </section>
    </>
  );
}

function Projects({ locale, text }) {
  const [category, setCategory] = useState('');
  const visible = category ? projects.filter((item) => item.category === category) : projects;

  return (
    <>
      <div className={`${glass} ${styles.submission}`} data-glass="">
        <GradientButton href={projectSubmitUrl}>
          <FiGithub aria-hidden="true" />
          {text.submit}
          <FiArrowUpRight aria-hidden="true" />
        </GradientButton>
        <p>{text.review}</p>
      </div>
      <div className={styles.filters}>
        <label htmlFor="clip-project-use-case">{text.filter}</label>
        <select
          id="clip-project-use-case"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">{text.all}</option>
          {Object.entries(text.categories).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button type="button" onClick={() => setCategory('')} disabled={!category}>
          {text.clear}
        </button>
        <span className={styles.resultCount} role="status">
          {text.status(visible.length)}
        </span>
      </div>
      {visible.length ? (
        <div className={styles.cardGrid3}>
          {visible.map((item) => (
            <ProjectDetailCard key={item.id} item={item} locale={locale} text={text} />
          ))}
        </div>
      ) : (
        <p className={`${glass} ${styles.empty}`}>{text.empty}</p>
      )}
    </>
  );
}

export default function ClipHub({ page }) {
  const { i18n } = useDocusaurusContext();
  const activeLocale = normalizeClipLocale(i18n.currentLocale);
  const text = copy[activeLocale] || copy.en;
  const {
    frontMatter: { title, description },
  } = useDoc();

  // Delegated pointer caustic tracker for every [data-glass] surface.
  const onPointerMove = useCallback((event) => {
    if (event.pointerType !== 'mouse') return;
    const surface = event.target?.closest?.('[data-glass]');
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    surface.style.setProperty('--gx', `${event.clientX - rect.left}px`);
    surface.style.setProperty('--gy', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <div className={styles.hub} data-page={page} onPointerMove={onPointerMove}>
      <HeroBackground />
      <div className={styles.hubLayer}>
        <Navigation page={page} text={text} />
        {page === 'home' ? (
          <Home locale={activeLocale} text={text} title={title} description={description} />
        ) : (
          <div className={styles.pageBody}>
            <header className={styles.pageHeader}>
              <h1>{title}</h1>
              <p>{description}</p>
            </header>
            {page === 'tutorials' && <Tutorials text={text.tutorials} />}
            {page === 'agents' && <Agents text={text.agents} locale={activeLocale} />}
            {page === 'projects' && <Projects locale={activeLocale} text={text.projects} />}
          </div>
        )}
      </div>
    </div>
  );
}
