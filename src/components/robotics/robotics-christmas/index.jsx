import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import Workshop from './Workshop';
import Snow from './Snow';
import './theme.css';

const labels = {
  cn: {
    wave: '和 Reachy Mini 打招呼', open: '拆开圣诞礼物', title: '圣诞快乐', again: '换一句', close: '关闭',
    wishes: [
      '小机器人替你值一会儿班，去喝杯热可可吧。',
      '愿你拆开礼物时的那份欢喜，陪你度过整个冬天。',
      '愿冬天的第一缕阳光，刚好落在你最爱坐的那把椅子上。',
      '祝你有个不用定闹钟的早晨，能在被窝里多赖一会儿。',
      '平安夜，愿你想念的那个人，刚好也拨通了你的电话。',
      '今天的风有点凉，送你一个可以揣进口袋的拥抱。',
      '愿今年的第一场雪，落在你有空抬头看的时候。',
      '圣诞树下，给自己也留一份礼物吧，这一年你辛苦了。',
      '愿你随口提过的小心愿，被人悄悄记住，系上了蝴蝶结。',
      '冬至过后，白昼会一天天变长，愿你的好心情也是。',
      '祝你和老朋友再见面时，一开口就笑成从前的样子。',
      '愿你的围巾够长，能分一半给身旁的人。',
      '忙了一整年，今晚就安心做个听故事的人吧。',
      '愿你做的小机器人第一次向你挥手时，身边有人和你一起欢呼。',
      '这个冬天，祝你在旧外套的口袋里摸到一张忘了花的钞票。',
      '愿你有一整个下午，慢慢做一件只为自己开心的小事。',
      '天黑得早了，正好多一点时间看星星。',
      '愿你回到家，刚好赶上第一盘饼干出炉。',
      '今年没来得及实现的愿望，明年春天也可以慢慢发芽。',
      '送你一张圣诞通行证，今天可以放心地偷个懒。',
      '愿你在陌生的城市，也能吃到一口熟悉的家乡味。',
      '祝你今晚睡得安稳，梦里有一片还没人踩过的雪地。',
      '愿你无意间听见一首老歌，就想起一个很美的冬天。',
      '把今年最想夸自己的那件事，写进给明年的圣诞卡里吧。',
    ],
  },
  en: {
    wave: 'Say hello to Reachy Mini', open: 'Unwrap a Christmas gift', title: 'Merry Christmas', again: 'Another wish', close: 'Close',
    wishes: [
      'Your little robot has things covered for a while, so go enjoy a mug of hot cocoa.',
      'May the joy of unwrapping a gift stay with you all winter long.',
      'May the first rays of winter sunshine land right on your favorite chair.',
      'Here’s to a morning with no alarm and a little extra time under the covers.',
      'I hope the person you miss calls you out of the blue this Christmas Eve.',
      'It’s chilly out, so here’s a little hug to tuck into your pocket.',
      'I hope the first snow falls when you have time to stop and watch.',
      'Save a spot under the tree for a gift to yourself. You’ve worked hard this year.',
      'I hope someone remembered that little wish you mentioned in passing and tied a bow around it.',
      'After the winter solstice, the days grow longer. May the happy moments grow longer, too.',
      'May you and an old friend pick up right where you left off, laughing just like you used to.',
      'May your scarf be long enough to share with someone walking beside you.',
      'After such a busy year, I hope you get to curl up tonight and let someone tell you a story.',
      'When your robot waves for the first time, I hope someone is there to cheer with you.',
      'Here’s to finding a little forgotten cash in the pocket of your winter coat.',
      'I hope you get a whole afternoon to do something just for the joy of it.',
      'The early winter nights leave a little more time for stargazing.',
      'May you get home just as the first batch of cookies comes out of the oven.',
      'The wishes you’re still waiting on have plenty of time to bloom next spring.',
      'Here’s your Christmas pass to take it easy today, guilt-free.',
      'Even in a new city, I hope you find a little taste of home.',
      'Sleep well tonight and dream of making the first footprints in fresh snow.',
      'I hope an old song catches you by surprise and brings back a winter you loved.',
      'Write a Christmas card to your future self about the thing you’re proudest of this year.',
    ],
  },
  ja: {
    wave: 'Reachy Mini にあいさつ', open: 'クリスマスプレゼントを開く', title: 'メリークリスマス', again: 'もう一言', close: '閉じる',
    wishes: [
      '温かいお茶を片手に、大切な人といつまでもおしゃべりできる冬になりますように。',
      '雪道を歩いて帰るあなたを、窓の明かりと温かいスープが迎えてくれますように。',
      '少しの間は小さなロボットに任せて、ホットココアでひと息ついてね。',
      'プレゼントを開けるときの喜びが、この冬ずっと続きますように。',
    ],
  },
  es: {
    wave: 'Saluda a Reachy Mini', open: 'Abre un regalo de Navidad', title: '¡Feliz Navidad!', again: 'Otro deseo', close: 'Cerrar',
    wishes: [
      'Que este invierno no te falten el té caliente y las conversaciones que nunca quieres que terminen.',
      'Que al volver a casa bajo la nieve te esperen una luz en la ventana y una sopa caliente.',
      'Tu pequeño robot se encarga de todo un rato, así que disfruta de un chocolate caliente.',
      'Que la alegría de abrir un regalo te acompañe todo el invierno.',
    ],
  },
  'pt-br': {
    wave: 'Diga olá ao Reachy Mini', open: 'Abra um presente de Natal', title: 'Feliz Natal!', again: 'Outra mensagem', close: 'Fechar',
    wishes: [
      'Que seu inverno tenha chá quentinho e conversas que você não quer que acabem.',
      'Que, ao voltar para casa pela neve, você encontre uma luz na janela e uma sopa no fogão.',
      'Seu robozinho cuida de tudo por um tempo, então aproveite um chocolate quente.',
      'Que a alegria de abrir um presente acompanhe você durante todo o inverno.',
    ],
  },
};

