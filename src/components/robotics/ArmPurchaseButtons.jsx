import React, {useId, useState} from 'react';
import '../../css/rebot-wiki-style.css';

const jdUrls = {
  'SO-ARM101': 'https://item.jd.com/10135697111100.html',
  'B601-RS': 'https://item.jd.com/10226128354198.html',
  'B601-DM': 'https://item.jd.com/10222891049933.html',
  'T701-HT': 'https://item.jd.com/10239223747089.html',
};

function PurchaseAction({href, children, ...props}) {
  const Control = href ? 'a' : 'button';
  const attributes = href ? {href, target: '_blank', rel: 'noopener noreferrer'} : {type: 'button'};
  return (
    <span className="rebot-buy-button-group">
      <span className="rebot-buy-button-glow" aria-hidden="true" />
      <Control className="rebot-buy-button" {...attributes} {...props}>
        <span>{children}</span>
        <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" fill="none">
          <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
          <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
        </svg>
      </Control>
    </span>
  );
}

export default function ArmPurchaseButtons({product, tmallUrl, compact = false}) {
  const [expanded, setExpanded] = useState(false);
  const optionsId = useId();
  const stores = product === 'B601-DM/RS'
    ? [['天猫', tmallUrl], ['京东 DM', jdUrls['B601-DM']], ['京东 RS', jdUrls['B601-RS']]]
    : [['天猫', tmallUrl], ['京东', jdUrls[product]]];

  return (
    <span className={compact ? 'rebot-purchase rebot-purchase--compact' : 'rebot-purchase'}>
      <PurchaseAction
        aria-expanded={expanded}
        aria-controls={optionsId}
        onClick={() => setExpanded(open => !open)}
      >
        点击立即购买
      </PurchaseAction>
      <span className="rebot-purchase-options" id={optionsId} role="group" aria-label={product + ' 购买渠道'} hidden={!expanded}>
        {stores.map(([name, url]) => (
          <PurchaseAction key={name} href={url}>{name}</PurchaseAction>
        ))}
      </span>
    </span>
  );
}
