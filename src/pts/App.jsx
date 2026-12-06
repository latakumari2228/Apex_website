import { Component } from 'react';
import Hero from './sections/Hero.jsx';
import Vsl from './sections/Vsl.jsx';
import LogoWall from './sections/LogoWall.jsx';
import TheShowroomProblem from './sections/TheShowroomProblem.jsx';
import WhyNow from './sections/WhyNow.jsx';
import WhatMakesItDifferent from './sections/WhatMakesItDifferent.jsx';
import Pricing from './sections/Pricing.jsx';
import WhoWeBuildFor from './sections/WhoWeBuildFor.jsx';
import Process from './sections/Process.jsx';
import Results from './sections/Results.jsx';
import Calculator from './sections/Calculator.jsx';
import Comparison from './sections/Comparison.jsx';
import Faq from './sections/Faq.jsx';
import NotForEveryone from './sections/NotForEveryone.jsx';
import FinalCta from './sections/FinalCta.jsx';
import Footer from './sections/Footer.jsx';
import TrackerPill from './sections/TrackerPill.jsx';
import MobileStickyBookingBar from './sections/MobileStickyBookingBar.jsx';
import { RESULTS, SITE } from './config/site.js';

// Page logic: scroll tracking, the showroom demo, calculator, FAQ search and tabs.
// Every section receives the same `v` object from renderVals().
class Page extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cheap: false,
      who: 0,
      res: 0,
      after: true,
      open: 0,
      query: '',
      visitors: 20000,
      rate: 1.5,
      aov: 1500,
      showPill: false,
      looks: 15000,
      cost: false,
      step: -1,
      hideBar: false,
      speed: '[measured]',
      sr: [false, false, false, false, false, false],
      srTouched: false,
    };
  }
  startSr() {
    this._srStarted = true;
    let reduce = false;
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {}
    if (reduce) {
      this.setState({ sr: [true, true, true, true, true, true] });
      return;
    }
    let i = 0;
    this._srIv = setInterval(() => {
      if (this.state.srTouched || i >= 6) {
        clearInterval(this._srIv);
        return;
      }
      const next = this.state.sr.slice();
      next[i] = true;
      i += 1;
      this.setState({ sr: next });
    }, 900);
  }
  componentDidMount() {
    this._h = () => {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = 0;
        this.measure();
      });
    };
    document.addEventListener('scroll', this._h, { passive: true, capture: true });
    window.addEventListener('resize', this._h);
    this.measure();
    this._t = setTimeout(() => {
      let t = 0;
      try {
        const n = performance.getEntriesByType('navigation')[0];
        if (n) t = n.loadEventEnd || n.domContentLoadedEventEnd || 0;
      } catch (e) {}
      if (!t) t = performance.now();
      this.setState({ speed: (t / 1000).toFixed(2) });
    }, 1500);
  }
  componentWillUnmount() {
    document.removeEventListener('scroll', this._h, { capture: true });
    window.removeEventListener('resize', this._h);
    clearTimeout(this._t);
    clearInterval(this._srIv);
    if (this._raf) cancelAnimationFrame(this._raf);
  }
  measure() {
    const vh = window.innerHeight || 800;
    const box = (id) => {
      const el = document.getElementById(id);
      return el ? el.getBoundingClientRect() : null;
    };
    const hero = box('top');
    const pr = box('pricing');
    const next = {};
    next.showPill = !!hero && hero.bottom < 40;
    if (hero && pr) {
      const span = Math.max(1, pr.top - hero.bottom - vh * 0.5);
      const p = Math.min(1, Math.max(0, -hero.bottom / span));
      next.looks = Math.round((15000 + p * 485000) / 1000) * 1000;
      next.cost = this.state.cost || pr.top < vh * 0.5;
    }
    const sh = box('showroom');
    if (sh && !this._srStarted && !this.state.srTouched && sh.top < vh * 0.45 && sh.bottom > 0) this.startSr();
    const sec = box('process');
    let step = -1;
    if (sec && sec.top < vh * 0.6 && sec.bottom > vh * 0.4) {
      step = 0;
      for (let i = 0; i < 6; i++) {
        const b = box('step-' + i);
        if (b && b.top < vh * 0.55) step = i;
      }
    }
    next.step = step;
    let onScreen = false;
    document.querySelectorAll('[data-book]').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && b.top < vh && b.bottom > 0) onScreen = true;
    });
    next.hideBar = onScreen;
    const changed = Object.keys(next).some((k) => next[k] !== this.state[k]);
    if (changed) this.setState(next);
  }
  renderVals() {
    const s = this.state;
    const fmt = (n) => Math.round(n).toLocaleString('en-IN');
    const trim = (n) => String(Math.round(n * 100) / 100);
    const lift = Number(this.props.avgLift ?? 20);
    const cur = Number(s.rate);
    const nw = cur * (1 + lift / 100);
    const extra = Number(s.visitors) * ((nw - cur) / 100) * Number(s.aov);
    const segCls = (on) => (on ? 'on' : '');
    const rootCls = (this.props.showCursors ?? true) ? '' : 'cursors-off';

    // FAQ. Answers use **bold**, ==highlight== and `mono` markers. Values in [brackets] come from src/config/site.js.
    const faqData = [
      {
        q: "Under ₹1 lakh? What's the catch?",
        chip: 'Under ₹1 lakh?',
        a: '==No catch.== Our team already builds websites **every week** for the brands we scale, so the process is tight and nothing gets reinvented. You pay for **the work, not the inefficiency.** You get an **exact price on the call**, before anything starts.',
      },
      {
        q: "Can't I just use a Shopify theme?",
        chip: 'Shopify theme?',
        a: 'You can. So can your `400` competitors. A theme gets you **online**. A site built around your customers gets you ==sales.==',
      },
      {
        q: 'Do I have to run ads with Apex to get a website?',
        a: '**No.** But if you do, your website team and your ads team ==already sit together.==',
        note: 'Imagine. Agencies that talk to each other.',
      },
      SITE.platforms && { q: 'Which platforms do you build on?', a: `We build on **${SITE.platforms}**. ==We'll recommend the right one on the call.==` },
      {
        q: 'How long does it take?',
        chip: 'How long?',
        a: SITE.timelineWeeks
          ? `Usually \`${SITE.timelineWeeks} weeks\` ==from the first call to launch==, depending on the number of pages.`
          : 'Usually **a few weeks** ==from the first call to launch==, depending on the number of pages.',
      },
      {
        q: "What if I don't like the design?",
        a:
          'You approve the **structure before the design**, and the **design before the build**, so there are ==no surprises at the end.==' +
          (SITE.designRounds ? ` \`${SITE.designRounds}\` rounds of changes are included.` : ''),
      },
      { q: 'Who owns the website?', chip: 'Who owns it?', a: '==You do, fully.==' },
      {
        q: 'What happens after launch?',
        a:
          (SITE.watchWeeks
            ? `We watch **real visitors** for \`${SITE.watchWeeks}\` weeks and ==fix what they tell us.==`
            : 'We watch **real visitors** and ==fix what they tell us.==') +
          (SITE.supportTerms ? ` After that, ${SITE.supportTerms}.` : ''),
      },
      {
        q: "I'm a coach / an AI company. Is this really for me?",
        a: "**Yes.** A sales page is a sales page. The product changes. ==The psychology doesn't.==",
      },
    ].filter(Boolean);
    const parse = (str) => {
      const out = [];
      const re = /(==[^=]+==|\*\*[^*]+\*\*|`[^`]+`)/g;
      let last = 0,
        m;
      while ((m = re.exec(str))) {
        if (m.index > last) out.push({ t: str.slice(last, m.index), cls: '' });
        const tok = m[0];
        if (tok.startsWith('==')) out.push({ t: tok.slice(2, -2), cls: 'hl' });
        else if (tok.startsWith('**')) out.push({ t: tok.slice(2, -2), cls: 'fb' });
        else {
          const t = tok.slice(1, -1);
          out.push({ t, cls: t.indexOf('[') >= 0 ? 'ph' : 'fm' });
        }
        last = m.index + tok.length;
      }
      if (last < str.length) out.push({ t: str.slice(last), cls: '' });
      return out;
    };
    const plain = (str) => str.replace(/==|\*\*|`/g, '');
    const qy = String(s.query || '')
      .trim()
      .toLowerCase();
    const faqs = faqData
      .map((f, i) => ({ f, i }))
      .filter(({ f }) => !qy || (f.q + ' ' + plain(f.a)).toLowerCase().indexOf(qy) >= 0)
      .map(({ f, i }) => {
        const open = s.open === i;
        return {
          q: f.q,
          parts: parse(f.a),
          hasA: !!f.a,
          note: f.note || '',
          hasNote: !!f.note,
          todo: f.todo || '',
          hasTodo: !!f.todo,
          open: open,
          sign: open ? '×' : '+',
          cls: open ? 'qa open' : 'qa',
          toggle: () => this.setState({ open: open ? -1 : i }),
        };
      });
    const chips = faqData
      .map((f, i) => ({ f, i }))
      .filter(({ f }) => !!f.chip)
      .map(({ f, i }) => ({ label: f.chip, pick: () => this.setState({ open: i, query: '' }) }));

    const resTabs = RESULTS.map((r, i) => ({
      label: r.brand,
      on: s.res === i,
      cls: segCls(s.res === i),
      pick: () => this.setState({ res: i }),
    }));

    const UPS = [
      { n: 'Lighting', w: 'Design that makes the product look premium', v: 7 },
      { n: 'Seating', w: 'Fast pages. Nobody waits.', v: 5 },
      { n: 'The walls', w: 'Your brand story, not stock photos', v: 5 },
      { n: 'The car, detailed', w: 'Product pages that show it off', v: 6 },
      { n: 'The salesman', w: "Copy that answers questions before they're asked", v: 5 },
      { n: 'A clear path to the desk', w: 'One clear next step: checkout', v: 4 },
    ];
    const on = s.sr;
    const count = on.filter(Boolean).length;
    const worth = 18 + UPS.reduce((t, u, i) => t + (on[i] ? u.v : 0), 0);
    const verdicts = [
      'Would you buy it? Not at full price.',
      'Maybe. With a big discount.',
      'Maybe. With a big discount.',
      "Okay, now you're interested.",
      "Okay, now you're interested.",
      'Nearly there.',
      'Where do I sign?',
    ];
    const b = (x) => (x ? 1 : 0);
    const sr = {
      tube: b(!on[0]),
      light: b(on[0]),
      chairOld: b(!on[1]),
      chair: b(on[1]),
      cal: b(!on[2]),
      art: b(on[2]),
      car: b(on[3]),
      phone: b(!on[4]),
      man: b(on[4]),
      cust: b(on[5]),
      custX: on[5] ? 0 : -150,
      sold: b(count === 6),
      soldY: count === 6 ? 0 : -16,
    };
    const srItems = UPS.map((u, i) => ({
      n: u.n,
      w: u.w,
      v: u.v,
      on: !!on[i],
      cls: on[i] ? 'upb on' : 'upb',
      toggle: () => {
        const nx = this.state.sr.slice();
        nx[i] = !nx[i];
        this.setState({ sr: nx, srTouched: true });
      },
    }));
    const days = extra > 0 ? Math.ceil(100000 / (extra / 30)) : 0;
    const paybackFmt =
      days <= 0 ? 'Move the sliders' : days > 365 ? 'over a year' : '≈ ' + days + (days === 1 ? ' day' : ' days');

    const stage = s.step < 0 ? 5 : s.step;
    const stepCls = (i) => (s.step < 0 || i === s.step ? 'step' : 'step dim');

    return {
      rootCls,
      cheap: s.cheap,
      premium: !s.cheap,
      cheapBtnCls: segCls(s.cheap),
      premBtnCls: segCls(!s.cheap),
      setCheap: () => this.setState({ cheap: true }),
      setPremium: () => this.setState({ cheap: false }),

      who0: s.who === 0,
      who1: s.who === 1,
      who2: s.who === 2,
      whoCls0: segCls(s.who === 0),
      whoCls1: segCls(s.who === 1),
      whoCls2: segCls(s.who === 2),
      setWho0: () => this.setState({ who: 0 }),
      setWho1: () => this.setState({ who: 1 }),
      setWho2: () => this.setState({ who: 2 }),

      f0: stage === 0,
      f1: stage === 1,
      f2: stage === 2,
      f3: stage === 3,
      f4: stage === 4,
      f5: stage === 5,
      st0: stepCls(0),
      st1: stepCls(1),
      st2: stepCls(2),
      st3: stepCls(3),
      st4: stepCls(4),
      st5: stepCls(5),
      lineScale: s.step < 0 ? 1 : (s.step + 1) / 6,

      resTabs,
      resIdx: s.res,
      before: !s.after,
      after: s.after,
      beforeCls: segCls(!s.after),
      afterCls: segCls(s.after),
      showBefore: () => this.setState({ after: false }),
      showAfter: () => this.setState({ after: true }),

      visitors: s.visitors,
      rate: s.rate,
      aov: s.aov,
      visFmt: fmt(s.visitors),
      rateFmt: trim(cur),
      aovFmt: fmt(s.aov),
      newRateFmt: trim(nw),
      liftFmt: String(lift),
      extraMonth: fmt(extra),
      extraYear: fmt(extra * 12),
      onVis: (e) => this.setState({ visitors: Number(e.target.value) }),
      onRate: (e) => this.setState({ rate: Number(e.target.value) }),
      onAov: (e) => this.setState({ aov: Number(e.target.value) }),

      query: s.query,
      onQuery: (e) => this.setState({ query: e.target.value }),
      faqs,
      chips,
      noFaq: faqs.length === 0,

      showPill: s.showPill,
      looksFmt: fmt(s.looks),
      cost: s.cost,
      barCls: s.hideBar ? 'mbar gone' : 'mbar',
      hideBar: s.hideBar,
      speed: s.speed,
      sr,
      srItems,
      srWorth: '₹' + worth + ' lakh',
      srVerdict: verdicts[count],
      srFill: Math.round((worth / 50) * 100),
      srAll: () => this.setState({ sr: [true, true, true, true, true, true], srTouched: true }),
      srReset: () => this.setState({ sr: [false, false, false, false, false, false], srTouched: true }),
      paybackFmt,
    };
  }
}

Page.defaultProps = { avgLift: SITE.avgLift, showCursors: true };

Page.prototype.render = function render() {
  const v = this.renderVals();
  return (
    <div className={v.rootCls} style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      <Hero v={v} />
      <Vsl v={v} />
      <LogoWall v={v} />
      <TheShowroomProblem v={v} />
      <WhyNow v={v} />
      <WhatMakesItDifferent v={v} />
      <Pricing v={v} />
      <WhoWeBuildFor v={v} />
      <Process v={v} />
      <Results v={v} />
      <Calculator v={v} />
      <Comparison v={v} />
      <Faq v={v} />
      <NotForEveryone v={v} />
      <FinalCta v={v} />
      <Footer v={v} />
      <TrackerPill v={v} />
      <MobileStickyBookingBar v={v} />
    </div>
  );
};

export default Page;
