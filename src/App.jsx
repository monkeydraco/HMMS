import React, { useEffect, useMemo, useRef, useState } from 'react';
import { fetchMenu, fetchRatings, getWeekDates, saveRating, saveWasteReport } from './lib/data';
import { isSupabaseConfigured } from './lib/supabase';

const PLATFORM = { name: 'PICO', fullName: 'Pico the Plate Pal', emoji: '🍊' };
const RIVAL = { name: 'GRAVY OS', tagline: 'Precision dining. Zero crumbs.', emoji: '🫙', colour: '#9d4edd' };

const NAV = [
  { id: 'overview', label: 'Overview', icon: '⌂' },
  { id: 'menu', label: 'Weekly menu', icon: '▦' },
  { id: 'rate', label: 'Rate meals', icon: '★' },
  { id: 'waste', label: 'Report waste', icon: '↘' },
  { id: 'insights', label: 'Insights', icon: '◒' },
  { id: 'ledger', label: 'Feedback ledger', icon: '▤' },
  { id: 'interview', label: 'Hire or fire', icon: '⚡' },
];

const MOODS = {
  happy: { label: 'HAPPY', face: '◠‿◠', className: 'mood-happy', colour: '#f47721' },
  bored: { label: 'BORED', face: '－︿－', className: 'mood-bored', colour: '#1769aa' },
  missed: { label: 'MISSED YOU', face: '◕︿◕', className: 'mood-missed', colour: '#1e8f7a' },
  annoyed: { label: 'ANNOYED', face: 'ಠ_ಠ', className: 'mood-annoyed', colour: '#d94141' },
  scared: { label: 'SCARED', face: '⊙﹏⊙', className: 'mood-scared', colour: '#a855f7' },
  neutral: { label: 'NEUTRAL', face: '•‿•', className: 'mood-neutral', colour: '#1769aa' },
  sad: { label: 'SAD', face: '╥﹏╥', className: 'mood-sad', colour: '#536b83' },
};

const ACTION_LINES = {
  click: ['A button was pressed! My clipboard is doing a tiny victory lap.', 'Click detected. That was a confident little tap.'],
  scroll: ['Scrolling already? I promise the good stuff is not hiding far down.', 'Down we go — like a spoon into the last bowl of dal.'],
  typing: ['I see those keystrokes. Make them count, chef.', 'Your keyboard is seasoning the feedback nicely.'],
  hover: ['That card looks good enough to eat. Please do not lick the screen.', 'Hover detected. PICO approves this level of curiosity.'],
  copy: ['Copied! Sharing is caring, especially when it saves dinner.', 'That text is now on an adventure in your clipboard.'],
  resize: ['New window shape, same hunger. I adapt.', 'Responsive? I prefer the term emotionally flexible.'],
  return: ['You came back! I was about to start rating the furniture.', 'Welcome back. The mess board missed your appetite.'],
};

const FEEDBACK_RAW = [
  ['III', 1796235900, 'aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLW93bC8xMjA=', 'Used it at 2 AM. It judged me silently. Still useful.'],
  ['IV', 1795870800, 'aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLW1vbS8xMjA=', 'My mom found this site. Now she uses it more than me.'],
  ['V', 1796262600, 'aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLWJvc3MvMTIw', 'Found what I needed faster than my excuses.'],
  ['II', 1795967100, 'aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLXNwaW4vMTIw', '.won sdneirf tseb era I dna rennips gnidaol ehT'],
  ['V', 1796112600, 'aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLWVuZW15LzEyMA==', 'Recommended it to my enemies. Now they\'re productive.'],
];

const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5 };
const FEEDBACK = FEEDBACK_RAW.map(([roman, timestamp, encodedPhoto, rawComment], index) => ({
  id: index + 1,
  rating: ROMAN[roman],
  timestamp,
  photo: atob(encodedPhoto),
  comment: index === 3 ? rawComment.split('').reverse().join('') : rawComment,
})).sort((a, b) => b.timestamp - a.timestamp);

