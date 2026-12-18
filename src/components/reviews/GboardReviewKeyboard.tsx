import { useMemo, useState } from 'react';
import {
  ChevronDown,
  CornerDownLeft,
  Delete,
  Heart,
  Smile,
  Sparkles,
} from 'lucide-react';

type KeyboardView = 'letters' | 'symbols' | 'emoji';
type EmojiTabId = 'recent' | 'spa' | 'love' | 'smiles' | 'combos';

export function deleteLastGrapheme(value: string): string {
  if (!value) return '';
  const IntlWithSegmenter = Intl as unknown as {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: 'grapheme' }
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };
  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const segmenter = new IntlWithSegmenter.Segmenter(undefined, { granularity: 'grapheme' });
    const segments = Array.from(segmenter.segment(value), (s) => s.segment);
    segments.pop();
    return segments.join('');
  }
  const chars = Array.from(value);
  chars.pop();
  return chars.join('');
}

interface GboardReviewKeyboardProps {
  activeText: string;
  activeFieldLabel: string;
  onInsertText: (text: string) => void;
  onBackspace: () => void;
  onClose: () => void;
}

const LETTER_ROWS: Array<Array<{ key: string; num?: string }>> = [
  [
    { key: 'q', num: '1' },
    { key: 'w', num: '2' },
    { key: 'e', num: '3' },
    { key: 'r', num: '4' },
    { key: 't', num: '5' },
    { key: 'y', num: '6' },
    { key: 'u', num: '7' },
    { key: 'i', num: '8' },
    { key: 'o', num: '9' },
    { key: 'p', num: '0' },
  ],
  [
    { key: 'a' },
    { key: 's' },
    { key: 'd' },
    { key: 'f' },
    { key: 'g' },
    { key: 'h' },
    { key: 'j' },
    { key: 'k' },
    { key: 'l' },
  ],
  [
    { key: 'z' },
    { key: 'x' },
    { key: 'c' },
    { key: 'v' },
    { key: 'b' },
    { key: 'n' },
    { key: 'm' },
  ],
];

const SYMBOL_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['@', '#', 'Ksh', '&', '_', '-', '(', ')', '/'],
  ['"', "'", ':', ';', '!', '?', '+'],
];

const DEFAULT_RECENT_EMOJIS = ['💅', '✨', '🌸', '💆‍♀️', '💖', '👑', '🫧', '🕯️', '🎀', '🥰', '🌺', '💜'];

const EMOJI_TABS: Array<{
  id: EmojiTabId;
  label: string;
  icon: string;
  items: string[];
}> = [
  {
    id: 'recent',
    label: 'Recent',
    icon: '🕒',
    items: DEFAULT_RECENT_EMOJIS,
  },
  {
    id: 'spa',
    label: 'Beauty & Spa',
    icon: '💅',
    items: [
      '💅', '💆‍♀️', '🧖‍♀️', '🫧', '🕯️', '🌸',
      '🌺', '🌷', '💐', '🧴', '✨', '💎',
      '👑', '🎀', '💄', '🪷', '🦋', '🪞',
      '🌿', '🛁', '🪮', '🩰', '💐', '💫',
    ],
  },
  {
    id: 'love',
    label: 'Love & Hearts',
    icon: '💖',
    items: [
      '💖', '💕', '💗', '💓', '💞', '💝',
      '🩷', '💜', '🤍', '🫶', '😍', '🥰',
      '😘', '🥹', '🤩', '🥳', '🫂', '💌',
      '🌹', '💐', '🫰', '🤍', '💓', '✨',
    ],
  },
  {
    id: 'smiles',
    label: 'Smiles & Stars',
    icon: '😊',
    items: [
      '😊', '😁', '😌', '😇', '🙌', '👏',
      '👌', '💯', '🔥', '⭐', '🌟', '🎉',
      '🥂', '🧸', '🐱', '🌈', '☀️', '🫶',
      '😉', '🤩', '🥳', '✨', '🌸', '💖',
    ],
  },
  {
    id: 'combos',
    label: 'Emoji Combos',
    icon: '✨',
    items: [
      '💅✨🌸',
      '💆‍♀️🕯️🫧',
      '💖👑🎀',
      '🌸💜✨',
      '😍💯🔥',
      '🧖‍♀️🪷✨',
      'Loved it! 💖✨',
      'Obsessed! 💅🎀',
      'Pure calm 💆‍♀️🕯️',
      '10/10 glow ✨👑',
    ],
  },
];

