import { useState } from 'react';
import {
  IconUser, IconPlay, IconHome,
  IconArrowRight, IconTimer, IconRefresh, IconWifi, IconWifiOff, IconPalette,
  IconStar, IconZap, IconUsers
} from './Icons';

const AVATARS = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=Felix&backgroundColor=880e4f',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Luna&backgroundColor=4a148c',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Milo&backgroundColor=b71c1c',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Nova&backgroundColor=1a237e',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Pixel&backgroundColor=004d40',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Blaze&backgroundColor=e65100',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Storm&backgroundColor=37474f',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Neon&backgroundColor=6a1b9a',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Comet&backgroundColor=0277bd',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Vega&backgroundColor=558b2f',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Cyber&backgroundColor=4e342e',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Echo&backgroundColor=283593',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Frost&backgroundColor=00838f',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Ghost&backgroundColor=424242',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Titan&backgroundColor=6a1b9a',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Quasar&backgroundColor=c62828',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Aurora&backgroundColor=ad1457',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Nebula&backgroundColor=311b92',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Phoenix&backgroundColor=bf360c',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Orion&backgroundColor=1b5e20',
];

interface Props {
  onCreate: (name: string, avatar: string, roundTime: number, totalRounds: number) => void;
  onJoin: (code: string, name: string, avatar: string) => void;
  connected: boolean;
}

const HOW_TO = [
  {
    img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=200&h=140&fit=crop&auto=format',
    title: 'Пиши фразу',
    desc: 'Придумай любую фразу — чем безумнее, тем веселее!',
    num: '01',
    grad: 'from-pink-900/80 to-fuchsia-900/60',
    border: 'border-pink-500/30',
    glow: 'rgba(236,64,122,0.3)',
  },
  {
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=200&h=140&fit=crop&auto=format',
    title: 'Рисуй',
    desc: 'Нарисуй то что написал предыдущий игрок за отведённое время',
    num: '02',
    grad: 'from-purple-900/80 to-violet-900/60',
    border: 'border-purple-500/30',
    glow: 'rgba(123,31,162,0.3)',
  },
  {
    img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=200&h=140&fit=crop&auto=format',
    title: 'Смейся!',
    desc: 'Раскрой цепочки и смотри как всё превращается в хаос',
    num: '03',
    grad: 'from-red-900/80 to-rose-900/60',
    border: 'border-red-500/30',
    glow: 'rgba(211,47,47,0.3)',
  },
];

const FEATURES = [
  { icon: <IconZap size={18} />, text: 'До 10 игроков' },
  { icon: <IconTimer size={18} />, text: 'Настраиваемое время' },
  { icon: <IconRefresh size={18} />, text: 'До 10 раундов' },
  { icon: <IconStar size={18} />, text: 'Просмотр цепочек' },
];