const QUESTIONS = [
  { q: 'The lunch queue is moving like a sleepy sloth. What does PICO ship?', answers: [{ type: 'witty', text: 'A queue heatmap and a motivational samosa.', result: 'That is oddly actionable. I hate that I like it.' }, { type: 'safe', text: 'I would collect feedback and fix the bottleneck.', result: 'Sensible. Almost suspiciously sensible.' }, { type: 'cringe', text: 'I would simply ask everyone to queue faster.', result: 'Bold strategy. The queue has rejected it.' }] },
  { q: 'A resident rates dal one star without a comment. Your move?', answers: [{ type: 'witty', text: 'Ask for the missing context, then offer a second ladle.', result: 'Diplomatic and hungry. A dangerous combo.' }, { type: 'safe', text: 'Keep the rating and invite optional detail.', result: 'Respectful. The data team nods politely.' }, { type: 'cringe', text: 'Delete it because dal deserves better.', result: 'You cannot moderate by vibes, candidate.' }] },
  { q: 'How do you make food-waste reports feel less like paperwork?', answers: [{ type: 'witty', text: 'One tap, three categories, zero guilt trip.', result: 'Efficient. The bin just applauded.' }, { type: 'safe', text: 'Use clear fields and show what changes afterward.', result: 'Good product thinking. Very hireable.' }, { type: 'cringe', text: 'Add a 42-question survey about every grain of rice.', result: 'The rice has requested legal representation.' }] },
  { q: 'The dashboard has only two ratings. What headline do you show?', answers: [{ type: 'witty', text: '“Early signal, not divine truth” with the sample count.', result: 'Honest and funny. My favourite kind of chart.' }, { type: 'safe', text: 'Show the averages with a small-sample warning.', result: 'Accurate. Boring, but in a good way.' }, { type: 'cringe', text: 'Declare the top dish the undisputed champion.', result: 'Two votes do not make a food empire.' }] },
  { q: 'A new menu item is published at 11:59 PM. What should residents see?', answers: [{ type: 'witty', text: 'A fresh card, a date badge, and no stale browser cache.', result: 'You understand freshness. Unlike that mystery chutney.' }, { type: 'safe', text: 'The published menu item with its meal and date.', result: 'Clear and correct. A classic answer.' }, { type: 'cringe', text: 'Nothing until someone refreshes seven times.', result: 'That is not a feature; that is a ritual.' }] },
  { q: 'Why should GRAVY OS hire a hostel mess board?', answers: [{ type: 'witty', text: 'Because useful feedback tastes better when it is shared.', result: 'A slogan! I resent how good that was.' }, { type: 'safe', text: 'It turns everyday meals into measurable improvements.', result: 'Strong mission fit. The jar is considering it.' }, { type: 'cringe', text: 'Because I look great in a tiny office.', result: 'You do look tiny. The office is not convinced.' }] },
];

const iso = (date) => date.toISOString().slice(0, 10);
const localToday = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
};
const titleCase = (value) => value.charAt(0).toUpperCase() + value.slice(1);
const formatDay = (value, options = {}) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...options }).format(new Date(`${value}T12:00:00`));
const formatFeedbackTime = (seconds) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(seconds * 1000));
const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