const CONTEXT_EMOJI_MAP: Array<{ keywords: string[]; emojis: string[] }> = [
  { keywords: ['nail', 'gel', 'builder', 'acrylic', 'pedicure', 'manicure', 'tips', 'french'], emojis: ['💅', '✨', '🌸', '🎀', '💎'] },
  { keywords: ['massage', 'hotstone', 'spa', 'relax', 'calm', 'back', 'scrub'], emojis: ['💆‍♀️', '🕯️', '🫧', '🪷', '😌'] },
  { keywords: ['facial', 'skin', 'glow', 'clean', 'radiant'], emojis: ['✨', '🧴', '🪞', '🌸', '🌟'] },
  { keywords: ['wax', 'smooth', 'brazil', 'bikini'], emojis: ['🪷', '✨', '🫧', '💖', '👌'] },
  { keywords: ['lash', 'brow', 'hair', 'braid', 'lock', 'sisterlock'], emojis: ['🦋', '👑', '💫', '😍', '💖'] },
  { keywords: ['love', 'best', 'amazing', 'nice', 'good', 'great', 'thank', 'happy'], emojis: ['💖', '🥰', '💯', '⭐', '🫶'] },
];

const RECENT_EMOJIS_STORAGE_KEY = 'gee_palace_gboard_recent_emojis_v1';

function readStoredRecentEmojis(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_EMOJIS_STORAGE_KEY);
    if (!raw) return DEFAULT_RECENT_EMOJIS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed.filter((x): x is string => typeof x === 'string').slice(0, 18)
      : DEFAULT_RECENT_EMOJIS;
  } catch {
    return DEFAULT_RECENT_EMOJIS;
  }
}

/** Tiny translucent kitty face SVG inspired by the milky-pink mechanical artisan keycap */
function MiniKittyDoodle({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 30" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 11L5 3.5L12.5 7.5C14.2 6.8 16.1 6.5 18 6.5C19.9 6.5 21.8 6.8 23.5 7.5L31 3.5L29 11C31 13 32 15.5 32 18.2C32 24 25.8 27.5 18 27.5C10.2 27.5 4 24 4 18.2C4 15.5 5 13 7 11Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke="#C57B9D"
        strokeWidth="1.4"
      />
      {/* Pastel Ribbon Bow */}
      <ellipse cx="24" cy="8" rx="3" ry="2" fill="#F29BB9" />
      <ellipse cx="29" cy="9.2" rx="3" ry="2" fill="#F29BB9" />
      <circle cx="26.5" cy="8.6" r="1.4" fill="#FFDAE8" />
      {/* Eyes, Nose & Blush */}
      <circle cx="12.5" cy="17.2" r="1.5" fill="#4A1F42" />
      <circle cx="23.5" cy="17.2" r="1.5" fill="#4A1F42" />
      <ellipse cx="18" cy="19.5" rx="1.6" ry="1.1" fill="#F7C752" />
      <ellipse cx="9.6" cy="20" rx="2.1" ry="1.2" fill="#F9B3CA" fillOpacity="0.75" />
      <ellipse cx="26.4" cy="20" rx="2.1" ry="1.2" fill="#F9B3CA" fillOpacity="0.75" />
    </svg>
  );
}

/** Tiny pastel ribbon bow SVG inspired by the milky-pink keyboard bow keycap */
function MiniBowDoodle({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 18" fill="none" className={className} aria-hidden="true">
      <path d="M13 9C9 4 4 3.5 3.5 7.8C3 12 9 13 13 9Z" fill="#F6AEC6" stroke="#C57B9D" strokeWidth="1.1" />
      <path d="M15 9C19 4 24 3.5 24.5 7.8C25 12 19 13 15 9Z" fill="#F6AEC6" stroke="#C57B9D" strokeWidth="1.1" />
      <circle cx="14" cy="9" r="2.2" fill="#FFE6EF" stroke="#C57B9D" strokeWidth="1.1" />
    </svg>
  );
}