export default function HomeScreen({ onCreate, onJoin, connected }: Props) {
  const [tab, setTab] = useState<'create' | 'join'>('create');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [code, setCode] = useState('');
  const [roundTime, setRoundTime] = useState(60);
  const [totalRounds, setTotalRounds] = useState(4);
  const [showAvatars, setShowAvatars] = useState(false);

  const handleCreate = () => { if (!name.trim()) return; onCreate(name.trim(), avatar, roundTime, totalRounds); };
  const handleJoin   = () => { if (!name.trim() || !code.trim()) return; onJoin(code.trim().toUpperCase(), name.trim(), avatar); };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-start">

      {/* ── МНОГОСЛОЙНЫЙ ФОН ── */}
      <div className="fixed inset-0 z-0">
        {/* Base maroon */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(160deg, #2d0020 0%, #4a0030 20%, #3d0045 40%, #1a0030 60%, #3a0015 80%, #2d0020 100%)'
        }} />
        {/* Blue gradient overlay */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `url('https://t4.ftcdn.net/jpg/02/98/74/51/360_F_298745154_1PB10DTNfxNVorskCS6Q3tkm0QBauEkl.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'overlay',
        }} />
        {/* Burgundy gradient */}
        <div className="absolute inset-0 opacity-60" style={{
          backgroundImage: `url('https://img.freepik.com/free-vector/elegant-gradient-background_1340-3948.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'multiply',
        }} />
        {/* Red-purple gradient corners */}
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url('https://fons.grizly.club/uploads/posts/2025-06/04/17490261309837.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'soft-light',
        }} />
        {/* Stripe texture */}
        <div className="absolute inset-0 stripe-bg" />
        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid" />
        {/* Ambient blobs */}
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full blur-[140px] animate-blob" style={{ background: 'radial-gradient(circle, rgba(194,24,91,0.25) 0%, transparent 70%)' }} />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[120px] animate-blob animation-delay-2000" style={{ background: 'radial-gradient(circle, rgba(123,31,162,0.25) 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] rounded-full blur-[100px] animate-blob animation-delay-4000" style={{ background: 'radial-gradient(circle, rgba(74,0,80,0.2) 0%, transparent 70%)' }} />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-64" style={{ background: 'linear-gradient(to top, rgba(20,0,15,0.9), transparent)' }} />
      </div>

      {/* ── КОНТЕНТ ── */}
      <div className="relative z-10 w-full flex flex-col items-center px-4 py-12">

        {/* ── LOGO ── */}
        <div className="mb-10 text-center animate-slide-up">
          {/* Logo icon */}
          <div className="flex justify-center mb-5">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl blur-2xl animate-glow-pulse" style={{ background: 'linear-gradient(135deg, rgba(194,24,91,0.8), rgba(123,31,162,0.6))' }} />
              <div className="relative w-20 h-20 rounded-3xl flex items-center justify-center neon-pink"
                style={{ background: 'linear-gradient(135deg, #c2185b, #880e4f, #7b1fa2)' }}>
                <IconPalette size={38} className="text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-3">
            <span className="grad-text">Gartic</span>
            <span className="text-white"> Phone</span>
          </h1>
          <p className="text-white/50 text-lg font-medium tracking-widest uppercase mb-4">
            Рисуй · Угадывай · Смейся вместе
          </p>

          {/* Features row */}
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white/60"
                style={{ background: 'rgba(194,24,91,0.12)', border: '1px solid rgba(194,24,91,0.25)' }}>
                <span className="text-pink-400">{f.icon}</span>
                {f.text}
              </div>
            ))}
          </div>

          {/* Connection badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
            connected
              ? 'online-badge text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse'
          }`}>
            {connected
              ? <><IconWifi size={13} /> Сервер онлайн — подключайся!</>
              : <><IconWifiOff size={13} /> Нет соединения с сервером</>
            }
          </div>
        </div>

        {/* ── MAIN CARD ── */}
        <div className="relative w-full max-w-[460px] animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Glow */}
          <div className="absolute -inset-2 rounded-[32px] blur-3xl opacity-40"
            style={{ background: 'linear-gradient(135deg, rgba(194,24,91,0.6), rgba(123,31,162,0.4))' }} />

          <div className="relative glass-dark rounded-[28px] shadow-2xl overflow-hidden">
            {/* Top gradient line */}
            <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, #c2185b, #7b1fa2, #1976d2, #c2185b)', backgroundSize: '200% 100%', animation: 'shimmer 3s linear infinite' }} />

            {/* Background texture inside card */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `url('https://abrakadabra.fun/uploads/posts/2021-12/1639276166_3-abrakadabra-fun-p-poloski-png-5.png')`,
                backgroundSize: '200px auto',
              }} />

            <div className="relative p-6">
              {/* Avatar + Name */}
              <div className="mb-5">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2.5" style={{ color: 'rgba(255,180,200,0.5)' }}>
                  <IconUser size={13} /> Профиль игрока
                </label>
                <div className="flex gap-3 items-center">
                  <button
                    onClick={() => setShowAvatars(v => !v)}
                    className="relative w-14 h-14 rounded-2xl transition-all hover:scale-105 active:scale-95 flex-shrink-0 overflow-hidden"
                    style={{
                      border: '2px solid rgba(194,24,91,0.4)',
                      boxShadow: showAvatars ? '0 0 20px rgba(194,24,91,0.5)' : 'none'
                    }}
                    title="Сменить аватар"
                  >
                    <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(194,24,91,0.6)' }}>
                      <IconUsers size={18} className="text-white" />
                    </div>
                  </button>
                  <input
                    className="flex-1 rounded-2xl px-4 py-3 text-white text-base font-semibold outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(194,24,91,0.25)',
                    }}
                    placeholder="Введи своё имя..."
                    value={name}
                    maxLength={20}
                    onChange={e => setName(e.target.value)}
                    onFocus={e => e.target.style.borderColor = 'rgba(194,24,91,0.6)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(194,24,91,0.25)'}
                    onKeyDown={e => e.key === 'Enter' && (tab === 'create' ? handleCreate() : handleJoin())}
                  />
                </div>

                {showAvatars && (
                  <div className="mt-3 grid grid-cols-10 gap-1.5 p-3 rounded-2xl"
                    style={{ background: 'rgba(40,0,20,0.8)', border: '1px solid rgba(194,24,91,0.2)' }}>
                    {AVATARS.map((a, i) => (
                      <button
                        key={i}
                        onClick={() => { setAvatar(a); setShowAvatars(false); }}
                        className="w-9 h-9 rounded-xl overflow-hidden transition-all hover:scale-110 active:scale-95"
                        style={{
                          border: avatar === a ? '2px solid #c2185b' : '2px solid transparent',
                          boxShadow: avatar === a ? '0 0 12px rgba(194,24,91,0.6)' : 'none',
                        }}
                      >
                        <img src={a} alt={`avatar-${i}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Tabs */}
              <div className="flex gap-1.5 mb-5 p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <button
                  onClick={() => setTab('create')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    tab === 'create' ? 'text-white neon-pink' : 'text-white/40 hover:text-white/70'
                  }`}
                  style={tab === 'create' ? { background: 'linear-gradient(135deg, #c2185b, #880e4f)' } : {}}
                >
                  <IconHome size={15} /> Создать
                </button>
                <button
                  onClick={() => setTab('join')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    tab === 'join' ? 'text-white neon-purple' : 'text-white/40 hover:text-white/70'
                  }`}
                  style={tab === 'join' ? { background: 'linear-gradient(135deg, #7b1fa2, #4a148c)' } : {}}
                >
                  <IconArrowRight size={15} /> Войти
                </button>
              </div>

              {tab === 'create' ? (
                <div className="space-y-4">
                  {/* Round time */}
                  <div className="p-4 rounded-2xl space-y-3" style={{ background: 'rgba(194,24,91,0.08)', border: '1px solid rgba(194,24,91,0.2)' }}>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'rgba(255,200,220,0.7)' }}>
                        <IconTimer size={15} className="text-pink-400" />
                        Время раунда
                      </label>
                      <span className="font-black text-xl" style={{ color: '#f48fb1' }}>
                        {roundTime}<span className="text-sm font-normal text-white/40">с</span>
                      </span>
                    </div>
                    <input type="range" min={20} max={180} step={10} value={roundTime}
                      onChange={e => setRoundTime(+e.target.value)} className="w-full cursor-pointer" />
                    <div className="flex justify-between text-xs text-white/25">
                      <span>20с — быстро</span><span>180с — расслабленно</span>
                    </div>
                  </div>

                  {/* Total rounds */}
                  <div className="p-4 rounded-2xl space-y-3" style={{ background: 'rgba(123,31,162,0.08)', border: '1px solid rgba(123,31,162,0.2)' }}>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'rgba(220,190,255,0.7)' }}>
                        <IconRefresh size={15} className="text-purple-400" />
                        Количество раундов
                      </label>
                      <span className="text-purple-300 font-black text-xl">{totalRounds}</span>
                    </div>
                    <input type="range" min={2} max={10} step={1} value={totalRounds}
                      onChange={e => setTotalRounds(+e.target.value)} className="w-full cursor-pointer" />
                    <div className="flex justify-between text-xs text-white/25">
                      <span>2 — коротко</span><span>10 — длинно</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCreate}
                    disabled={!name.trim() || !connected}
                    className="w-full py-4 rounded-2xl font-black text-base text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-2xl"
                    style={{ background: 'linear-gradient(135deg, #c2185b 0%, #880e4f 50%, #7b1fa2 100%)', boxShadow: '0 8px 40px rgba(194,24,91,0.4)' }}
                  >
                    <IconPlay size={18} /> Создать игру
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2.5" style={{ color: 'rgba(255,180,200,0.5)' }}>
                      <IconLink size={13} /> Код комнаты
                    </label>
                    <input
                      className="w-full rounded-2xl px-4 py-4 text-white placeholder-white/20 outline-none transition-all text-3xl font-black tracking-[0.5em] text-center uppercase"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(194,24,91,0.3)',
                      }}
                      placeholder="XXXXXX"
                      value={code}
                      maxLength={6}
                      onChange={e => setCode(e.target.value.toUpperCase())}
                      onFocus={e => e.target.style.borderColor = 'rgba(194,24,91,0.7)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(194,24,91,0.3)'}
                      onKeyDown={e => e.key === 'Enter' && handleJoin()}
                    />
                    <p className="text-white/25 text-xs text-center mt-2">Попроси у хоста код комнаты</p>
                  </div>
                  <button
                    onClick={handleJoin}
                    disabled={!name.trim() || code.length < 4 || !connected}
                    className="w-full py-4 rounded-2xl font-black text-base text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-2xl"
                    style={{ background: 'linear-gradient(135deg, #7b1fa2 0%, #4a148c 50%, #1a237e 100%)', boxShadow: '0 8px 40px rgba(123,31,162,0.4)' }}
                  >
                    <IconArrowRight size={18} /> Войти в игру
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── HOW TO PLAY ── */}
        <div className="relative mt-12 w-full max-w-3xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black text-white/80 uppercase tracking-wider">Как играть</h2>
            <div className="w-24 h-0.5 mx-auto mt-2" style={{ background: 'linear-gradient(90deg, transparent, #c2185b, transparent)' }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HOW_TO.map((item, i) => (
              <div key={i} className="relative rounded-3xl overflow-hidden card-hover" style={{ border: `1px solid ${item.glow.replace('0.3', '0.3')}` }}>
                {/* Image background */}
                <div className="relative h-36 overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.grad}`} />
                  <div className="absolute top-3 left-3 text-4xl font-black opacity-30 text-white">{item.num}</div>
                </div>
                {/* Content */}
                <div className="p-4" style={{ background: 'rgba(20,0,15,0.8)' }}>
                  <div className="font-black text-white text-base mb-1">{item.title}</div>
                  <div className="text-white/45 text-xs leading-relaxed">{item.desc}</div>
                </div>
                {/* Step number badge */}
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                  style={{ background: 'rgba(194,24,91,0.8)', boxShadow: `0 0 15px ${item.glow}` }}>
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div className="relative mt-10 text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="text-white/15 text-xs">
            Многопользовательская игра в реальном времени · Работает через WebSocket
          </div>
        </div>
      </div>
    </div>
  );
}

function IconLink({ size, className }: { size?: number; className?: string }) {
  return (
    <svg width={size || 20} height={size || 20} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}