function App() {
  const [view, setView] = useState('overview');
  const [era, setEra] = useState('now');
  const [menu, setMenu] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [menuStatus, setMenuStatus] = useState('loading');
  const [dataSource, setDataSource] = useState(isSupabaseConfigured ? 'supabase' : 'local-preview');
  const [mood, setMood] = useState('happy');
  const [mascotLine, setMascotLine] = useState('Your plate, your voice. Let\'s make the mess better.');
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [toast, setToast] = useState(null);
  const [takeover, setTakeover] = useState('idle');
  const lastCommentRef = useRef(0);
  const lastLineRef = useRef('');
  const bubbleTimerRef = useRef();
  const idleTimerRef = useRef();
  const takeoverTimerRef = useRef();
  const takeoverRef = useRef('idle');
  const keySequenceRef = useRef('');

  useEffect(() => { takeoverRef.current = takeover; }, [takeover]);

  const comment = (action, requestedMood) => {
    const now = Date.now();
    if (now - lastCommentRef.current < 2000) return;
    const lines = ACTION_LINES[action] || ACTION_LINES.click;
    const available = lines.filter((line) => line !== lastLineRef.current);
    const line = available[Math.floor(Math.random() * available.length)] || lines[0];
    lastCommentRef.current = now;
    lastLineRef.current = line;
    setMascotLine(line);
    setBubbleVisible(true);
    window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setBubbleVisible(false), 3000);
    if (requestedMood) setMood(requestedMood);
  };

  const resetIdle = () => {
    window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setMood('bored');
      comment('scroll', 'bored');
    }, 15000);
  };

  useEffect(() => {
    let mounted = true;
    setMenuStatus('loading');
    Promise.all([fetchMenu(), fetchRatings()]).then(([menuResult, storedRatings]) => {
      if (!mounted) return;
      setMenu(menuResult.data);
      setDataSource(menuResult.source);
      setRatings(storedRatings);
      setMenuStatus('ready');
    }).catch(() => { if (mounted) setMenuStatus('error'); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const events = ['pointermove', 'keydown', 'scroll'];
    events.forEach((event) => window.addEventListener(event, resetIdle, { passive: true }));
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        if (document.hidden === false) {
          setMood('missed');
          comment('return', 'missed');
        }
        resetIdle();
      }
    };
    const onCopy = () => comment('copy');
    const onResize = () => comment('resize');
    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('copy', onCopy);
    window.addEventListener('resize', onResize);
    resetIdle();
    const takeoverDelay = 30000 + Math.floor(Math.random() * 30001);
    takeoverTimerRef.current = window.setTimeout(() => {
      setTakeover('breaking');
      window.setTimeout(() => setTakeover((current) => current === 'breaking' ? 'active' : current), 5200);
    }, takeoverDelay);
    return () => {
      events.forEach((event) => window.removeEventListener(event, resetIdle));
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('copy', onCopy);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(idleTimerRef.current);
      window.clearTimeout(takeoverTimerRef.current);
      window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      keySequenceRef.current = `${keySequenceRef.current}${event.key.toLowerCase()}`.slice(-10);
      if (keySequenceRef.current.endsWith('snacktime') && takeoverRef.current !== 'idle') rescueMascot();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 4000);
  };

  const startTakeover = () => {
    if (takeover !== 'idle') return;
    setTakeover('breaking');
    window.setTimeout(() => setTakeover((current) => current === 'breaking' ? 'active' : current), 5200);
  };
  const rescueMascot = () => {
    if (takeover === 'idle') return;
    setTakeover('rescuing');
    setMood('happy');
    comment('click', 'happy');
    window.setTimeout(() => setTakeover('idle'), 900);
  };

  const go = (nextView) => {
    setView(nextView);
    comment('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const today = localToday();
  const todayMeals = useMemo(() => menu.filter((item) => item.service_date === today), [menu, today]);
  const currentMood = takeover === 'idle' ? mood : 'scared';

  const submitRating = async (payload) => {
    try {
      const saved = await saveRating(payload);
      setRatings((current) => [saved, ...current]);
      setMood('happy');
      showToast(dataSource === 'supabase' ? 'Rating saved to the mess board.' : 'Rating saved in local preview mode.');
      return true;
    } catch (error) {
      showToast(error.message || 'Could not save that rating.', 'error');
      return false;
    }
  };

  const submitWaste = async (payload) => {
    try {
      await saveWasteReport(payload);
      showToast(dataSource === 'supabase' ? 'Waste report sent to the kitchen team.' : 'Report saved in local preview mode.');
      setMood('happy');
      return true;
    } catch (error) {
      showToast(error.message || 'Could not send that report.', 'error');
      return false;
    }
  };

  return (
    <div className={`app-shell era-${era} takeover-${takeover}`} onClickCapture={(event) => {
      if (event.target.closest('button, a')) comment('click');
    }} onChangeCapture={(event) => {
      if (event.target.matches('input, textarea, select')) comment('typing');
    }} onDoubleClickCapture={() => comment('click')}>
      {era === '1999' && <div className="marquee" aria-hidden="true">★ WELCOME TO THE HOSTEL MESS BOARD ★ BEST VIEWED WITH A FULL STOMACH ★</div>}
      <header className="topbar breakable">
        <button className="brand" onClick={() => go('overview')} aria-label="Go to Hostel Mess Board overview">
          <span className="brand-mark">{PLATFORM.emoji}</span>
          <span><strong>Hostel Mess</strong><small>BOARD / FEEDBACK THAT FEEDS BACK</small></span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV.slice(0, 5).map((item) => <button key={item.id} className={view === item.id ? 'active' : ''} onClick={() => go(item.id)}><span>{item.icon}</span>{item.label}</button>)}
        </nav>
        <div className="top-actions">
          <label className="era-picker">Time machine
            <select value={era} onChange={(event) => { setEra(event.target.value); comment('click'); }} aria-label="Choose a time machine era">
              <option value="now">Now</option><option value="1999">1999</option><option value="2010">2010</option><option value="2077">2077</option>
            </select>
          </label>
          <button className="avatar-button" onClick={() => go('interview')} aria-label="Open Hire or Fire interview">RM</button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-head"><span className="eyebrow">YOUR MESS, MEASURED</span><span className={`live-dot ${dataSource === 'supabase' ? 'remote' : ''}`} title={dataSource === 'supabase' ? 'Connected to Supabase' : 'Local preview mode'} /></div>
          <nav aria-label="All features">
            {NAV.map((item) => <button key={item.id} className={view === item.id ? 'selected' : ''} onClick={() => go(item.id)}><span className="nav-icon">{item.icon}</span><span>{item.label}</span>{item.id === 'insights' && ratings.length > 0 && <b>{ratings.length}</b>}</button>)}
          </nav>
          <div className="sidebar-note"><span className="spark">✦</span><strong>Small reports.<br />Big improvements.</strong><p>Every rating helps the next plate land better.</p></div>
          <button className="mini-rescue" onClick={startTakeover}>◈ test takeover sequence</button>
        </aside>

        <main className="main-content">
          {view === 'overview' && <Overview todayMeals={todayMeals} today={today} onNavigate={go} menuStatus={menuStatus} />}
          {view === 'menu' && <MenuPage menu={menu} today={today} status={menuStatus} />}
          {view === 'rate' && <RatePage meals={todayMeals} today={today} onSubmit={submitRating} />}
          {view === 'waste' && <WastePage meals={todayMeals} today={today} onSubmit={submitWaste} />}
          {view === 'insights' && <InsightsPage ratings={ratings} onTakeover={startTakeover} source={dataSource} />}
          {view === 'ledger' && <FeedbackLedger onMood={setMood} onHover={() => comment('hover')} />}
          {view === 'interview' && <InterviewGame era={era} onMood={setMood} />}
        </main>

        <aside className="mascot-rail">
          <Mascot mood={currentMood} line={mascotLine} bubbleVisible={bubbleVisible} takeover={takeover} onRescue={rescueMascot} />
          <div className="rail-card breakable"><span className="eyebrow">THIS WEEK</span><strong>{ratings.length ? `${ratings.length} ratings logged` : 'Your voice is first'}</strong><span>Make today\'s meal count.</span></div>
          <div className="rail-card purple-card breakable"><span className="eyebrow">RIVAL ALERT</span><strong>{RIVAL.name} is watching.</strong><span>{RIVAL.tagline}</span></div>
        </aside>
      </div>

      {takeover !== 'idle' && <TakeoverOverlay phase={takeover} onRescue={rescueMascot} />}
      {toast && <div className={`toast toast-${toast.type}`} role="status">{toast.type === 'success' ? '✓' : '!'} {toast.message}</div>}
      <footer className="footer"><span>Hostel Mess Board</span><span>Built for better plates · Drops 1–6</span><span>{era === 'now' ? 'Now, but make it useful.' : `Viewing the ${era} edition.`}</span></footer>
    </div>
  );
}

function Mascot({ mood, line, bubbleVisible, takeover, onRescue }) {
  const meta = MOODS[mood] || MOODS.happy;
  return <div className="mascot-wrap">
    <div className={`mascot-card ${meta.className} ${takeover !== 'idle' ? 'trapped' : ''}`}>
      <div className="mascot-top"><span className="eyebrow">PICO / PLATFORM MASCOT</span><span className="mood-pill">{meta.label}</span></div>
      <div className="mascot-stage">
        <div className="mascot-shadow" />
        <div className="mascot-orb" aria-label={`${PLATFORM.name} mascot, ${meta.label.toLowerCase()} mood`} role="img"><span className="orb-face">{meta.face}</span><span className="orb-leaf">✦</span></div>
        {takeover !== 'idle' && <button className="rescue-trigger" onClick={onRescue} aria-label="Rescue Pico">🔓</button>}
      </div>
      <div className={`speech-bubble ${bubbleVisible ? 'visible' : ''}`}>{takeover !== 'idle' ? 'psst… type snacktime. The jar is listening.' : line}</div>
      <div className="mascot-name"><strong>{PLATFORM.name}</strong><span>your plate pal</span></div>
    </div>
  </div>;
}

function Overview({ todayMeals, today, onNavigate, menuStatus }) {
  return <>
    <section className="hero-grid breakable">
      <div className="hero-copy"><div className="eyebrow accent">THE MESS, BUT SMARTER <span className="spark">✦</span></div><h1>Good food deserves<br /><em>good feedback.</em></h1><p>See what\'s cooking, rate every bite, and help your mess team waste less. Your next meal is already listening.</p><div className="hero-actions"><RunawayButton onAction={() => onNavigate('menu')} /><button className="button ghost" onClick={() => onNavigate('rate')}>Rate today\'s plate <span>→</span></button></div><div className="micro-proof"><span className="avatar-stack"><i>A</i><i>R</i><i>S</i></span><span>Residents are shaping<br />this week\'s menu.</span></div></div>
      <div className="hero-orbit"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-plate"><span>🍛</span><small>today\'s mood</small><strong>hungry<br />for change</strong></div><div className="floating-note note-top">NO MORE<br /><b>mystery curry</b> ✦</div><div className="floating-note note-bottom">LESS WASTE<br /><b>MORE TASTE</b> ↗</div></div>
    </section>
    <section className="section-head"><div><span className="eyebrow">TODAY · {formatDay(today, { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase()}</span><h2>What\'s on your plate?</h2></div><button className="text-button" onClick={() => onNavigate('menu')}>See full week <span>→</span></button></section>
    {menuStatus === 'loading' ? <LoadingCard /> : todayMeals.length ? <div className="meal-strip">{todayMeals.map((meal) => <MealCard key={meal.id} meal={meal} />)}</div> : <EmptyState title="No menu published for today" body="The kitchen team has not posted today's menu yet. Check back soon." />}
    <section className="quick-grid"><button className="quick-card orange" onClick={() => onNavigate('rate')}><span className="quick-icon">★</span><span><strong>Rate your meal</strong><small>Make your bite count</small></span><b>↗</b></button><button className="quick-card blue" onClick={() => onNavigate('waste')}><span className="quick-icon">↘</span><span><strong>Report food waste</strong><small>Small report, real impact</small></span><b>↗</b></button><button className="quick-card cream" onClick={() => onNavigate('insights')}><span className="quick-icon">◒</span><span><strong>Read the insights</strong><small>What\'s winning this week</small></span><b>↗</b></button></section>
    <section className="values-row"><div><span className="value-number">86%</span><span>of residents say<br />feedback matters</span></div><div><span className="value-number">−12kg</span><span>food waste<br />this month</span></div><div><span className="value-number">4.2<span>/5</span></span><span>average mess<br />happiness</span></div></section>
  </>;
}

function RunawayButton({ onAction }) {
  const [dodges, setDodges] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dodge = () => { const next = dodges + 1; setDodges(next); setPosition({ x: (next % 2 ? 1 : -1) * (30 + next * 12), y: next % 2 ? -18 : 18 }); };
  const activate = (event) => {
    if (event.detail === 0 || dodges >= 3) onAction();
    else dodge();
  };
  return <div className="runaway-stage"><button className={`button primary runaway ${dodges >= 3 ? 'ready' : ''}`} style={{ transform: `translate(${position.x}px, ${position.y}px)` }} onMouseEnter={() => { if (dodges < 3) dodge(); }} onClick={activate}>Open this week <span>→</span></button>{dodges > 0 && dodges < 4 && <small className="chase-note">{dodges === 3 ? 'PICO: okay, okay… click me.' : `PICO: catch me ${4 - dodges} more time${dodges === 2 ? '' : 's'}!`}</small>}</div>;
}

function MenuPage({ menu, today, status }) {
  const dates = getWeekDates();
  return <PageIntro eyebrow="THE WEEK AHEAD" title="A menu worth showing up for" description="One clear view of breakfast, lunch, snacks and dinner — with today highlighted so you never miss the good stuff." /> && <section className="menu-page">{status === 'loading' ? <LoadingCard /> : dates.map((date) => { const dateValue = iso(date); const items = menu.filter((item) => item.service_date === dateValue); return <article className={`day-card ${dateValue === today ? 'today' : ''}`} key={dateValue}><div className="day-heading"><div><span className="eyebrow">{dateValue === today ? 'TODAY' : formatDay(dateValue, { weekday: 'short' }).toUpperCase()}</span><h3>{formatDay(dateValue, { day: 'numeric', month: 'short' })}</h3></div>{dateValue === today && <span className="today-badge">ON THE MENU</span>}</div>{items.length ? <div className="day-meals">{items.map((meal) => <MealCard key={meal.id} meal={meal} compact />)}</div> : <p className="muted">No published meal for this slot yet.</p>}</article>; })}</section>;
}

function MealCard({ meal, compact = false }) {
  const icons = { breakfast: '☀', lunch: '◒', snacks: '✦', dinner: '☾' };
  return <article className={`meal-card ${compact ? 'compact' : ''}`}><div className={`meal-icon ${meal.meal_type}`}>{icons[meal.meal_type] || '✦'}</div><div><span className="meal-type">{titleCase(meal.meal_type)}</span><h3>{meal.dish_name}</h3><p>{meal.description || 'Served fresh from the mess kitchen.'}</p></div><span className="meal-arrow">↗</span></article>;
}

function RatePage({ meals, today, onSubmit }) {
  const [selected, setSelected] = useState(meals[0]?.dish_name || '');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('idle');
  useEffect(() => { if (!selected && meals[0]) setSelected(meals[0].dish_name); }, [meals, selected]);
  const submit = async (event) => { event.preventDefault(); if (!selected || !rating) return setStatus('invalid'); setStatus('saving'); const success = await onSubmit({ service_date: today, meal_type: meals.find((meal) => meal.dish_name === selected)?.meal_type || 'lunch', dish_name: selected, rating, comment: comment.trim() || null }); setStatus(success ? 'success' : 'error'); if (success) { setRating(0); setComment(''); } };
  return <><PageIntro eyebrow="YOUR TAKE" title="How did today taste?" description="A quick rating helps the kitchen spot favourites, fix misses, and plan better plates." /><div className="form-layout"><form className="panel rating-panel" onSubmit={submit}><div className="panel-kicker">01 / PICK A DISH</div><label>Today\'s menu item<select value={selected} onChange={(event) => setSelected(event.target.value)}><option value="">Choose a dish</option>{meals.map((meal) => <option key={meal.id} value={meal.dish_name}>{titleCase(meal.meal_type)} · {meal.dish_name}</option>)}</select></label><div className="rating-label"><span>02 / GIVE IT A SCORE</span><strong>{rating ? `${rating}/5` : 'Tap a star'}</strong></div><div className="star-row" role="radiogroup" aria-label="Rating out of five">{[1, 2, 3, 4, 5].map((value) => <button type="button" key={value} className={value <= rating ? 'selected' : ''} onClick={() => setRating(value)} aria-label={`${value} out of 5 stars`} aria-pressed={value <= rating}>★</button>)}</div><label>03 / ANYTHING TO ADD?<textarea value={comment} onChange={(event) => setComment(event.target.value)} maxLength={500} placeholder="Too spicy? Perfectly crisp? Tell the kitchen…" /></label>{status === 'invalid' && <p className="form-error">Choose a dish and a rating before sending.</p>}<button className="button primary full" disabled={status === 'saving'}>{status === 'saving' ? 'Saving…' : 'Send my rating →'}</button>{status === 'success' && <p className="form-success">Thanks — your plate has a voice now.</p>}</form><div className="side-story orange-story"><span className="story-icon">✦</span><span className="eyebrow">WHY IT MATTERS</span><h3>One honest star can change tomorrow\'s lunch.</h3><p>Ratings are grouped by dish and date, so the kitchen sees patterns instead of one-off noise.</p><div className="story-line"><span>01</span><span>Rate honestly</span></div><div className="story-line"><span>02</span><span>See the trend</span></div><div className="story-line"><span>03</span><span>Eat better together</span></div></div></div></>;
}

function WastePage({ meals, today, onSubmit }) {
  const [meal, setMeal] = useState(meals[0]?.meal_type || 'lunch');
  const [dish, setDish] = useState(meals[0]?.dish_name || '');
  const [amount, setAmount] = useState('');
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);
  const submit = async (event) => { event.preventDefault(); if (!amount.trim()) return; const success = await onSubmit({ service_date: today, meal_type: meal, dish_name: dish || null, amount: amount.trim(), comment: comment.trim() || null }); if (success) { setSent(true); setAmount(''); setComment(''); } };
  return <><PageIntro eyebrow="LESS WASTE / MORE TASTE" title="Tell us what got left behind" description="No blame, no shame. A useful report helps the kitchen adjust portions, timing, and recipes." /><div className="form-layout"><form className="panel waste-panel" onSubmit={submit}><div className="panel-kicker">WASTE REPORT · {formatDay(today, { month: 'short', day: 'numeric' })}</div><label>Which meal?<select value={meal} onChange={(event) => setMeal(event.target.value)}>{['breakfast', 'lunch', 'snacks', 'dinner'].map((value) => <option key={value} value={value}>{titleCase(value)}</option>)}</select></label><label>Dish or category<input value={dish} onChange={(event) => setDish(event.target.value)} placeholder="e.g. dal, rice, side dish" /></label><label>How much was left?<div className="amount-row">{['A little', 'Half plate', 'Most of it', 'Full serving'].map((value) => <button type="button" key={value} className={amount === value ? 'selected' : ''} onClick={() => setAmount(value)}>{value}</button>)}</div><input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Or type an amount" /></label><label>Optional note<textarea value={comment} onChange={(event) => setComment(event.target.value)} maxLength={500} placeholder="What could make this meal work better?" /></label><button className="button primary full" disabled={!amount.trim()}>Send report →</button>{sent && <p className="form-success">Report received. That\'s one step toward a less wasteful mess.</p>}</form><div className="waste-visual"><div className="bin-illustration"><span>♻</span></div><span className="eyebrow">THE SMALL STUFF ADDS UP</span><strong>Every report is a clue, not a complaint.</strong><p>We keep the useful signal: meal, amount, and what might help next time.</p></div></div></>;
}

function InsightsPage({ ratings, onTakeover, source }) {
  const aggregates = Object.values(ratings.reduce((acc, item) => { const current = acc[item.dish_name] || { dish: item.dish_name, total: 0, count: 0 }; current.total += Number(item.rating); current.count += 1; acc[item.dish_name] = current; return acc; }, {})).map((item) => ({ ...item, average: item.total / item.count })).sort((a, b) => b.average - a.average);
  const average = ratings.length ? ratings.reduce((sum, item) => sum + Number(item.rating), 0) / ratings.length : 0;
  return <><PageIntro eyebrow="THE SIGNAL" title="What\'s winning this week" description="Real ratings, simple patterns. Sample counts stay visible so a tiny lead never pretends to be a landslide." /><div className="insight-hero panel"><div><span className="eyebrow">MESS HAPPINESS</span><div className="big-score">{average ? average.toFixed(1) : '—'}<small>/5</small></div><div className="bar-track"><span style={{ width: `${average ? average / 5 * 100 : 0}%` }} /></div><p>{ratings.length ? `${ratings.length} stored rating${ratings.length === 1 ? '' : 's'} · ${source === 'supabase' ? 'live Supabase data' : 'local preview data'}` : 'Your first rating starts the signal.'}</p></div><div className="score-orb">{average >= 4 ? '✦' : average >= 3 ? '◌' : '·'}<small>{average >= 4 ? 'GOOD VIBES' : average >= 3 ? 'ROOM TO GROW' : ratings.length ? 'LET\'S FIX IT' : 'NO DATA YET'}</small></div></div><div className="insight-columns"><InsightList title="BEST ON THE BOARD" items={aggregates.slice(0, 3)} empty="No dish has ratings yet." accent="orange" /><InsightList title="NEEDS A LITTLE LOVE" items={aggregates.slice(-3).reverse()} empty="No low spots — yet." accent="blue" /></div><div className="insight-foot"><span>Want to see the rival in action?</span><button className="text-button" onClick={onTakeover}>Trigger takeover demo ↗</button></div></>;
}

function InsightList({ title, items, empty, accent }) { return <section className={`insight-list ${accent}`}><div className="section-head"><div><span className="eyebrow">{title}</span></div></div>{items.length ? items.map((item, index) => <div className="rank-row" key={item.dish}><span className="rank">0{index + 1}</span><div className="rank-copy"><strong>{item.dish}</strong><small>{item.count} rating{item.count === 1 ? '' : 's'}</small></div><span className="rank-score">{item.average.toFixed(1)} <i>★</i></span></div>) : <div className="empty-inline">{empty}</div>}</section>; }

function FeedbackLedger({ onMood, onHover }) {
  const average = FEEDBACK.reduce((sum, item) => sum + item.rating, 0) / FEEDBACK.length;
  useEffect(() => { onMood(average >= 4 ? 'happy' : average >= 3 ? 'neutral' : 'sad'); }, [average, onMood]);
  const reactions = ['PICO says: finally, a useful late-night decision.', 'PICO says: family approval is a serious metric.', 'PICO says: faster than excuses is the dream.', 'PICO says: the spinner has been unspun.', 'PICO says: productivity with a side of chaos.'];
  return <><PageIntro eyebrow="ARCHIVE / UNFILTERED" title="The feedback ledger" description="Five historic notes, decoded and sorted. The average sets PICO\'s mood: 3.8/5, a very honest neutral." /><div className="ledger-summary panel"><div><span className="eyebrow">ARCHIVE AVERAGE</span><strong>{average.toFixed(1)} <span>/ 5</span></strong><div className="ledger-stars">{'★'.repeat(Math.round(average))}<i>{'★'.repeat(5 - Math.round(average))}</i></div></div><div className="ledger-bar"><span style={{ width: `${average / 5 * 100}%` }} /></div><span className="neutral-badge">NEUTRAL SIGNAL</span></div><div className="ledger-grid">{FEEDBACK.map((item, index) => <article className="ledger-card" key={item.id} onMouseEnter={onHover}><div className="ledger-head"><img src={item.photo} alt="Historic feedback profile" /><span>{formatFeedbackTime(item.timestamp)}</span><strong>{'★'.repeat(item.rating)}<i>{'★'.repeat(5 - item.rating)}</i></strong></div><p>“{item.comment}”</p><div className="ledger-reaction"><span>{PLATFORM.emoji}</span>{reactions[index]}</div></article>)}</div></>;
}

function InterviewGame({ era, onMood }) {
  const [mode, setMode] = useState('normal');
  const [order, setOrder] = useState(() => shuffle(QUESTIONS));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [confidence, setConfidence] = useState(100);
  const [patience, setPatience] = useState(100);
  const [seconds, setSeconds] = useState(10);
  const [typed, setTyped] = useState('');
  const [answers, setAnswers] = useState([]);
  const [reaction, setReaction] = useState('');
  const [wittyStreak, setWittyStreak] = useState(0);
  const [started, setStarted] = useState(true);
  const [ending, setEnding] = useState(null);
  const [record, setRecord] = useState(() => { try { return JSON.parse(localStorage.getItem('hmb-record') || '{"wins":0,"losses":0}'); } catch { return { wins: 0, losses: 0 }; } });
  const lockRef = useRef(false);
  const answerRef = useRef();
  const nextTimerRef = useRef();
  const question = order[questionIndex % order.length];
  const duration = mode === 'easy' ? 14 : mode === 'hard' ? 7 : 10;

  useEffect(() => { onMood(confidence > 65 ? 'happy' : confidence > 30 ? 'annoyed' : 'scared'); }, [confidence, onMood]);
  useEffect(() => {
    setTyped(''); setSeconds(duration); lockRef.current = false; setReaction('');
    let index = 0; const interval = window.setInterval(() => { index += 1; setTyped(question.q.slice(0, index)); if (index >= question.q.length) window.clearInterval(interval); }, 24);
    return () => window.clearInterval(interval);
  }, [questionIndex, order, duration]);
  useEffect(() => {
    if (!started || ending) return undefined;
    const interval = window.setInterval(() => setSeconds((value) => { if (value <= 1) { window.clearInterval(interval); answerRef.current?.('timeout'); return 0; } return value - 1; }), 1000);
    return () => window.clearInterval(interval);
  }, [questionIndex, started, ending]);
  useEffect(() => () => window.clearTimeout(nextTimerRef.current), []);

  const chooseAnswer = (answerType) => {
    if (lockRef.current || ending) return;
    lockRef.current = true;
    const answer = answerType === 'timeout' ? { type: 'timeout', text: 'The answer timer ran out.', result: 'Silence is a bold brand position.' } : answerType === 'counter' ? { type: 'witty', text: 'Counter-question: what is GRAVY OS doing about dessert?', result: 'A counter-question! The jar is sweating.' } : answers.find((item) => item.type === answerType);
    const isWitty = answer.type === 'witty';
    const nextStreak = isWitty ? wittyStreak + 1 : 0;
    const patienceLoss = answerType === 'counter' ? 35 : isWitty ? (nextStreak >= 3 ? 50 : 25) : answer.type === 'safe' ? 10 : 0;
    const confidenceLoss = answer.type === 'cringe' ? 20 : answer.type === 'timeout' ? 20 : 0;
    const nextPatience = Math.max(0, patience - patienceLoss);
    const nextConfidence = Math.max(0, confidence - confidenceLoss);
    setPatience(nextPatience); setConfidence(nextConfidence); setWittyStreak(nextStreak); setReaction(`${answer.result}${nextStreak >= 3 ? ' Triple-witty combo! Extra patience damage.' : ''}`);
    const nextEnding = nextPatience <= 0 ? 'win' : nextConfidence <= 0 ? 'loss' : null;
    if (nextEnding) { setEnding(nextEnding); const nextRecord = { wins: record.wins + (nextEnding === 'win' ? 1 : 0), losses: record.losses + (nextEnding === 'loss' ? 1 : 0) }; setRecord(nextRecord); localStorage.setItem('hmb-record', JSON.stringify(nextRecord)); }
    else nextTimerRef.current = window.setTimeout(() => { setQuestionIndex((value) => value + 1); setAnswers([]); }, 1800);
  };
  answerRef.current = chooseAnswer;
  useEffect(() => { setAnswers(shuffle(question.answers)); }, [questionIndex, order]);
  const rematch = () => { setOrder(shuffle(QUESTIONS)); setQuestionIndex(0); setConfidence(100); setPatience(100); setSeconds(duration); setEnding(null); setWittyStreak(0); setAnswers([]); setStarted(true); };
  return <><PageIntro eyebrow="DROP 3 / GRAVY OS" title="Hire or fire?" description={`${RIVAL.name} wants to know if PICO has what it takes. ${RIVAL.tagline}`} /><div className="interview-shell panel"><div className="interview-top"><div className="rival-identity"><span className="rival-orb">{RIVAL.emoji}</span><div><strong>{RIVAL.name}</strong><small>THE INTERVIEWER · {RIVAL.tagline}</small></div></div><div className="record"><span>RECORD</span><strong>{record.wins}—{record.losses}</strong></div><div className="mode-tabs" role="group" aria-label="Interview difficulty">{['easy', 'normal', 'hard'].map((value) => <button className={mode === value ? 'active' : ''} key={value} onClick={() => { setMode(value); rematch(); }}>{value}</button>)}</div></div><div className="meters"><Meter label="CANDIDATE / CONFIDENCE" value={confidence} className="confidence" /><Meter label="INTERVIEWER / PATIENCE" value={patience} className="patience" /></div>{ending ? <div className={`ending ${ending}`}><span className="ending-emoji">{ending === 'win' ? '🎉' : '🫥'}</span><span className="eyebrow">{ending === 'win' ? 'GRAVY OS DECISION' : 'GRAVY OS DECISION'}</span><h2>{ending === 'win' ? "YOU'RE HIRED!" : "We'll get back to you..."}</h2><p>{ending === 'win' ? 'PICO has earned an Employee of the Month badge.' : 'The jar will be in touch after it processes that last answer.'}</p><button className="button primary" onClick={rematch}>Rematch →</button></div> : <><div className="question-card"><div className="question-meta"><span>QUESTION {questionIndex + 1} / ∞</span><span className={`timer ${seconds <= 3 ? 'danger' : ''}`}>00:{String(seconds).padStart(2, '0')}</span></div><h2>{typed}<span className="cursor">|</span></h2><div className="answer-grid">{answers.map((answer) => <button key={answer.type} className={`answer ${answer.type}`} onClick={() => chooseAnswer(answer.type)}><span className="answer-tag">{answer.type}</span>{answer.text}</button>)}{wittyStreak >= 2 && <button className="answer counter" onClick={() => chooseAnswer('counter')}><span className="answer-tag">SUPER MOVE</span>Counter-question ↗</button>}</div></div><div className="reaction-line">{reaction || 'Choose your answer. The jar is listening.'}</div><div className="candidate-note">PICO mood: <strong>{confidence > 65 ? 'CONFIDENT' : confidence > 30 ? 'NERVOUS' : 'PANICKING'}</strong>{wittyStreak > 0 && <span> · witty streak {wittyStreak}</span>}</div></>}</div></>;
}

function Meter({ label, value, className }) { return <div className={`meter ${className}`}><div><span>{label}</span><strong>{value}</strong></div><div className="meter-track"><span style={{ width: `${value}%` }} /></div></div>; }

function TakeoverOverlay({ phase, onRescue }) { return <div className={`takeover-overlay ${phase}`} role="dialog" aria-label="Hostile takeover sequence"><div className="breakage"><span className="break-piece one">MENU</span><span className="break-piece two">RATINGS</span><span className="break-piece three">WASTE</span><span className="break-piece four">PICO</span></div>{phase === 'breaking' ? <div className="takeover-message"><span className="glitch">SIGNAL HIJACKED</span><h2>The mess is breaking.</h2><p>GRAVY OS is moving in…</p></div> : <div className="takeover-message active-message"><span className="rival-orb">{RIVAL.emoji}</span><span className="eyebrow">{RIVAL.name} / SYSTEM UPGRADE</span><h2>Don\'t worry, we fixed it.</h2><p>{RIVAL.tagline} PICO was getting too attached to the seasoning.</p><div className="caged-mascot">🍊<span>help!</span><button className="rescue-trigger big" onClick={onRescue} aria-label="Rescue Pico">🔓</button></div><small>Hint: PICO whispers a word the jar cannot resist.</small></div>}</div>; }

function PageIntro({ eyebrow, title, description }) { return <section className="page-intro"><span className="eyebrow accent">{eyebrow}</span><h1>{title}</h1><p>{description}</p></section>; }
function LoadingCard() { return <div className="loading-card"><span className="loader" />Loading the kitchen board…</div>; }
function EmptyState({ title, body }) { return <div className="empty-state"><span>◌</span><h3>{title}</h3><p>{body}</p></div>; }

export default App;