export function GboardReviewKeyboard({
  activeText,
  activeFieldLabel,
  onInsertText,
  onBackspace,
  onClose,
}: GboardReviewKeyboardProps) {
  const [view, setView] = useState<KeyboardView>('emoji');
  const [shiftMode, setShiftMode] = useState<'off' | 'once' | 'caps'>('once');
  const [emojiTab, setEmojiTab] = useState<EmojiTabId>('spa');
  const [recentEmojis, setRecentEmojis] = useState<string[]>(() => readStoredRecentEmojis());
  const [glowLevel, setGlowLevel] = useState<0 | 1 | 2>(1);
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const suggestedEmojis = useMemo(() => {
    const lower = activeText.toLowerCase();
    for (const rule of CONTEXT_EMOJI_MAP) {
      if (rule.keywords.some((kw) => lower.includes(kw))) {
        return rule.emojis;
      }
    }
    return ['💅', '✨', '🌸', '💆‍♀️', '💖', '👑'];
  }, [activeText]);

  const triggerKeyFeedback = (id: string) => {
    setPressedKey(id);
    window.setTimeout(() => {
      setPressedKey((curr) => (curr === id ? null : curr));
    }, 130);
  };

  const handleLetterPress = (rawKey: string) => {
    triggerKeyFeedback(rawKey);
    const char = shiftMode === 'off' ? rawKey : rawKey.toUpperCase();
    onInsertText(char);
    if (shiftMode === 'once') {
      setShiftMode('off');
    }
  };

  const handleEmojiTap = (emojiOrSnippet: string) => {
    triggerKeyFeedback(emojiOrSnippet);
    onInsertText(emojiOrSnippet);

    // Track single emojis in Recent
    if (emojiOrSnippet.length <= 6) {
      const updated = [emojiOrSnippet, ...recentEmojis.filter((e) => e !== emojiOrSnippet)].slice(0, 18);
      setRecentEmojis(updated);
      try {
        localStorage.setItem(RECENT_EMOJIS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
    }
  };

  const cycleShift = () => {
    setShiftMode((prev) => (prev === 'off' ? 'once' : prev === 'once' ? 'caps' : 'off'));
  };

  const cycleGlow = () => {
    setGlowLevel((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
  };

  const underglowClass =
    glowLevel === 2
      ? 'shadow-[0_0_14px_rgba(244,122,174,0.62),0_3px_0_#e5adc3]'
      : glowLevel === 1
      ? 'shadow-[0_2px_9px_rgba(244,143,177,0.36),0_2.5px_0_#e5b8ca]'
      : 'shadow-[0_2px_0_#e2bfd0]';

  const activeEmojiItems =
    emojiTab === 'recent'
      ? recentEmojis
      : EMOJI_TABS.find((t) => t.id === emojiTab)?.items ?? DEFAULT_RECENT_EMOJIS;

  return (
    <div
      aria-label="Palace Gboard custom emoji keyboard"
      className="relative mx-auto w-full max-w-[440px] rounded-[26px] p-[6px] bg-gradient-to-br from-[#fadbe7]/95 via-[#f5c7da]/92 to-[#e7d3f3]/95 border-2 border-white/90 shadow-[0_18px_40px_rgba(42,9,50,0.35),inset_0_1px_1px_rgba(255,255,255,0.9)] select-none"
    >
      {/* Clear Rose-Acrylic Corner Gold Screws (from Image 2) */}
      <span className="pointer-events-none absolute top-2 left-2 w-2 h-2 rounded-full bg-gradient-to-br from-[#fae39c] to-[#c7983e] border border-white/70" />
      <span className="pointer-events-none absolute top-2 right-2 w-2 h-2 rounded-full bg-gradient-to-br from-[#fae39c] to-[#c7983e] border border-white/70" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-2 h-2 rounded-full bg-gradient-to-br from-[#fae39c] to-[#c7983e] border border-white/70" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-2 h-2 rounded-full bg-gradient-to-br from-[#fae39c] to-[#c7983e] border border-white/70" />

      {/* Inner Milky Backlit Plate (from Image 1) */}
      <div className="rounded-[20px] bg-gradient-to-b from-[#fff7fa]/92 via-[#fdebf2]/92 to-[#f7e4f4]/95 border border-white/80 p-2 sm:p-2.5 space-y-2 backdrop-blur-md">
        {/* Gboard Top Toolbar + Rotary Knob + Smart Emoji Suggestion Strip */}
        <div className="flex items-center justify-between gap-1.5 px-1 py-1 rounded-2xl bg-white/75 border border-[#f5bccb]/60">
          {/* Left: Signature Gboard "G" + Rotary Backlight Knob (from Image 2) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className="w-6 h-6 rounded-full bg-gradient-to-br from-[#c80d62] to-[#3d1047] text-white text-[11px] font-bold flex items-center justify-center shadow-xs"
              title="Gboard · Palace Candy Edition"
            >
              G
            </span>
            <button
              type="button"
              onClick={cycleGlow}
              title="Tap metallic knob to adjust pink LED underglow"
              aria-label="Adjust keyboard pink glow"
              className="w-6 h-6 rounded-full bg-gradient-to-br from-[#f8d7e4] via-[#e5a8c0] to-[#c97e9d] border border-white shadow-xs flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full bg-white transition-opacity ${
                  glowLevel === 0 ? 'opacity-35' : glowLevel === 1 ? 'opacity-75' : 'opacity-100'
                }`}
              />
            </button>
          </div>

          {/* Center: Live Gboard Emoji Suggestion Bar */}
          <div
            aria-label="Smart emoji suggestions"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar px-1"
          >
            {suggestedEmojis.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => handleEmojiTap(em)}
                className="w-7 h-7 rounded-full bg-[#fdf5f8] hover:bg-[#fcebf0] border border-[#f5bccb]/50 flex items-center justify-center text-base leading-none cursor-pointer active:scale-90 transition-transform shrink-0"
                title={`Insert ${em}`}
              >
                {em}
              </button>
            ))}
          </div>

          {/* Right: Mode Toggles + Collapse */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setView((v) => (v === 'emoji' ? 'letters' : 'emoji'))}
              aria-label={view === 'emoji' ? 'Switch to letters keyboard' : 'Switch to emoji keyboard'}
              className={`px-2 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                view === 'emoji'
                  ? 'bg-[#c80d62] text-white'
                  : 'bg-[#fcebf0] text-[#3d1047] hover:bg-[#f5bccb]'
              }`}
            >
              <Smile className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{view === 'emoji' ? 'ABC' : 'Emoji'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Collapse keyboard"
              className="w-6 h-6 rounded-full bg-[#efe4fa] text-[#3d1047] hover:bg-[#c3abd8] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active Target Field Indicator */}
        <div className="flex items-center justify-between px-2 text-[10px] text-[#7f4d87]">
          <span className="flex items-center gap-1.5 font-medium">
            <MiniKittyDoodle className="w-4 h-3.5" />
            <span>Typing into: <strong className="text-[#3d1047]">{activeFieldLabel}</strong></span>
          </span>
          <span className="tabular-nums text-[#c80d62] font-medium">Gboard · Candy Kitty</span>
        </div>

        {/* ==============================================================
            VIEW 1: EMOJI KEYBOARD MODE (Default to enhance emoji typing!)
           ============================================================== */}
        {view === 'emoji' && (
          <div className="space-y-2">
            {/* Emoji Category Pills (Pastel Candy Keycaps) */}
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {EMOJI_TABS.map((tab, idx) => {
                const active = emojiTab === tab.id;
                const pastelBg =
                  idx === 0
                    ? 'bg-[#fef5d4]'
                    : idx === 1
                    ? 'bg-[#fde2ec]'
                    : idx === 2
                    ? 'bg-[#eee2fa]'
                    : idx === 3
                    ? 'bg-[#dceeff]'
                    : 'bg-[#fff9fb]';
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setEmojiTab(tab.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ${
                      active
                        ? 'bg-[#c80d62] text-white border-[#c80d62] shadow-xs'
                        : `${pastelBg} text-[#4b1a44] border-white ${underglowClass} hover:brightness-98`
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Emoji Grid */}
            <div
              className={`grid gap-1.5 max-h-44 overflow-y-auto p-1 rounded-2xl bg-white/55 border border-white/80 ${
                emojiTab === 'combos' ? 'grid-cols-2' : 'grid-cols-6'
              }`}
            >
              {activeEmojiItems.map((item, i) => {
                const pressed = pressedKey === item;
                const tileBg =
                  i % 4 === 0
                    ? 'bg-[#fff9fb]'
                    : i % 4 === 1
                    ? 'bg-[#fef5d4]/85'
                    : i % 4 === 2
                    ? 'bg-[#fce6ef]/90'
                    : 'bg-[#e6f2ff]/85';

                return (
                  <button
                    key={`${emojiTab}-${item}-${i}`}
                    type="button"
                    onClick={() => handleEmojiTap(item)}
                    className={`${
                      emojiTab === 'combos'
                        ? 'px-2.5 py-2 text-xs font-medium text-[#3d1047] flex items-center justify-center'
                        : 'h-10 text-xl flex items-center justify-center'
                    } rounded-[14px] border border-white/95 ${tileBg} ${underglowClass} cursor-pointer transition-transform duration-100 ${
                      pressed ? 'scale-90 brightness-95' : 'hover:-translate-y-0.5 active:scale-90'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            {/* Bottom Gboard Emoji Action Row */}
            <div className="grid grid-cols-12 gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => setView('letters')}
                className={`col-span-3 h-10 rounded-[14px] bg-[#dceeff] border border-white text-xs font-bold text-[#3d1047] ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                ABC
              </button>
              <button
                type="button"
                onClick={() => handleEmojiTap(' ')}
                className={`col-span-5 h-10 rounded-[14px] bg-gradient-to-r from-[#fde2ec] via-[#fff9fb] to-[#eee2fa] border border-white text-[11px] font-semibold text-[#6d2958] flex items-center justify-center gap-1.5 ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <MiniKittyDoodle className="w-4 h-3.5" />
                <span>space</span>
                <Heart className="w-3 h-3 text-[#f076a5] fill-[#f076a5]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onBackspace}
                aria-label="Backspace"
                className={`col-span-2 h-10 rounded-[14px] bg-[#fef5d4] border border-white text-[#4b1a44] flex items-center justify-center ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <Delete className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Done typing"
                className="col-span-2 h-10 rounded-[14px] bg-[#c80d62] border border-white text-white flex items-center justify-center shadow-xs cursor-pointer active:scale-95 transition-transform"
              >
                <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* ==============================================================
            VIEW 2: QWERTY LETTERS MODE (Milky Backlit + Candy Pastel Keys)
           ============================================================== */}
        {view === 'letters' && (
          <div className="space-y-1.5">
            {/* Row 1 (10 keys) */}
            <div className="grid grid-cols-10 gap-1">
              {LETTER_ROWS[0].map(({ key, num }) => {
                const label = shiftMode === 'off' ? key : key.toUpperCase();
                const isPressed = pressedKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleLetterPress(key)}
                    className={`relative h-10 rounded-[12px] bg-gradient-to-b from-[#fff9fb] to-[#fdebf2] border border-white text-sm font-semibold text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer transition-transform ${
                      isPressed ? '-translate-y-1 scale-105 bg-white' : 'active:scale-95'
                    }`}
                  >
                    <span className="absolute top-0.5 right-1 text-[8px] font-medium text-[#b77497] tabular-nums">
                      {num}
                    </span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Row 2 (9 keys centered) */}
            <div className="grid grid-cols-9 gap-1 px-3">
              {LETTER_ROWS[1].map(({ key }) => {
                const label = shiftMode === 'off' ? key : key.toUpperCase();
                const isPressed = pressedKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleLetterPress(key)}
                    className={`h-10 rounded-[12px] bg-gradient-to-b from-[#fff9fb] to-[#fdebf2] border border-white text-sm font-semibold text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer transition-transform ${
                      isPressed ? '-translate-y-1 scale-105 bg-white' : 'active:scale-95'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Row 3 (Kitty Shift + 7 keys + Candy Backspace) */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={cycleShift}
                aria-label="Toggle Shift / Caps Lock"
                className={`w-[13.5%] shrink-0 h-10 rounded-[12px] border border-white flex items-center justify-center ${underglowClass} cursor-pointer transition-colors ${
                  shiftMode === 'caps'
                    ? 'bg-[#c80d62] text-white'
                    : shiftMode === 'once'
                    ? 'bg-[#f8c8da] text-[#3d1047]'
                    : 'bg-[#eee2fa] text-[#5b204e]'
                }`}
              >
                <MiniBowDoodle className="w-5 h-3.5" />
              </button>

              {LETTER_ROWS[2].map(({ key }) => {
                const label = shiftMode === 'off' ? key : key.toUpperCase();
                const isPressed = pressedKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleLetterPress(key)}
                    className={`flex-1 min-w-0 h-10 rounded-[12px] bg-gradient-to-b from-[#fff9fb] to-[#fdebf2] border border-white text-sm font-semibold text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer transition-transform ${
                      isPressed ? '-translate-y-1 scale-105 bg-white' : 'active:scale-95'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={onBackspace}
                aria-label="Backspace"
                className={`w-[14.5%] shrink-0 h-10 rounded-[12px] bg-[#fef5d4] border border-white text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <Delete className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Row 4 (Gboard Bottom Row: ?123 | , | Emoji | Kitty Spacebar | . | Done) */}
            <div className="grid grid-cols-12 gap-1">
              <button
                type="button"
                onClick={() => setView('symbols')}
                className={`col-span-2 h-10 rounded-[12px] bg-[#dceeff] border border-white text-[11px] font-bold text-[#3d1047] ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                ?123
              </button>
              <button
                type="button"
                onClick={() => onInsertText(', ')}
                className={`col-span-1 h-10 rounded-[12px] bg-[#fff9fb] border border-white text-sm font-bold text-[#5b204e] ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                ,
              </button>
              <button
                type="button"
                onClick={() => setView('emoji')}
                aria-label="Open emoji keyboard"
                className={`col-span-2 h-10 rounded-[12px] bg-[#f8c8da] border border-white text-[#3d1047] flex items-center justify-center gap-0.5 ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <Smile className="w-4 h-4" aria-hidden="true" />
                <Sparkles className="w-3 h-3 text-[#c80d62]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onInsertText(' ')}
                className={`col-span-4 h-10 rounded-[14px] bg-gradient-to-r from-[#fde2ec] via-[#fff9fb] to-[#eee2fa] border border-white text-[11px] font-semibold text-[#6d2958] flex items-center justify-center gap-1 ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <MiniKittyDoodle className="w-4 h-3.5" />
                <span>space</span>
              </button>
              <button
                type="button"
                onClick={() => onInsertText('. ')}
                className={`col-span-1 h-10 rounded-[12px] bg-[#fff9fb] border border-white text-sm font-bold text-[#5b204e] ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                .
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Done typing"
                className="col-span-2 h-10 rounded-[12px] bg-[#c80d62] border border-white text-white flex items-center justify-center shadow-xs cursor-pointer active:scale-95 transition-transform"
              >
                <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* ==============================================================
            VIEW 3: SYMBOLS & NUMBERS MODE (?123)
           ============================================================== */}
        {view === 'symbols' && (
          <div className="space-y-1.5">
            <div className="grid grid-cols-10 gap-1">
              {SYMBOL_ROWS[0].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onInsertText(sym)}
                  className={`h-10 rounded-[12px] bg-[#fef5d4]/85 border border-white text-sm font-semibold text-[#5b204e] tabular-nums flex items-center justify-center ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
                >
                  {sym}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-9 gap-1 px-2">
              {SYMBOL_ROWS[1].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onInsertText(sym)}
                  className={`h-10 rounded-[12px] bg-[#fff9fb] border border-white text-xs font-semibold text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
                >
                  {sym}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-10 gap-1">
              <button
                type="button"
                onClick={() => setView('emoji')}
                className={`col-span-1 h-10 rounded-[12px] bg-[#f8c8da] border border-white text-[#3d1047] flex items-center justify-center ${underglowClass} cursor-pointer`}
              >
                <Smile className="w-4 h-4" aria-hidden="true" />
              </button>
              {SYMBOL_ROWS[2].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onInsertText(sym)}
                  className={`col-span-1 h-10 rounded-[12px] bg-[#fff9fb] border border-white text-sm font-semibold text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
                >
                  {sym}
                </button>
              ))}
              <button
                type="button"
                onClick={onBackspace}
                aria-label="Backspace"
                className={`col-span-2 h-10 rounded-[12px] bg-[#eee2fa] border border-white text-[#5b204e] flex items-center justify-center ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <Delete className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-12 gap-1">
              <button
                type="button"
                onClick={() => setView('letters')}
                className={`col-span-3 h-10 rounded-[12px] bg-[#dceeff] border border-white text-xs font-bold text-[#3d1047] ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                ABC
              </button>
              <button
                type="button"
                onClick={() => onInsertText(' ')}
                className={`col-span-5 h-10 rounded-[14px] bg-gradient-to-r from-[#fde2ec] via-[#fff9fb] to-[#eee2fa] border border-white text-[11px] font-semibold text-[#6d2958] flex items-center justify-center gap-1 ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                <MiniKittyDoodle className="w-4 h-3.5" />
                <span>space</span>
              </button>
              <button
                type="button"
                onClick={() => onInsertText('! ')}
                className={`col-span-2 h-10 rounded-[12px] bg-[#fff9fb] border border-white text-sm font-bold text-[#5b204e] ${underglowClass} cursor-pointer active:scale-95 transition-transform`}
              >
                !
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Done typing"
                className="col-span-2 h-10 rounded-[12px] bg-[#c80d62] border border-white text-white flex items-center justify-center shadow-xs cursor-pointer active:scale-95 transition-transform"
              >
                <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
