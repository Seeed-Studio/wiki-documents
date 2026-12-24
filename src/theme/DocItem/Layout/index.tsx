import React, { useEffect } from 'react';
import clsx from 'clsx';
import { useWindowSize } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import type { Props } from '@theme/DocItem/Layout';
import styles from './styles.module.css';
import Comment from '../../../components/comment';
import { useLocation } from '@docusaurus/router';
import { judgeHomePath } from '../../../utils/jsUtils';
import TopNav from '../../../components/topNav';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import CopyPageButton from 'docusaurus-plugin-copy-page-button/react';
import prepareTablesForCopyPage from '../../../utils/prepareTablesForCopyPage';
import useIsBrowser from '@docusaurus/useIsBrowser';

const CopyPageButtonAny = CopyPageButton as React.ComponentType<any>;

function toMarkdownHref(siteUrl: string, permalink?: string): string {
  const cleanPath = String(permalink || '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+$/, '');
  let mdPath: string;
  if (!cleanPath || cleanPath === '/') {
    mdPath = '/index.md';
  } else if (/\.html?$/i.test(cleanPath)) {
    mdPath = cleanPath.replace(/\.html?$/i, '.md');
  } else {
    mdPath = `${cleanPath}.md`;
  }
  return new URL(mdPath, siteUrl).toString();
}

function StableCopyPageButton({ markdownHref }: { markdownHref?: string }) {
  const [options, setOptions] = React.useState<Record<string, any> | null>(null);
  const isBrowser = useIsBrowser();

  useEffect(() => {
    // Tabs remount after hydration. Prepare their final DOM before mounting the
    // plugin, which captures page content only once in its own mount effect.
    if (!isBrowser) {
      return;
    }
    const article = document.querySelector<HTMLElement>('main article');
    if (article) {
      prepareTablesForCopyPage(article);
    }
    setOptions((window as any).__COPY_PAGE_BUTTON_OPTIONS__ || {});
  }, [isBrowser]);

  if (!options) {
    return null;
  }

  const resolvedMarkdownUrl =
    typeof options.markdownUrl === 'boolean' || typeof options.markdownUrl === 'function'
      ? options.markdownUrl
      : markdownHref
        ? () => markdownHref
        : Boolean(options.generateMarkdownRoutes);

  return <CopyPageButtonAny {...options} markdownUrl={resolvedMarkdownUrl} />;
}

/**
 * Decide if the toc should be rendered, on mobile or desktop viewports
 */
function useDocTOC() {
  const { frontMatter, toc } = useDoc();
  const windowSize = useWindowSize();
  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;
  const mobile = canRender ? <DocItemTOCMobile /> : undefined;
  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop />
    ) : undefined;

  return {
    hidden,
    mobile,
    desktop,
  };
}

export default function DocItemLayout({ children }: Props): JSX.Element {
  const docTOC = useDocTOC();
  const { frontMatter, metadata } = useDoc();

  // 使用类型断言解决 TypeScript 错误
  const {
    hide_comment: hideComment,
    sku,
    type: docType,
  } = frontMatter as any;

  const location = useLocation();
  const { siteConfig } = useDocusaurusContext();
  const docMetadata = metadata as { source?: string; permalink?: string };
  const isRoboticsDoc = Boolean(
    docMetadata.source?.startsWith('@site/docs/Robotics/'),
  );
  const rawPrefixes = siteConfig.customFields?.markdownRouteSourcePrefixes;
  const markdownRoutePrefixes = Array.isArray(rawPrefixes)
    ? rawPrefixes.filter((prefix): prefix is string => typeof prefix === 'string' && prefix.length > 0)
    : [];
  const isMarkdownRouteEnabled = Boolean(
    docMetadata.source &&
      markdownRoutePrefixes.some((prefix) => docMetadata.source!.startsWith(prefix)),
  );
  const markdownRouteHref = isMarkdownRouteEnabled
    ? toMarkdownHref(siteConfig.url, docMetadata.permalink)
    : '';

  useEffect(() => {
    judgeHomePath();
  }, [location.pathname]);

  return (
    <div className="row">
      {/* 添加 Head 组件用于动态 meta 标签 */}
      <Head>
        {sku && <meta name="docsearch:sku_tag" content={sku} />}
        {docType && <meta name="docsearch:doc_type_tag" content={docType} />}
        {isMarkdownRouteEnabled && (
          <link rel="alternate" type="text/markdown" href={markdownRouteHref} />
        )}
      </Head>

      {/* 添加数据属性到静态 HTML 元素 */}
      <div
        className={clsx(
          'col',
          !docTOC.hidden && styles.docItemCol,
        )}
        data-sku={sku || ''}
        data-doc-type={docType || ''}
      >
        <DocVersionBanner />
        <div className={styles.docItemContainer}>
          <article
            className={clsx(isRoboticsDoc && 'robotics-doc')}
            data-markdown-route={isMarkdownRouteEnabled ? 'true' : undefined}
          >
            <DocBreadcrumbs />
            <DocVersionBadge />

            {docTOC.mobile && (
              <>
                {docTOC.mobile}

                <div className={styles.mobileCopyPageButton}>
                  <StableCopyPageButton
                    key={location.pathname}
                    markdownHref={markdownRouteHref || undefined}
                  />
                </div>
              </>
            )}

            <DocItemContent>{children}</DocItemContent>
            <DocItemFooter />
          </article>
          <DocItemPaginator />
        </div>
        {!hideComment && <Comment />}
      </div>
      <TopNav></TopNav>
      {docTOC.desktop && (
        <div className="col col--3">
          <div className={styles.copyPageButtonWrapper}>
            <StableCopyPageButton
              key={location.pathname}
              markdownHref={markdownRouteHref || undefined}
            />
          </div>

          {docTOC.desktop}
        </div>
      )}
    </div>
  );
}
