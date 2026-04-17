import { useState, useEffect, useRef } from "react";

const N = '#00ff88';
const BG = '#04080f';
const SRF = '#0a1220';
const CRD = '#0f1a2e';
const BRD = '#1a2d4a';
const TX = '#dff0f8';
const DM = '#6b8299';
const CY = '#00d4ff';
const DNG = '#ff4466';
const GLD = '#ffc947';

const GS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:${BG};color:${TX};font-family:'Rajdhani',sans-serif;min-height:100vh}
.pg{min-height:100vh;animation:fadeIn .35s ease}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes glowPulse{0%,100%{text-shadow:0 0 20px ${N}66,0 0 40px ${N}33}50%{text-shadow:0 0 40px ${N}99,0 0 80px ${N}55}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.bg-fx{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(ellipse at 15% 60%,#00331a 0%,transparent 45%),
             radial-gradient(ellipse at 85% 15%,#001133 0%,transparent 45%),${BG};
}
.bg-fx::after{content:'';position:absolute;inset:0;
  background-image:repeating-linear-gradient(0deg,transparent,transparent 55px,rgba(0,255,136,.025) 55px,rgba(0,255,136,.025) 56px),
                   repeating-linear-gradient(90deg,transparent,transparent 55px,rgba(0,255,136,.025) 55px,rgba(0,255,136,.025) 56px);}
.cnt{position:relative;z-index:1}
.card{background:linear-gradient(135deg,${CRD} 0%,#0a1628 100%);border:1px solid ${BRD};border-radius:16px;position:relative;overflow:hidden}
.card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,${N}44,transparent)}
.inp{width:100%;padding:11px 15px;background:rgba(255,255,255,.05);border:1px solid ${BRD};border-radius:10px;
  color:${TX};font-family:'Rajdhani',sans-serif;font-size:16px;transition:all .2s;outline:none}
.inp:focus{border-color:${N};box-shadow:0 0 0 3px ${N}22}
.inp::placeholder{color:${DM}}
select.inp option{background:${CRD}}
.btn{padding:11px 22px;border-radius:10px;border:none;cursor:pointer;font-family:'Rajdhani',sans-serif;
  font-size:15px;font-weight:700;letter-spacing:1px;transition:all .2s;text-transform:uppercase}
.btn-p{background:linear-gradient(135deg,${N},#00cc6a);color:#000;box-shadow:0 4px 18px ${N}44}
.btn-p:hover{transform:translateY(-2px);box-shadow:0 6px 24px ${N}66}
.btn-p:active{transform:translateY(0)}
.btn-s{background:transparent;border:1px solid ${N};color:${N}}
.btn-s:hover{background:${N}11}
.btn-d{background:linear-gradient(135deg,${DNG},#cc0033);color:#fff;box-shadow:0 4px 18px ${DNG}44}
.bb{width:54px;height:54px;border-radius:50%;border:none;cursor:pointer;font-family:'Orbitron',sans-serif;
  font-size:14px;font-weight:700;transition:all .15s;display:flex;align-items:center;justify-content:center}
.bb:hover{transform:scale(1.12)}
.bb:active{transform:scale(.93)}
.bb0{background:${CRD};border:1px solid ${BRD};color:${DM}}
.bbn{background:linear-gradient(135deg,#001a33,#002244);border:1px solid ${CY}44;color:${CY}}
.bb4{background:linear-gradient(135deg,#003300,#004400);border:1px solid ${N};color:${N};box-shadow:0 0 12px ${N}33}
.bb6{background:linear-gradient(135deg,#004400,#006600);border:1px solid ${N};color:${N};box-shadow:0 0 18px ${N}55}
.bbW{background:linear-gradient(135deg,#330010,#550020);border:1px solid ${DNG};color:${DNG};box-shadow:0 0 12px ${DNG}44}
.bbE{background:linear-gradient(135deg,#221100,#332200);border:1px solid ${GLD}55;color:${GLD}}
.tab{padding:7px 18px;border-radius:8px;border:none;cursor:pointer;background:transparent;
  color:${DM};font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:600;transition:all .2s;letter-spacing:.5px}
.tab.on{background:${N}22;color:${N}}
.livebadge{display:inline-flex;align-items:center;gap:5px;background:${DNG}22;border:1px solid ${DNG};
  color:${DNG};padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:1px}
.ldot{width:6px;height:6px;border-radius:50%;background:${DNG};animation:pulse 1s infinite}
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:100;display:flex;
  align-items:center;justify-content:center;backdrop-filter:blur(4px);animation:fadeIn .2s ease}
.modal{background:linear-gradient(135deg,${CRD},#0a1628);border:1px solid ${BRD};border-radius:20px;
  padding:26px;width:90%;max-width:370px}
.toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);
  background:${CRD};border:1px solid ${N}44;color:${TX};padding:9px 18px;
  border-radius:10px;z-index:200;font-size:14px;animation:slideUp .2s ease;white-space:nowrap}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:${BG}}
::-webkit-scrollbar-thumb{background:${BRD};border-radius:3px}
`;

const ls = {
  g: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  s: (k, v) => localStorage.setItem(k, JSON.stringify(v))
};
const genCode = () => 'GS-' + Math.random().toString(36).substr(2, 4).toUpperCase();
const fmtOv = b => `${Math.floor(b / 6)}.${b % 6}`;
const calcRR = (r, b) => b === 0 ? '0.00' : ((r / b) * 6).toFixed(2);
const calcRRR = (need, b, maxB) => { const r = maxB - b; return r <= 0 ? '∞' : need <= 0 ? '0.00' : ((need / r) * 6).toFixed(2); };
const calcWP = (score, balls, wickets, target, maxBalls) => {
  if (!target) return 50;
  const need = target - score, rem = maxBalls - balls, wl = 10 - wickets;
  if (need <= 0) return 100;
  if (rem <= 0 || wl <= 0) return 0;
  const rrr = (need / rem) * 6;
  return Math.max(5, Math.min(95, Math.round((50 - (rrr - 7) * 4.5) * (wl / 10))));
};

async function saveRoom(code, data) {
  const payload = JSON.stringify({ ...data, ts: Date.now() });
  try { await window.storage.set(`room:${code}`, payload, true); } catch { ls.s(`room:${code}`, { ...data, ts: Date.now() }); }
}
async function loadRoom(code) {
  try {
    const r = await window.storage.get(`room:${code}`, true);
    return r ? JSON.parse(r.value) : null;
  } catch {
    return ls.g(`room:${code}`);
  }
}

function Toast({ msg }) { return <div className="toast">✓ {msg}</div>; }

function Logo({ big }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: big ? 14 : 10 }}>
      <div style={{ width: big ? 58 : 36, height: big ? 58 : 36, borderRadius: '50%', background: `linear-gradient(135deg,${N},#00cc6a)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: big ? 30 : 18, boxShadow: `0 0 22px ${N}55`, flexShrink: 0 }}>🏏</div>
      <div>
        <div style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: big ? 30 : 22, color: N, textShadow: `0 0 20px ${N}66`, letterSpacing: 2 }}>GullyScore</div>
        <div style={{ fontSize: big ? 12 : 10, color: DM, letterSpacing: 3, textTransform: 'uppercase' }}>Live Cricket Scorer</div>
      </div>
    </div>
  );
}

function BackBtn({ onClick }) {
  return <button onClick={onClick} style={{ background: 'none', border: `1px solid ${BRD}`, color: DM, cursor: 'pointer', fontSize: 14, padding: '6px 14px', borderRadius: 8, fontFamily: 'Rajdhani', fontWeight: 600 }}>← Back</button>;
}

/* ===== LOGIN ===== */
function LoginPage({ onLogin }) {
  const [tab, setTab] = useState('login');
  const [f, setF] = useState({ u: '', p: '', c: '' });
  const [err, setErr] = useState('');
  const h = (k, v) => setF(x => ({ ...x, [k]: v }));
  const submit = () => {
    setErr('');
    const users = ls.g('gs_users') || {};
    if (tab === 'login') {
      if (!users[f.u]) return setErr('User not found');
      if (users[f.u].p !== f.p) return setErr('Wrong password');
      ls.s('gs_user', { u: f.u }); onLogin({ u: f.u });
    } else {
      if (f.u.length < 3) return setErr('Username min 3 chars');
      if (users[f.u]) return setErr('Username taken');
      if (f.p.length < 4) return setErr('Password min 4 chars');
      if (f.p !== f.c) return setErr("Passwords don't match");
      ls.s('gs_users', { ...users, [f.u]: { p: f.p } });
      ls.s('gs_user', { u: f.u }); onLogin({ u: f.u });
    }
  };
  return (
    <div className="pg" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 20 }}>
      <div className="bg-fx" />
      <div className="cnt" style={{ width: '100%', maxWidth: 390 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 60, animation: 'float 3s ease-in-out infinite', display: 'inline-block', marginBottom: 16 }}>🏏</div>
          <Logo big />
        </div>
        <div className="card" style={{ padding: 26 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 22, background: SRF, borderRadius: 10, padding: 4 }}>
            {['login', 'register'].map(t => (
              <button key={t} className={`tab ${tab === t ? 'on' : ''}`} style={{ flex: 1 }} onClick={() => { setTab(t); setErr(''); }}>
                {t === 'login' ? '🔑 Login' : '🚀 Register'}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div>
              <div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>USERNAME</div>
              <input className="inp" placeholder="Your username" value={f.u} onChange={e => h('u', e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
            </div>
            <div>
              <div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>PASSWORD</div>
              <input className="inp" type="password" placeholder="Password" value={f.p} onChange={e => h('p', e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
            </div>
            {tab === 'register' && (
              <div>
                <div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>CONFIRM PASSWORD</div>
                <input className="inp" type="password" placeholder="Confirm password" value={f.c} onChange={e => h('c', e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
              </div>
            )}
            {err && <div style={{ color: DNG, fontSize: 13, textAlign: 'center', padding: '4px 0' }}>{err}</div>}
            <button className="btn btn-p" style={{ width: '100%', marginTop: 4 }} onClick={submit}>
              {tab === 'login' ? '🏏 Enter the Ground' : '✨ Create Account'}
            </button>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 16, color: DM, fontSize: 13 }}>Score your gully matches. Live. 🏟️</div>
      </div>
    </div>
  );
}

/* ===== HOME ===== */
function HomePage({ user, onNav, onLogout }) {
  return (
    <div className="pg" style={{ minHeight: '100vh', padding: 20 }}>
      <div className="bg-fx" />
      <div className="cnt" style={{ maxWidth: 460, margin: '0 auto', paddingTop: 36 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 38 }}>
          <Logo />
          <button className="btn btn-s" style={{ padding: '7px 14px', fontSize: 13 }} onClick={onLogout}>Logout</button>
        </div>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 13, color: DM, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>Welcome back,</div>
          <div style={{ fontFamily: 'Orbitron', fontSize: 28, fontWeight: 900, color: N, animation: 'glowPulse 3s ease-in-out infinite' }}>{user.u} 🏏</div>
          <div style={{ color: DM, fontSize: 14, marginTop: 5 }}>Ready to score?</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { icon: '🎙️', title: 'Create Room', sub: 'Start a new match as Umpire', desc: 'Set up teams, overs & share room code with spectators 🔑', color: N, page: 'create' },
            { icon: '👁️', title: 'Join Room', sub: 'Watch a live match as Spectator', desc: 'Enter the room code to watch live scoring in real time 📺', color: CY, page: 'join' }
          ].map(c => (
            <div key={c.page} className="card" style={{ padding: 22, cursor: 'pointer', transition: 'transform .2s' }}
              onClick={() => onNav(c.page)}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                <div style={{ width: 50, height: 50, borderRadius: 13, background: `${c.color}18`, border: `1px solid ${c.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Orbitron', fontSize: 17, fontWeight: 700, color: c.color }}>{c.title}</div>
                  <div style={{ color: DM, fontSize: 13, marginTop: 2 }}>{c.sub}</div>
                </div>
              </div>
              <div style={{ color: DM, fontSize: 13, lineHeight: 1.5, borderTop: `1px solid ${BRD}`, paddingTop: 10 }}>{c.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {['⚡ Live Scorecard', '🤖 AI Commentary', '📊 Win Predictor', '🏏 Gully Mode', '🤝 Partnership Tracker'].map(f => (
            <div key={f} style={{ fontSize: 12, color: DM, background: CRD, border: `1px solid ${BRD}`, borderRadius: 20, padding: '3px 11px' }}>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== CREATE ROOM ===== */
function CreatePage({ user, onNav, onStart }) {
  const [f, setF] = useState({ t1: '', t2: '', overs: '10', fmt: 'T20', gully: false });
  const [op1, setOp1] = useState(''); const [op2, setOp2] = useState('');
  const [bowler, setBowler] = useState('');
  const [err, setErr] = useState('');
  const h = (k, v) => setF(x => ({ ...x, [k]: v }));

  const create = async () => {
    if (!f.t1.trim() || !f.t2.trim()) return setErr('Enter both team names');
    if (!op1.trim() || !op2.trim()) return setErr('Enter opening batsmen');
    if (!bowler.trim()) return setErr('Enter opening bowler');
    const code = genCode();
    const totalBalls = parseInt(f.overs) * 6;
    const mkBat = name => ({ name, runs: 0, balls: 0, fours: 0, sixes: 0 });
    const inn1 = {
      batting: f.t1, bowling: f.t2, score: 0, wickets: 0, balls: 0, extras: 0,
      striker: mkBat(op1), nonStriker: mkBat(op2),
      bowler: { name: bowler, balls: 0, runs: 0, wickets: 0 },
      dismissed: [], partnership: { runs: 0, balls: 0 }, partnerships: [],
      overHistory: [[]], commentary: [`Match begins! ${f.t1} vs ${f.t2} 🏏 ${op1} & ${op2} open for ${f.t1}. ${bowler} to bowl.`],
      winProb: 50,
    };
    const match = {
      roomCode: code, umpire: user.u,
      config: { team1: f.t1, team2: f.t2, overs: parseInt(f.overs), fmt: f.fmt, gully: f.gully, totalBalls },
      innings: 1, inn1, inn2: null, status: 'live', result: null, ts: Date.now()
    };
    await saveRoom(code, match);
    onStart(match, true);
  };

  return (
    <div className="pg" style={{ minHeight: '100vh', padding: 20 }}>
      <div className="bg-fx" />
      <div className="cnt" style={{ maxWidth: 460, margin: '0 auto', paddingTop: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
          <BackBtn onClick={() => onNav('home')} /><Logo />
        </div>
        <div style={{ fontFamily: 'Orbitron', fontSize: 19, fontWeight: 700, color: TX, marginBottom: 20 }}>Create Match Room 🎙️</div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11 }}>
              <div><div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>TEAM 1</div>
                <input className="inp" placeholder="e.g. Mumbai" value={f.t1} onChange={e => h('t1', e.target.value)} /></div>
              <div><div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>TEAM 2</div>
                <input className="inp" placeholder="e.g. Delhi" value={f.t2} onChange={e => h('t2', e.target.value)} /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11 }}>
              <div><div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>OVERS</div>
                <select className="inp" value={f.overs} onChange={e => h('overs', e.target.value)}>
                  {['2', '5', '6', '8', '10', '12', '15', '20', '25', '50'].map(o => <option key={o}>{o}</option>)}
                </select></div>
              <div><div style={{ fontSize: 12, color: DM, marginBottom: 5, letterSpacing: 1 }}>FORMAT</div>
                <select className="inp" value={f.fmt} onChange={e => h('fmt', e.target.value)}>
                  {['T20', 'ODI', 'Gully', 'Box Cricket'].map(x => <option key={x}>{x}</option>)}
                </select></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', background: SRF, borderRadius: 10, border: `1px solid ${BRD}` }}>
              <div>
                <div style={{ fontWeight: 600, color: GLD, fontSize: 15 }}>🏏 Gully Mode</div>
                <div style={{ fontSize: 12, color: DM, marginTop: 1 }}>Tape ball, tip & run, no-LBW</div>
              </div>
              <div onClick={() => h('gully', !f.gully)} style={{ width: 44, height: 24, borderRadius: 12, cursor: 'pointer', background: f.gully ? N : BRD, position: 'relative', transition: 'background .2s', boxShadow: f.gully ? `0 0 10px ${N}55` : 'none' }}>
                <div style={{ position: 'absolute', top: 3, left: f.gully ? 22 : 3, width: 18, height: 18, borderRadius: '50%', background: '#fff', transition: 'left .2s' }} />
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${BRD}`, paddingTop: 14 }}>
              <div style={{ fontSize: 12, color: DM, marginBottom: 9, letterSpacing: 1 }}>TEAM 1 — OPENING BATSMEN</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input className="inp" placeholder="Striker" value={op1} onChange={e => setOp1(e.target.value)} />
                <input className="inp" placeholder="Non-striker" value={op2} onChange={e => setOp2(e.target.value)} />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: DM, marginBottom: 7, letterSpacing: 1 }}>OPENING BOWLER (TEAM 2)</div>
              <input className="inp" placeholder="Bowler name" value={bowler} onChange={e => setBowler(e.target.value)} />
            </div>
            {err && <div style={{ color: DNG, fontSize: 13, textAlign: 'center' }}>{err}</div>}
            <button className="btn btn-p" style={{ width: '100%', marginTop: 4 }} onClick={create}>🚀 Create Room & Start Match</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== JOIN ===== */
function JoinPage({ user, onNav, onJoin }) {
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const join = async () => {
    setErr(''); if (!code.trim()) return setErr('Enter room code');
    setLoading(true);
    const m = await loadRoom(code.toUpperCase().trim());
    setLoading(false);
    if (!m) return setErr('Room not found! Check the code.');
    if (m.status === 'ended') return setErr('This match has already ended.');
    onJoin(m, false);
  };
  return (
    <div className="pg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 20 }}>
      <div className="bg-fx" />
      <div className="cnt" style={{ width: '100%', maxWidth: 380 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 30 }}>
          <BackBtn onClick={() => onNav('home')} /><Logo />
        </div>
        <div style={{ fontFamily: 'Orbitron', fontSize: 21, fontWeight: 700, color: TX, marginBottom: 6 }}>Join Live Match 👁️</div>
        <div style={{ color: DM, fontSize: 14, marginBottom: 26 }}>Enter the room code from the umpire</div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: 12, color: DM, marginBottom: 7, letterSpacing: 1 }}>ROOM CODE</div>
          <input className="inp" placeholder="GS-XXXX" value={code} onChange={e => setCode(e.target.value.toUpperCase())}
            onKeyDown={e => e.key === 'Enter' && join()}
            style={{ fontSize: 22, fontFamily: 'Orbitron', letterSpacing: 5, textAlign: 'center', marginBottom: 14 }} />
          {err && <div style={{ color: DNG, fontSize: 13, textAlign: 'center', marginBottom: 11 }}>{err}</div>}
          <button className="btn btn-p" style={{ width: '100%' }} onClick={join} disabled={loading}>
            {loading ? '⏳ Connecting...' : '📺 Watch Live'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== SHARED SCORECARD COMPONENTS ===== */
function BallDot({ v }) {
  const cfg = {
    'W': { bg: `${DNG}33`, c: DNG, bd: DNG },
    '6': { bg: `${N}33`, c: N, bd: N },
    '4': { bg: `${N}22`, c: N, bd: `${N}88` },
    'Wd': { bg: `${GLD}22`, c: GLD, bd: GLD },
    'Nb': { bg: `${GLD}22`, c: GLD, bd: GLD },
    'B': { bg: `${GLD}18`, c: GLD, bd: GLD },
    'LB': { bg: `${GLD}18`, c: GLD, bd: GLD },
    '·': { bg: CRD, c: DM, bd: BRD },
  };
  const s = cfg[v] || { bg: CRD, c: CY, bd: `${CY}55` };
  return <div style={{ width: 28, height: 28, borderRadius: '50%', background: s.bg, border: `1px solid ${s.bd}`, color: s.c, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: v.length > 1 ? 9 : 12, fontFamily: 'Orbitron', fontWeight: 700 }}>{v}</div>;
}

function ScoreHeader({ match }) {
  const inn = match.innings === 1 ? match.inn1 : match.inn2;
  const is2 = match.innings === 2;
  const target = is2 ? match.inn1.score + 1 : null;
  const need = target ? Math.max(0, target - inn.score) : null;
  const { totalBalls } = match.config;
  return (
    <div style={{ padding: '14px 18px', borderBottom: `1px solid ${BRD}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: DM, letterSpacing: 1 }}>BATTING</div>
          <div style={{ fontFamily: 'Orbitron', fontSize: 14, fontWeight: 700, color: N }}>{inn.batting}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'Orbitron', fontSize: 36, fontWeight: 900, color: TX, lineHeight: 1 }}>
            {inn.score}<span style={{ color: DM, fontSize: 22 }}>/{inn.wickets}</span>
          </div>
          <div style={{ color: DM, fontSize: 13 }}>{fmtOv(inn.balls)} Ov</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: DM, letterSpacing: 1 }}>BOWLING</div>
          <div style={{ fontFamily: 'Orbitron', fontSize: 14, fontWeight: 700, color: CY }}>{inn.bowling}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        {[
          { label: 'CRR', val: calcRR(inn.score, inn.balls), color: TX },
          ...(is2 ? [
            { label: 'NEED', val: need, color: DNG },
            { label: 'RRR', val: calcRRR(need, inn.balls, totalBalls), color: GLD },
            { label: 'BALLS', val: Math.max(0, totalBalls - inn.balls), color: CY }
          ] : [])
        ].map(x => (
          <div key={x.label} style={{ textAlign: 'center', padding: '3px 14px', background: CRD, borderRadius: 8, border: `1px solid ${BRD}` }}>
            <div style={{ fontSize: 9, color: DM, letterSpacing: 1 }}>{x.label}</div>
            <div style={{ fontFamily: 'Orbitron', fontSize: 16, fontWeight: 700, color: x.color }}>{x.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WinBar({ match }) {
  const inn = match.innings === 1 ? match.inn1 : match.inn2;
  const prob = Math.round(inn.winProb || 50);
  const bat = match.innings === 1 ? match.config.team1 : match.config.team2;
  const bowl = match.innings === 1 ? match.config.team2 : match.config.team1;
  return (
    <div style={{ padding: '10px 18px', borderBottom: `1px solid ${BRD}` }}>
      <div style={{ fontSize: 10, color: DM, letterSpacing: 1, marginBottom: 7, textAlign: 'center' }}>WIN PROBABILITY</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontSize: 11, color: N, fontWeight: 700, minWidth: 55, fontSize: 12 }}>{bat} {prob}%</div>
        <div style={{ flex: 1, height: 7, borderRadius: 4, background: BRD, overflow: 'hidden' }}>
          <div style={{ height: '100%', display: 'flex' }}>
            <div style={{ width: `${prob}%`, background: `linear-gradient(90deg,${N},${N}99)`, transition: 'width .8s ease', borderRadius: '4px 0 0 4px' }} />
            <div style={{ flex: 1, background: `linear-gradient(90deg,${DNG}99,${DNG})`, borderRadius: '0 4px 4px 0' }} />
          </div>
        </div>
        <div style={{ fontSize: 12, color: DNG, fontWeight: 700, minWidth: 55, textAlign: 'right' }}>{100 - prob}% {bowl}</div>
      </div>
    </div>
  );
}

function BatsmenTable({ inn }) {
  return (
    <div style={{ padding: '12px 18px', borderBottom: `1px solid ${BRD}` }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>{['BATSMAN', 'R', 'B', '4s', '6s', 'SR'].map(h => <td key={h} style={{ color: DM, fontSize: 10, letterSpacing: 1, paddingBottom: 6, textAlign: h === 'BATSMAN' ? 'left' : 'right' }}>{h}</td>)}</tr>
        </thead>
        <tbody>
          {[inn.striker, inn.nonStriker].map((b, i) => (
            <tr key={i} style={{ borderTop: `1px solid ${BRD}44` }}>
              <td style={{ padding: '6px 0', color: i === 0 ? N : TX, fontWeight: i === 0 ? 700 : 400 }}>{b.name}{i === 0 ? ' *' : ''}</td>
              <td style={{ textAlign: 'right', fontFamily: 'Orbitron', fontSize: 16, fontWeight: 700, color: i === 0 ? N : TX }}>{b.runs}</td>
              <td style={{ textAlign: 'right', color: DM }}>{b.balls}</td>
              <td style={{ textAlign: 'right', color: DM }}>{b.fours}</td>
              <td style={{ textAlign: 'right', color: DM }}>{b.sixes}</td>
              <td style={{ textAlign: 'right', color: DM, fontSize: 12 }}>{b.balls === 0 ? '-' : ((b.runs / b.balls) * 100).toFixed(0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 7, fontSize: 12, color: DM, textAlign: 'center' }}>
        Partnership: <span style={{ color: CY, fontWeight: 600 }}>{inn.partnership.runs} runs ({inn.partnership.balls} balls)</span>
        {inn.partnerships.length > 0 && <span style={{ color: DM, marginLeft: 10 }}>| Prev: {inn.partnerships[inn.partnerships.length - 1]?.runs || 0} runs</span>}
      </div>
    </div>
  );
}

function BowlerRow({ inn }) {
  const b = inn.bowler;
  return (
    <div style={{ padding: '9px 18px', borderBottom: `1px solid ${BRD}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <span style={{ color: CY, fontWeight: 600, fontSize: 14 }}>⚡ {b.name}</span>
        <span style={{ color: DM, marginLeft: 7, fontSize: 12 }}>bowling</span>
      </div>
      <div style={{ display: 'flex', gap: 14, fontSize: 13, color: DM }}>
        <span>{fmtOv(b.balls)} ov</span>
        <span style={{ color: TX }}>{b.runs} runs</span>
        <span style={{ color: DNG, fontWeight: 600 }}>{b.wickets}W</span>
      </div>
    </div>
  );
}

function OverHistory({ inn }) {
  const cur = inn.overHistory[inn.overHistory.length - 1] || [];
  const prev = inn.overHistory.length > 1 ? inn.overHistory[inn.overHistory.length - 2] : null;
  return (
    <div style={{ padding: '11px 18px', borderBottom: `1px solid ${BRD}` }}>
      <div style={{ fontSize: 10, color: DM, letterSpacing: 1, marginBottom: 7 }}>OVER {inn.overHistory.length}</div>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
        {cur.map((b, i) => <BallDot key={i} v={b} />)}
        {cur.length === 0 && <span style={{ color: DM, fontSize: 12 }}>No balls yet</span>}
      </div>
      {prev && <div style={{ marginTop: 8 }}>
        <div style={{ fontSize: 9, color: DM, letterSpacing: 1, marginBottom: 5 }}>PREV OVER</div>
        <div style={{ display: 'flex', gap: 5 }}>{prev.map((b, i) => <BallDot key={i} v={b} />)}</div>
      </div>}
    </div>
  );
}

function CommentaryBox({ inn }) {
  const lines = [...inn.commentary].slice(0, 6);
  return (
    <div style={{ padding: '11px 18px', borderBottom: `1px solid ${BRD}` }}>
      <div style={{ fontSize: 10, color: DM, letterSpacing: 1, marginBottom: 9 }}>🎙️ COMMENTARY</div>
      {lines.map((c, i) => (
        <div key={i} style={{ fontSize: 13, color: i === 0 ? TX : DM, padding: '4px 0', borderBottom: i < lines.length - 1 ? `1px solid ${BRD}33` : 'none', opacity: Math.max(0.3, 1 - i * 0.15), lineHeight: 1.5 }}>{c}</div>
      ))}
    </div>
  );
}

/* ===== MODALS ===== */
function WicketModal({ onConfirm, onCancel }) {
  const [type, setType] = useState('Bowled');
  const [nb, setNb] = useState('');
  return (
    <div className="modal-bg">
      <div className="modal">
        <div style={{ fontFamily: 'Orbitron', fontSize: 20, color: DNG, marginBottom: 14, textAlign: 'center' }}>🏏 WICKET!</div>
        <div style={{ fontSize: 12, color: DM, marginBottom: 6, letterSpacing: 1 }}>DISMISSAL TYPE</div>
        <select className="inp" value={type} onChange={e => setType(e.target.value)} style={{ marginBottom: 14 }}>
          {['Bowled', 'Caught', 'LBW', 'Run Out', 'Stumped', 'Hit Wicket', 'Retired', 'Other'].map(t => <option key={t}>{t}</option>)}
        </select>
        <div style={{ fontSize: 12, color: DM, marginBottom: 6, letterSpacing: 1 }}>NEXT BATSMAN</div>
        <input className="inp" placeholder="New batsman name" value={nb} onChange={e => setNb(e.target.value)} style={{ marginBottom: 18 }} autoFocus />
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-s" style={{ flex: 1 }} onClick={onCancel}>Cancel</button>
          <button className="btn btn-d" style={{ flex: 1 }} onClick={() => onConfirm(type, nb.trim() || `Player`)}>OUT!</button>
        </div>
      </div>
    </div>
  );
}

function NewBowlerModal({ ovNum, onConfirm }) {
  const [name, setName] = useState('');
  return (
    <div className="modal-bg">
      <div className="modal" style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'Orbitron', fontSize: 18, color: CY, marginBottom: 6 }}>Over {ovNum - 1} Complete!</div>
        <div style={{ color: DM, fontSize: 13, marginBottom: 18 }}>Enter bowler for Over {ovNum}</div>
        <input className="inp" placeholder="Bowler name" value={name} onChange={e => setName(e.target.value)} style={{ marginBottom: 16, textAlign: 'center', fontSize: 16 }} autoFocus onKeyDown={e => e.key === 'Enter' && name.trim() && onConfirm(name.trim())} />
        <button className="btn btn-p" style={{ width: '100%' }} onClick={() => name.trim() && onConfirm(name.trim())}>⚡ Start Over {ovNum}</button>
      </div>
    </div>
  );
}

function InningsBreakModal({ match, onStart }) {
  return (
    <div className="modal-bg">
      <div className="modal" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 10, animation: 'float 2s infinite' }}>☕</div>
        <div style={{ fontFamily: 'Orbitron', fontSize: 19, color: N, marginBottom: 6 }}>Innings Break!</div>
        <div style={{ color: DM, marginBottom: 10 }}>{match.config.team1} scored</div>
        <div style={{ fontFamily: 'Orbitron', fontSize: 38, fontWeight: 900, color: TX, marginBottom: 4 }}>{match.inn1.score}/{match.inn1.wickets}</div>
        <div style={{ color: DM, marginBottom: 8 }}>in {fmtOv(match.inn1.balls)} overs</div>
        <div style={{ color: N, fontWeight: 700, fontSize: 18, marginBottom: 22 }}>🎯 Target: {match.inn1.score + 1}</div>
        <button className="btn btn-p" style={{ width: '100%' }} onClick={onStart}>🏏 Start 2nd Innings</button>
      </div>
    </div>
  );
}

function Inn2SetupModal({ match, onConfirm }) {
  const [o1, setO1] = useState(''); const [o2, setO2] = useState(''); const [bwl, setBwl] = useState('');
  const target = match.inn1.score + 1;
  return (
    <div className="modal-bg">
      <div className="modal">
        <div style={{ fontFamily: 'Orbitron', fontSize: 16, color: N, marginBottom: 5 }}>2nd Innings Setup</div>
        <div style={{ color: DM, fontSize: 13, marginBottom: 16 }}>{match.config.team2} needs <span style={{ color: N, fontWeight: 700 }}>{target}</span> to win</div>
        <div style={{ fontSize: 12, color: DM, marginBottom: 6, letterSpacing: 1 }}>OPENING BATSMEN ({match.config.team2})</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 13 }}>
          <input className="inp" placeholder="Striker" value={o1} onChange={e => setO1(e.target.value)} />
          <input className="inp" placeholder="Non-striker" value={o2} onChange={e => setO2(e.target.value)} />
        </div>
        <div style={{ fontSize: 12, color: DM, marginBottom: 6, letterSpacing: 1 }}>OPENING BOWLER ({match.config.team1})</div>
        <input className="inp" placeholder="Bowler name" value={bwl} onChange={e => setBwl(e.target.value)} style={{ marginBottom: 18 }} />
        <button className="btn btn-p" style={{ width: '100%' }} onClick={() => o1 && o2 && bwl && onConfirm(o1.trim(), o2.trim(), bwl.trim())}>🏏 Begin Chase</button>
      </div>
    </div>
  );
}

function MatchEndModal({ result, onHome }) {
  return (
    <div className="modal-bg">
      <div className="modal" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 10, animation: 'float 2s infinite' }}>🏆</div>
        <div style={{ fontFamily: 'Orbitron', fontSize: 19, color: GLD, marginBottom: 10, textShadow: `0 0 18px ${GLD}55` }}>Match Over!</div>
        <div style={{ color: TX, fontSize: 16, fontWeight: 600, marginBottom: 22, lineHeight: 1.5 }}>{result}</div>
        <button className="btn btn-p" style={{ width: '100%' }} onClick={onHome}>🏠 Back to Home</button>
      </div>
    </div>
  );
}

/* ===== UMPIRE PAGE ===== */
function UmpirePage({ initMatch, user, onNav }) {
  const [match, setMatch] = useState(initMatch);
  const [modal, setModal] = useState(null);
  const [modalData, setModalData] = useState({});
  const [aiLoading, setAiLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const matchRef = useRef(match);
  matchRef.current = match;

  const inn = () => matchRef.current.innings === 1 ? matchRef.current.inn1 : matchRef.current.inn2;
  const innKey = () => matchRef.current.innings === 1 ? 'inn1' : 'inn2';

  useEffect(() => { saveRoom(match.roomCode, match); }, [match]);

  const updInn = fn => setMatch(m => {
    const k = m.innings === 1 ? 'inn1' : 'inn2';
    return { ...m, [k]: fn(m[k]) };
  });

  const getAI = async (type, runs, bat, bowl) => {
    setAiLoading(true);
    const curr = inn();
    const prompt = type === 'W'
      ? `Very short cricket commentary (1 sentence, dramatic): WICKET! ${bowl} dismisses ${bat}. Score: ${curr.score}/${curr.wickets + 1}. No quotes.`
      : type !== 'run'
        ? `Very short cricket commentary (1 sentence): ${type} by ${bowl} to ${bat}. Score: ${curr.score}. No quotes.`
        : `Very short cricket commentary (1 sentence): ${bat} plays ${bowl}, ${runs === 0 ? 'dot ball' : runs + ' run' + (runs > 1 ? 's' : '')}${runs === 4 ? ' - FOUR!' : runs === 6 ? ' - SIX!' : ''}. No quotes.`;
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 80, messages: [{ role: 'user', content: prompt }] })
      });
      const d = await r.json();
      return d.content?.[0]?.text?.trim() || '';
    } catch { return ''; } finally { setAiLoading(false); }
  };

  const addBall = async (type, runs = 0) => {
    const curr = inn();
    const config = matchRef.current.config;
    const isLegal = type === 'run' || type === 'W' || type === 'B' || type === 'LB';

    if (type === 'W') {
      const cmt = await getAI('W', 0, curr.striker.name, curr.bowler.name);
      setModal('wicket'); setModalData({ cmt }); return;
    }

    const cmt = await getAI(type, runs, curr.striker.name, curr.bowler.name);
    const disp = type === 'Wd' ? 'Wd' : type === 'Nb' ? 'Nb' : type === 'B' ? 'B' : type === 'LB' ? 'LB' : runs === 0 ? '·' : String(runs);
    const addedRuns = type === 'run' ? runs : type === 'B' || type === 'LB' ? (runs + 1) : 1;
    const batRuns = type === 'run' ? runs : 0;

    updInn(prev => {
      const newBalls = isLegal ? prev.balls + 1 : prev.balls;
      const newScore = prev.score + addedRuns;
      const lastOver = [...(prev.overHistory[prev.overHistory.length - 1] || []), disp];
      const legalBallsThisOver = lastOver.filter(b => b !== 'Wd' && b !== 'Nb').length;
      const newOH = [...prev.overHistory.slice(0, -1), lastOver];
      const newStriker = { ...prev.striker, runs: prev.striker.runs + batRuns, balls: (isLegal && type !== 'Nb') ? prev.striker.balls + 1 : prev.striker.balls, fours: (type === 'run' && runs === 4) ? prev.striker.fours + 1 : prev.striker.fours, sixes: (type === 'run' && runs === 6) ? prev.striker.sixes + 1 : prev.striker.sixes };
      const bowlerBalls = isLegal ? prev.bowler.balls + 1 : prev.bowler.balls;
      const newBowler = { ...prev.bowler, balls: bowlerBalls, runs: prev.bowler.runs + addedRuns };
      const newPart = { runs: prev.partnership.runs + batRuns, balls: isLegal ? prev.partnership.balls + 1 : prev.partnership.balls };
      const target = matchRef.current.innings === 2 ? matchRef.current.inn1.score + 1 : null;
      const newWP = matchRef.current.innings === 2 ? calcWP(newScore, newBalls, prev.wickets, target, config.totalBalls) : 50;
      const newCmt = cmt ? [cmt, ...prev.commentary] : prev.commentary;

      let updated = { ...prev, score: newScore, balls: newBalls, extras: type !== 'run' ? prev.extras + 1 : prev.extras, striker: newStriker, bowler: newBowler, overHistory: newOH, partnership: newPart, winProb: newWP, commentary: newCmt };

      if (legalBallsThisOver >= 6 && isLegal) {
        setTimeout(() => setModal('newBowler'), 50);
        updated = { ...updated, overHistory: [...newOH, []], striker: prev.nonStriker, nonStriker: newStriker };
      } else if (type === 'run' && runs % 2 !== 0) {
        updated = { ...updated, striker: updated.nonStriker, nonStriker: updated.striker };
      }
      return updated;
    });

    setTimeout(() => {
      const m = matchRef.current;
      const ci = m.innings === 1 ? m.inn1 : m.inn2;
      const t = m.innings === 2 ? m.inn1.score + 1 : null;
      if (m.innings === 2 && ci.score >= t) {
        const res = `${ci.batting} wins by ${10 - ci.wickets} wicket${10 - ci.wickets !== 1 ? 's' : ''}! 🏆`;
        setMatch(prev => ({ ...prev, status: 'ended', result: res }));
        setModal('matchEnd'); setModalData({ result: res }); return;
      }
      if (ci.wickets >= 10 || ci.balls >= config.totalBalls) {
        if (m.innings === 1) { setModal('inningsBreak'); }
        else {
          const res = ci.score < t ? `${m.config.team1} wins by ${t - 1 - ci.score} run${t - 1 - ci.score !== 1 ? 's' : ''}! 🏆` : 'Match Tied! 🤝';
          setMatch(prev => ({ ...prev, status: 'ended', result: res }));
          setModal('matchEnd'); setModalData({ result: res });
        }
      }
    }, 200);
  };

  const handleWicket = async (type, newBat) => {
    const cmt = modalData.cmt || `WICKET! ${inn().striker.name} is out — ${type}!`;
    setModal(null);
    const config = matchRef.current.config;
    updInn(prev => {
      const disp = 'W';
      const newBalls = prev.balls + 1;
      const lastOver = [...(prev.overHistory[prev.overHistory.length - 1] || []), disp];
      const legalBallsThisOver = lastOver.filter(b => b !== 'Wd' && b !== 'Nb').length;
      const newOH = [...prev.overHistory.slice(0, -1), lastOver];
      const newBowler = { ...prev.bowler, balls: prev.bowler.balls + 1, wickets: prev.bowler.wickets + 1 };
      const dismissed = [...prev.dismissed, { ...prev.striker, dismissal: type }];
      const freshBat = { name: newBat, runs: 0, balls: 0, fours: 0, sixes: 0 };
      const savedPart = { ...prev.partnership };
      const newCmt = [cmt, ...prev.commentary];
      let updated = { ...prev, wickets: prev.wickets + 1, balls: newBalls, bowler: newBowler, dismissed, overHistory: newOH, partnership: { runs: 0, balls: 0 }, partnerships: [...prev.partnerships, savedPart], commentary: newCmt, striker: freshBat };
      if (legalBallsThisOver >= 6) {
        setTimeout(() => setModal('newBowler'), 50);
        updated = { ...updated, overHistory: [...newOH, []], striker: prev.nonStriker, nonStriker: freshBat };
      }
      return updated;
    });
  };

  const handleNewBowler = name => {
    setModal(null);
    updInn(prev => ({ ...prev, bowler: { name, balls: 0, runs: 0, wickets: 0 } }));
  };

  const startInn2 = () => {
    setModal('inn2setup');
    setMatch(m => ({
      ...m, innings: 2,
      inn2: {
        batting: m.config.team2, bowling: m.config.team1, score: 0, wickets: 0, balls: 0, extras: 0,
        striker: { name: '', runs: 0, balls: 0, fours: 0, sixes: 0 }, nonStriker: { name: '', runs: 0, balls: 0, fours: 0, sixes: 0 },
        bowler: { name: '', balls: 0, runs: 0, wickets: 0 }, dismissed: [], partnership: { runs: 0, balls: 0 }, partnerships: [],
        overHistory: [[]], commentary: [`2nd Innings! ${m.config.team2} need ${m.inn1.score + 1} runs to win 🎯`], winProb: 50
      }
    }));
  };

  const handleInn2Setup = (o1, o2, bwl) => {
    setModal(null);
    setMatch(m => ({ ...m, inn2: { ...m.inn2, striker: { name: o1, runs: 0, balls: 0, fours: 0, sixes: 0 }, nonStriker: { name: o2, runs: 0, balls: 0, fours: 0, sixes: 0 }, bowler: { name: bwl, balls: 0, runs: 0, wickets: 0 }, commentary: [`${m.config.team2} begin the chase! Need ${m.inn1.score + 1}. ${o1} & ${o2} open. ${bwl} to bowl.`] } }));
  };

  const currInn = match.innings === 1 ? match.inn1 : match.inn2;
  if (!currInn) return null;

  return (
    <div className="pg" style={{ maxWidth: 500, margin: '0 auto', paddingBottom: 120 }}>
      <div className="bg-fx" />
      <div className="cnt">
        <div style={{ padding: '11px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${BRD}`, background: SRF, position: 'sticky', top: 0, zIndex: 10 }}>
          <div className="livebadge"><div className="ldot" />UMPIRE LIVE</div>
          <button onClick={() => { navigator.clipboard.writeText(match.roomCode).catch(() => { }); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
            style={{ background: `${N}22`, border: `1px solid ${N}55`, color: N, borderRadius: 8, padding: '4px 12px', cursor: 'pointer', fontFamily: 'Orbitron', fontSize: 13, fontWeight: 700, letterSpacing: 2 }}>
            {copied ? '✓ Copied!' : match.roomCode}
          </button>
          <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', color: DM, cursor: 'pointer', fontSize: 13, fontFamily: 'Rajdhani', fontWeight: 600 }}>Home</button>
        </div>
        <ScoreHeader match={match} />
        <WinBar match={match} />
        <BatsmenTable inn={currInn} />
        <BowlerRow inn={currInn} />
        <OverHistory inn={currInn} />
        <CommentaryBox inn={currInn} />

        <div style={{ padding: '14px 16px', background: `linear-gradient(0deg,${SRF},${CRD})`, position: 'sticky', bottom: 0, borderTop: `1px solid ${BRD}` }}>
          <div style={{ fontSize: 10, color: DM, letterSpacing: 1, marginBottom: 10, textAlign: 'center' }}>
            UMPIRE — TAP TO SCORE {aiLoading && <span style={{ color: N }}>• ⏳ Commentary...</span>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            {[0, 1, 2, 3, 4, 6].map(r => (
              <button key={r} className={`bb ${r === 0 ? 'bb0' : r === 4 ? 'bb4' : r === 6 ? 'bb6' : 'bbn'}`}
                onClick={() => addBall('run', r)} style={{ fontSize: r === 0 ? 12 : r >= 4 ? 18 : 15 }}>{r === 0 ? '·' : r}</button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
            <button className="bb bbW" onClick={() => addBall('W')}>W</button>
            <button className="bb bbE" onClick={() => addBall('Wd')} style={{ fontSize: 11 }}>Wd</button>
            <button className="bb bbE" onClick={() => addBall('Nb')} style={{ fontSize: 11 }}>Nb</button>
            <button className="bb bbE" onClick={() => addBall('B', 1)} style={{ fontSize: 13 }}>B</button>
            <button className="bb bbE" onClick={() => addBall('LB', 1)} style={{ fontSize: 11 }}>LB</button>
          </div>
        </div>
      </div>
      {modal === 'wicket' && <WicketModal onConfirm={handleWicket} onCancel={() => setModal(null)} />}
      {modal === 'newBowler' && <NewBowlerModal ovNum={currInn.overHistory.length} onConfirm={handleNewBowler} />}
      {modal === 'inningsBreak' && <InningsBreakModal match={match} onStart={startInn2} />}
      {modal === 'inn2setup' && <Inn2SetupModal match={match} onConfirm={handleInn2Setup} />}
      {modal === 'matchEnd' && <MatchEndModal result={match.result || modalData.result} onHome={() => onNav('home')} />}
    </div>
  );
}

/* ===== SPECTATOR PAGE ===== */
function SpectatorPage({ initMatch, onNav }) {
  const [match, setMatch] = useState(initMatch);
  const [lastTs, setLastTs] = useState(initMatch?.ts || 0);
  useEffect(() => {
    const id = setInterval(async () => {
      const fresh = await loadRoom(match.roomCode);
      if (fresh && fresh.ts > lastTs) { setMatch(fresh); setLastTs(fresh.ts); }
    }, 2000);
    return () => clearInterval(id);
  }, [match.roomCode, lastTs]);
  const inn = match.innings === 1 ? match.inn1 : match.inn2;
  if (!inn) return <div style={{ textAlign: 'center', padding: 60, color: DM }}>⏳ Waiting for match to start...</div>;
  return (
    <div className="pg" style={{ maxWidth: 500, margin: '0 auto', paddingBottom: 40 }}>
      <div className="bg-fx" />
      <div className="cnt">
        <div style={{ padding: '11px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${BRD}`, background: SRF, position: 'sticky', top: 0, zIndex: 10 }}>
          <div className="livebadge"><div className="ldot" />WATCHING LIVE</div>
          <div style={{ fontFamily: 'Orbitron', fontSize: 13, color: DM }}>{match.roomCode}</div>
          <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', color: DM, cursor: 'pointer', fontSize: 13, fontFamily: 'Rajdhani', fontWeight: 600 }}>Leave</button>
        </div>
        <ScoreHeader match={match} />
        <WinBar match={match} />
        <BatsmenTable inn={inn} />
        <BowlerRow inn={inn} />
        <OverHistory inn={inn} />
        <CommentaryBox inn={inn} />
        {match.status === 'ended' && (
          <div style={{ padding: 24, textAlign: 'center', borderTop: `1px solid ${BRD}` }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>🏆</div>
            <div style={{ fontFamily: 'Orbitron', fontSize: 17, color: GLD }}>{match.result}</div>
          </div>
        )}
        <div style={{ padding: '10px 0', textAlign: 'center', color: DM, fontSize: 11, letterSpacing: 1 }}>
          AUTO-REFRESHING EVERY 2 SECONDS 🔄
        </div>
      </div>
    </div>
  );
}

/* ===== ROOT ===== */
export default function GullyScore() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(() => ls.g('gs_user'));
  const [match, setMatch] = useState(null);
  const [isUmpire, setIsUmpire] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => { if (user && page === 'login') setPage('home'); }, [user]);
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(''), 2500); };
  const logout = () => { localStorage.removeItem('gs_user'); setUser(null); setMatch(null); setPage('login'); };
  const onStart = (m, ump) => { setMatch(m); setIsUmpire(ump); setPage('score'); showToast(ump ? `Room ${m.roomCode} created!` : `Joined ${m.roomCode}`); };

  return (
    <div style={{ background: BG, minHeight: '100vh', fontFamily: "'Rajdhani',sans-serif", color: TX }}>
      <style>{GS}</style>
      {toast && <Toast msg={toast} />}
      {page === 'login' && <LoginPage onLogin={u => { setUser(u); setPage('home'); }} />}
      {page === 'home' && user && <HomePage user={user} onNav={setPage} onLogout={logout} />}
      {page === 'create' && user && <CreatePage user={user} onNav={setPage} onStart={onStart} />}
      {page === 'join' && user && <JoinPage user={user} onNav={setPage} onJoin={onStart} />}
      {page === 'score' && match && isUmpire && <UmpirePage initMatch={match} user={user} onNav={setPage} />}
      {page === 'score' && match && !isUmpire && <SpectatorPage initMatch={match} onNav={setPage} />}
    </div>
  );
}
