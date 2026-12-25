window.__ModuleLoader__.load({
  id: '@local/dsh-apple',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const CSS = `
.dsh-apple-layer{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2990;}
.dsh-apple-fruit{position:absolute;top:-40px;font-size:26px;line-height:1;animation:dsh-apple-fall linear infinite;}
@keyframes dsh-apple-fall{0%{transform:translate3d(0,-8vh,0) rotate(0deg)}100%{transform:translate3d(var(--drift,30px),112vh,0) rotate(360deg)}}
.dsh-apple-leaf{position:absolute;top:-30px;font-size:18px;line-height:1;opacity:.85;animation:dsh-apple-fall linear infinite;animation-direction:normal;}
.dsh-apple-card{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:3001;pointer-events:auto;padding:10px 16px;border-radius:14px;background:linear-gradient(135deg,#c62828,#e53935);color:#fff;font-size:14px;font-weight:700;white-space:nowrap;box-shadow:0 8px 24px rgba(198,40,40,.4);border:1px solid rgba(255,255,255,.35);animation:dsh-apple-pop .45s cubic-bezier(.2,1.4,.4,1);}
@keyframes dsh-apple-pop{0%{opacity:0;transform:translate(-50%,14px) scale(.85)}100%{opacity:1;transform:translate(-50%,0) scale(1)}}
.dsh-apple-badge{position:fixed;right:14px;top:98px;z-index:3002;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:linear-gradient(135deg,#e53935,#8e0000);color:#fff;font-size:22px;line-height:1;display:grid;place-items:center;cursor:pointer;pointer-events:auto;box-shadow:0 6px 16px rgba(150,20,20,.5);transition:transform .15s ease;}
.dsh-apple-badge:hover{transform:scale(1.1) rotate(8deg);}
.dsh-apple-badge .dsh-apple-count{position:absolute;right:-4px;top:-4px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;background:#fff;color:#c62828;font-size:10px;font-weight:800;line-height:16px;text-align:center;}
@media (prefers-reduced-motion: reduce){.dsh-apple-fruit,.dsh-apple-leaf{animation:none;display:none;}}
`;

    const WISHES = [
      '🍎 平安喜乐！',
      '🍎 一天一苹果，医生远离我',
      '🍏 再来一个？',
      '🍂 秋日限定掉落中…',
      '🍎 给忙碌的你一个苹果',
      '🥧 苹果派要不要来一块？',
    ];
    const FRUIT = ['🍎', '🍎', '🍏', '🫐', '🍒'];

    function Apples() {
      const items = React.useMemo(() => {
        const out = [];
        for (let i = 0; i < 26; i++) {
          out.push({
            left: Math.random() * 100,
            size: 18 + Math.random() * 22,
            dur: 9 + Math.random() * 12,
            delay: -Math.random() * 18,
            drift: (Math.random() * 2 - 1) * 110,
            glyph: FRUIT[Math.floor(Math.random() * FRUIT.length)],
            leaf: Math.random() < 0.35,
          });
        }
        return out;
      }, []);
      return h('div', { className: 'dsh-apple-layer', 'aria-hidden': true },
        items.map((f, i) => h('span', {
          key: i,
          className: f.leaf ? 'dsh-apple-leaf' : 'dsh-apple-fruit',
          style: {
            left: f.left + 'vw',
            fontSize: f.size + 'px',
            animationDuration: f.dur + 's',
            animationDelay: f.delay + 's',
            '--drift': f.drift + 'px',
          },
        }, f.leaf ? '🍂' : f.glyph)),
      );
    }

    function AppleBadge() {
      const [wish, setWish] = React.useState(null);
      const [count, setCount] = React.useState(0);
      const [show, setShow] = React.useState(true);
      const timer = React.useRef(null);
      React.useEffect(() => () => clearTimeout(timer.current), []);
      function onClick() {
        if (!show) { setShow(true); return; }
        setCount((c) => c + 1);
        setWish(WISHES[Math.floor(Math.random() * WISHES.length)]);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setWish(null), 2600);
      }
      return h(React.Fragment, null,
        show ? h(Apples, null) : null,
        wish ? h('div', { className: 'dsh-apple-card', role: 'status' }, wish) : null,
        h('button', {
          type: 'button',
          className: 'dsh-apple-badge',
          title: show ? '点我：苹果祝福 / 双击隐藏果子' : '显示苹果',
          'aria-label': show ? '苹果祝福' : '显示苹果',
          onDoubleClick: (e) => { e.stopPropagation(); setShow(false); },
          onClick: onClick,
        }, '🍎', count > 0 ? h('span', { className: 'dsh-apple-count' }, String(count)) : null),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-plugin', 'dsh-apple');
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => { style.remove(); };
        }, 'dsh-apple: styles');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'dsh-apple', order: 51,
        }, AppleBadge));
      },
    };
  },
});
