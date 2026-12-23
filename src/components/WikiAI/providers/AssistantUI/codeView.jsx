import React, {useState} from 'react';
import * as PrismModule from 'prism-react-renderer';
import lightTheme from 'prism-react-renderer/themes/github';
import darkTheme from 'prism-react-renderer/themes/dracula';
import {canHighlight, codeThemeName} from '../../api/codeHighlight.mjs';
import {useWikiThemeMode} from '../../themeMode.jsx';
import {useWikiT} from '../../uiContext.jsx';

const prismExports = PrismModule.default && PrismModule.default.defaultProps ? PrismModule.default : PrismModule;
const Highlight = typeof prismExports.default === 'function' ? prismExports.default : prismExports;
const prismDefaultProps = prismExports.defaultProps || PrismModule.defaultProps;

export function PlainCode({code, components, className}) {
  const Pre = components?.Pre || 'pre';
  const Code = components?.Code || 'code';
  return (
    <Pre className={className} style={{maxWidth: '100%', overflowX: 'auto', margin: 0}}>
      <Code>{code}</Code>
    </Pre>
  );
}

export class CodeRenderBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {failed: false};
  }

  static getDerivedStateFromError() {
    return {failed: true};
  }

  componentDidCatch() {
    // One code block must not take down the answer.
  }

  render() {
    if (this.state.failed) {
      return <PlainCode code={this.props.code} components={this.props.components} className={this.props.className} />;
    }
    return this.props.children;
  }
}

function PrismHighlight({code, language, components, className, colorMode}) {
  const contextMode = useWikiThemeMode();
  const themeMode = codeThemeName(colorMode || contextMode);
  const resolved = canHighlight(language, code);
  if (!resolved) {
    return <PlainCode code={code} components={components} className={className} />;
  }
  const Pre = components?.Pre || 'pre';
  const Code = components?.Code || 'code';
  const theme = themeMode === 'dark' ? darkTheme : lightTheme;
  const source = String(code ?? '').replace(/\n$/, '');
  return (
    <Highlight {...prismDefaultProps} code={source} language={resolved} theme={theme}>
      {({className: tokenClass, style, tokens, getLineProps, getTokenProps}) => (
        <Pre
          className={[className, tokenClass].filter(Boolean).join(' ')}
          style={{...(style || {}), maxWidth: '100%', overflowX: 'auto', margin: 0}}>
          <Code className={tokenClass}>
            {tokens.map((line, lineIndex) => {
              const lineProps = getLineProps({line});
              return (
                <div key={lineIndex} className={lineProps.className} style={lineProps.style}>
                  {line.map((token, tokenIndex) => {
                    const tokenProps = getTokenProps({token});
                    return (
                      <span key={tokenIndex} className={tokenProps.className} style={tokenProps.style}>
                        {tokenProps.children}
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </Code>
        </Pre>
      )}
    </Highlight>
  );
}

export function PrismBlock(props) {
  return (
    <CodeRenderBoundary code={props.code} components={props.components} className={props.className}>
      <PrismHighlight {...props} />
    </CodeRenderBoundary>
  );
}

export function CodeHeader({language, code, className, buttonClassName}) {
  const t = useWikiT();
  const [copied, setCopied] = useState(false);
  const label = String(language || '').trim() || t('code.plain');
  return (
    <div className={className}>
      <span>{label}</span>
      <button
        type="button"
        className={buttonClassName}
        aria-label={copied ? t('actions.copied') : t('actions.copy')}
        onClick={() => {
          const writer = typeof navigator === 'undefined' ? null : navigator.clipboard;
          if (!writer || typeof writer.writeText !== 'function') {
            return;
          }
          writer.writeText(String(code ?? '')).then(
            () => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            },
            () => {},
          );
        }}>
        {copied ? t('actions.copied') : t('actions.copy')}
      </button>
    </div>
  );
}
