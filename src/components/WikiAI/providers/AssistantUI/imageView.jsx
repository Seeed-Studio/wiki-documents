import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {safeMarkdownImageAlt, trustedImageUrl} from '../../api/linkify.mjs';
import {useWikiT} from '../../uiContext.jsx';

export function markdownImageModel({src, alt, failed}) {
  const safeSrc = trustedImageUrl(typeof src === 'string' ? src : '');
  const label = safeMarkdownImageAlt(alt);
  if (!safeSrc || failed) {
    return {kind: 'fallback', label, src: ''};
  }
  return {kind: 'image', label, src: safeSrc};
}

export function captureViewPosition(node) {
  const viewport = node && typeof node.closest === 'function' ? node.closest('[data-wiki-ai-viewport]') : null;
  return {
    viewport,
    top: viewport ? viewport.scrollTop : 0,
    x: typeof window === 'undefined' ? 0 : window.scrollX || 0,
    y: typeof window === 'undefined' ? 0 : window.scrollY || 0,
  };
}

export function restoreViewPosition(snapshot) {
  if (!snapshot) {
    return;
  }
  if (snapshot.viewport) {
    snapshot.viewport.scrollTop = snapshot.top;
  }
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo(snapshot.x || 0, snapshot.y || 0);
  }
}

export function ImagePreview({
  src,
  alt,
  onClose,
  closeLabel,
  previewLabel,
  className,
  dialogClassName,
  imageClassName,
  closeClassName,
  closeRef,
}) {
  return (
    <div className={className} role="presentation" onMouseDown={onClose} style={backdropStyle}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={previewLabel}
        className={dialogClassName}
        onMouseDown={(event) => event.stopPropagation()}
        style={dialogStyle}>
        <button ref={closeRef} type="button" className={closeClassName} onClick={onClose} aria-label={closeLabel}>
          {closeLabel}
        </button>
        <img src={src} alt={alt} referrerPolicy="no-referrer" className={imageClassName} style={previewImageStyle} />
      </div>
    </div>
  );
}

export function MarkdownImage({src, alt, classes = {}, initiallyFailed = false}) {
  const t = useWikiT();
  const [failed, setFailed] = useState(initiallyFailed);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const positionRef = useRef(null);
  const closeRef = useRef(() => {});
  const model = markdownImageModel({src, alt, failed});

  closeRef.current = () => {
    const snapshot = positionRef.current;
    setOpen(false);
    const restore = () => restoreViewPosition(snapshot);
    buttonRef.current?.focus?.({preventScroll: true});
    restore();
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(restore);
    }
  };

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      return undefined;
    }
    closeButtonRef.current?.focus?.({preventScroll: true});
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (model.kind === 'fallback') {
    const text = model.label || t('image.unavailable');
    return (
      <span className={classes.fallback} role="img" aria-label={text}>
        {text}
      </span>
    );
  }

  const enlargeLabel = model.label ? `${t('image.enlarge')}: ${model.label}` : t('image.enlarge');
  const preview = open ? (
    <ImagePreview
      src={model.src}
      alt={model.label}
      onClose={() => closeRef.current()}
      closeLabel={t('image.close')}
      previewLabel={t('image.preview')}
      className={classes.preview}
      dialogClassName={classes.previewDialog}
      imageClassName={classes.previewImage}
      closeClassName={classes.previewClose}
      closeRef={closeButtonRef}
    />
  ) : null;
  const previewNode =
    preview && typeof document !== 'undefined' ? createPortal(preview, document.body) : preview;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={classes.frame}
        style={frameStyle}
        aria-label={enlargeLabel}
        onClick={() => {
          positionRef.current = captureViewPosition(buttonRef.current);
          setOpen(true);
        }}>
        <img
          src={model.src}
          alt={model.label}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={classes.image}
          style={imageStyle}
          onError={() => setFailed(true)}
        />
      </button>
      {previewNode}
    </>
  );
}

const frameStyle = {
  display: 'block',
  maxWidth: '100%',
  margin: '0 0 8px',
  padding: 0,
  border: 0,
  background: 'transparent',
  cursor: 'zoom-in',
};

const imageStyle = {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
};

const backdropStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 400,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 24,
  background: 'rgba(12, 16, 20, 0.78)',
};

const dialogStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  maxWidth: 'min(960px, 100%)',
  maxHeight: '100%',
};

const previewImageStyle = {
  display: 'block',
  maxWidth: '100%',
  maxHeight: 'calc(100vh - 120px)',
  height: 'auto',
  objectFit: 'contain',
  background: '#fff',
};
