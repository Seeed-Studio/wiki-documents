import React, {useMemo} from 'react';
import {useAuiState} from '@assistant-ui/react';
import {MarkdownTextPrimitive} from '@assistant-ui/react-markdown';
import remarkGfm from 'remark-gfm';
import {citationSourcesKey, messageCitationSources, sourcesFromCitationKey} from '../../api/citationIndex.mjs';
import {markdownUrl, sanitizeChatMarkdown} from '../../api/linkify.mjs';
import styles from '../../styles.module.css';
import {CodeHeader, PrismBlock} from './codeView.jsx';
import {CiteBlocksContext, CitePills} from './citeView.jsx';
import {createCitationRuntime} from './citationPills.mjs';
import {MarkdownImage} from './imageView.jsx';
import {ChatLink} from './linkView.jsx';

function SafeLink({href, children}) {
  return <ChatLink href={href}>{children}</ChatLink>;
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
  'cite-pills': CitePills,
};

export default function AssistantMarkdown() {
  const sourceKey = useAuiState((state) =>
    citationSourcesKey(messageCitationSources(state.message && state.message.content)),
  );
  const sources = useMemo(() => sourcesFromCitationKey(sourceKey), [sourceKey]);
  const runtime = useMemo(() => createCitationRuntime(sources), [sources]);
  const remarkPlugins = useMemo(() => [remarkGfm, runtime.plugin], [runtime]);
  return (
    <CiteBlocksContext.Provider value={runtime}>
      <MarkdownTextPrimitive
        className={styles.markdown}
        smooth={false}
        remarkPlugins={remarkPlugins}
        preprocess={sanitizeChatMarkdown}
        urlTransform={markdownUrl}
        components={markdownComponents}
      />
    </CiteBlocksContext.Provider>
  );
}
