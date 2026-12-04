import React from 'react';
import {toPublicErrorText} from '../api/errors.mjs';
import {translate} from '../i18n.mjs';
import {WikiUiContext} from '../uiContext.jsx';
import styles from '../styles.module.css';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {error: null};
  }

  static getDerivedStateFromError(error) {
    return {error};
  }

  componentDidCatch() {
    // The wiki page stays mounted. The chat surface shows its own error.
  }

  render() {
    if (this.state.error) {
      const t = this.context?.t || ((key, vars) => translate('en', key, vars));
      const detail = toPublicErrorText(this.state.error && this.state.error.message, '');
      return (
        <div className={styles.boundary} role="alert">
          <strong>{t('boundary.title')}</strong>
          <p>{t('boundary.body')}</p>
          {detail ? <p className={styles.boundaryDetail}>{detail}</p> : null}
        </div>
      );
    }
    return this.props.children;
  }
}

ErrorBoundary.contextType = WikiUiContext;