function Presents({copy, locale, children}) {
  const dialog = useRef(null);
  const [wish, setWish] = useState(null);

  const history = useRef(null);

  const unwrap = () => {
    // Keep each language’s draw history through reloads in this tab.
    const key = `robotics.christmas.${locale}`;
    if (!history.current) {
      try {
        const saved = JSON.parse(sessionStorage.getItem(key));
        if (Array.isArray(saved)) {
          history.current = [...new Set(saved.filter((text) => copy.wishes.includes(text)))];
        }
      } catch {
        // Storage may be disabled. Keep drawing from memory in that case.
      }
      history.current ??= [];
    }
    const seen = history.current;
    const last = seen[seen.length - 1];
    if (seen.length === copy.wishes.length) seen.length = 0;
    const choices = copy.wishes.filter((text) => !seen.includes(text) && text !== last);
    const next = choices[Math.floor(Math.random() * choices.length)];
    seen.push(next);
    setWish(next);
    try {
      sessionStorage.setItem(key, JSON.stringify(seen));
    } catch {
      // The in-memory history still prevents repeats.
    }
    if (!dialog.current.open) dialog.current.showModal();
  };

  return (
    <>
      <button type="button" className="rp-t701" aria-label={`reBot Arm T701 HT · ${copy.open}`}
        title={`reBot Arm T701 HT · ${copy.open}`} aria-haspopup="dialog" onClick={unwrap} />
      {children}
      <button type="button" className="rp-unwrap" aria-label={copy.open} title={copy.open}
        aria-haspopup="dialog" onClick={unwrap} />
      <dialog className="rp-gift-dialog" ref={dialog} aria-label={copy.title}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="rp-gift-content">
          <button type="button" className="rp-gift-close" aria-label={copy.close}
            onClick={() => dialog.current.close()}>×</button>
          <svg aria-hidden="true" viewBox="0 0 92 78" width="92" height="78">
            <use href="#rp-xmas-gift" transform="translate(22 31)" />
            <use href="#rp-xmas-spark" x="7" y="27" />
            <use href="#rp-xmas-spark" x="85" y="16" />
          </svg>
          <p>{copy.title}</p>
          <div className="rp-gift-wish" aria-live="polite">{wish}</div>
          <button type="button" className="rp-gift-again" onClick={unwrap}>{copy.again}</button>
        </div>
      </dialog>
    </>
  );
}

function Lights() {
  return (
    <div className="rp-lights" aria-hidden="true">
      {Array.from({length: 7}, (_, row) => (
        <div key={row}>
          {[5, 10, 12, 10, 5].map((top, i) => (
            <i key={i} style={{top, animationDelay: `-${(row * 1.27 + i * .71).toFixed(2)}s`,
              animationDuration: `${2.6 + ((row + i * 3) % 5) * .4}s`}} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function ChristmasScene({anchor, locale}) {
  const [hero, setHero] = useState(null);
  const scene = useRef(null);
  const copy = labels[locale] || labels.en;

  useEffect(() => {
    setHero(anchor.current?.closest('.robotics-page')?.querySelector('.hero-panel'));
  }, [anchor]);

  const wave = () => {
    const head = scene.current.querySelector('.rp-mini-head');
    const antennas = head.querySelectorAll('.rp-mini-antenna');
    head.getAnimations({subtree: true}).forEach((animation) => {
      if (animation.id === 'rp-greeting') animation.cancel();
    });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      head.animate([{filter: 'brightness(1.25)'}, {filter: 'brightness(1)'}],
        {id: 'rp-greeting', duration: 350});
      return;
    }

    head.animate([0, 12, -3, 5, 0].map((angle) => ({transform: `rotate(${angle}deg)`})),
      {id: 'rp-greeting', duration: 1050, easing: 'ease-in-out'});
    antennas.forEach((antenna, index) => {
      const direction = index === 0 ? -1 : 1;
      antenna.animate([0, 21, -7, 15, -4, 0].map((angle) => ({transform: `rotate(${angle * direction}deg)`})),
        {id: 'rp-greeting', duration: 950, delay: index * 70, easing: 'ease-in-out'});
    });
  };

  if (!hero) return null;
  return createPortal(
    <>
      <section ref={scene} className="rp-christmas">
        <Workshop />
        <Presents key={locale} copy={copy} locale={locale}>
          <button className="rp-wave" type="button" aria-label={copy.wave} title={copy.wave} onClick={wave} />
        </Presents>
      </section>
      <Lights />
      <Snow scene={scene} />
    </>,
    hero,
  );
}
