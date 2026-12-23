import React, {useMemo} from 'react';
import {useAuiState} from '@assistant-ui/react';
import {MarkdownTextPrimitive} from '@assistant-ui/react-markdown';
import remarkGfm from 'remark-gfm';
import {evidenceMarker, markdownUrl, nodeText, safeLinkProps, sanitizeChatMarkdown} from '../../api/linkify.mjs';
import {useWikiT} from '../../uiContext.jsx';
import styles from '../../styles.module.css';
import {CodeHeader, PrismBlock} from './codeView.jsx';
import {knowledgeBaseIds, knowledgeCitePlugin} from './knowledgeCite.mjs';
import {MarkdownImage} from './imageView.jsx';
import {ChatLink} from './linkView.jsx';

function SafeLink({href, children}) {
  const t = useWikiT();
  const link = safeLinkProps(href);
  const marker = evidenceMarker(nodeText(children));
  const citeTitle = marker && link ? `${t('cite.hint', {id: marker.id})} ${link.href}` : undefined;
  return (
    <ChatLink href={href} className={marker ? styles.evidenceCite : undefined} citeTitle={citeTitle}>
      {children}
    </ChatLink>
  );
}

function ChatImage(props) {
  return (
    <MarkdownImage
      {...props}
      classes={{
        frame: styles.imageFrame,
        image: styles.chatImage,
        fallback: styles.imageFallback,
        preview: styles.imagePreview,
        previewDialog: styles.imagePreviewDialog,
        previewImage: styles.imagePreviewImage,
        previewClose: styles.imagePreviewClose,
      }}
    />
  );
}

function MarkdownTable({children}) {
  return (
    <div className={styles.tableWrap}>
      <table>{children}</table>
    </div>
  );
}

function ChatCodeHeader(props) {
  return <CodeHeader {...props} className={styles.codeHeader} buttonClassName={styles.actionButton} />;
}

function ChatPrismBlock(props) {
  return <PrismBlock {...props} className={styles.codeScroll} />;
}

const markdownComponents = {
  a: SafeLink,
  img: ChatImage,
  table: MarkdownTable,
  SyntaxHighlighter: ChatPrismBlock,
  CodeHeader: ChatCodeHeader,
};

export default function AssistantMarkdown() {
  const t = useWikiT();
  const idKey = useAuiState((state) => knowledgeBaseIds(state.message && state.message.content).join('\n'));
  const knowledgeTitle = t('cite.knowledgeHint');
  const citePlugin = useMemo(
    () => knowledgeCitePlugin(idKey ? idKey.split('\n') : [], styles.evidencePlain, knowledgeTitle),
    [idKey, knowledgeTitle],
  );
  const remarkPlugins = useMemo(() => [remarkGfm, citePlugin], [citePlugin]);
  return (
    <MarkdownTextPrimitive
      className={styles.markdown}
      smooth={false}
      remarkPlugins={remarkPlugins}
      preprocess={sanitizeChatMarkdown}
      urlTransform={markdownUrl}
      components={markdownComponents}
    />
  );
}
