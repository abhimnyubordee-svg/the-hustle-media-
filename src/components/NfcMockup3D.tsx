import { useRef, useState, type PointerEvent } from 'react';
import {
  Globe,
  Instagram,
  Link2,
  MessageCircle,
  Phone,
  RotateCcw,
  Star,
  UserPlus,
  Wifi,
} from 'lucide-react';
import type { NfcMockupVariant } from '../data/siteData';
import { BrandMark } from './BrandMark';

/**
 * Deterministic crisp vector QR code pattern strictly matching THM palette.
 * Zero external image dependencies.
 */
function QrMatrixSvg({
  className = 'w-16 h-16',
  fg = '#050505',
  bg = '#FFFFFF',
  accent = '#FF6B00',
  seed = 7,
}: {
  className?: string;
  fg?: string;
  bg?: string;
  accent?: string;
  seed?: number;
}) {
  const size = 21;
  const cells: { x: number; y: number; fill: string }[] = [];

  const isInFinder = (x: number, y: number) => {
    const tl = x < 7 && y < 7;
    const tr = x >= size - 7 && y < 7;
    const bl = x < 7 && y >= size - 7;
    return tl || tr || bl;
  };

  const isFinderOn = (x: number, y: number, ox: number, oy: number) => {
    const lx = x - ox;
    const ly = y - oy;
    if (lx < 0 || ly < 0 || lx > 6 || ly > 6) return false;
    if (lx === 0 || lx === 6 || ly === 0 || ly === 6) return true;
    if (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4) return true;
    return false;
  };

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (isInFinder(x, y)) {
        const on =
          isFinderOn(x, y, 0, 0) ||
          isFinderOn(x, y, size - 7, 0) ||
          isFinderOn(x, y, 0, size - 7);
        if (on) {
          const isCore =
            (x >= 2 && x <= 4 && y >= 2 && y <= 4) ||
            (x >= size - 5 && x <= size - 3 && y >= 2 && y <= 4) ||
            (x >= 2 && x <= 4 && y >= size - 5 && y <= size - 3);
          cells.push({ x, y, fill: isCore ? accent : fg });
        }
        continue;
      }
      // Leave quiet spacer around finders
      if (
        (x === 7 && y < 8) ||
        (y === 7 && x < 8) ||
        (x === size - 8 && y < 8) ||
        (y === 7 && x >= size - 8) ||
        (x === 7 && y >= size - 8) ||
        (y === size - 8 && x < 8)
      ) {
        continue;
      }
      // Deterministic hash pattern for authentic visual rhythm
      const hash = ((x * 37 + y * 17 + x * y * 7 + seed * 13) % 11) + 0;
      if (hash % 2 === 0 || (x + y) % 5 === 0) {
        cells.push({ x, y, fill: fg });
      }
    }
  }

  return (
    <svg
      viewBox={`-1.5 -1.5 ${size + 3} ${size + 3}`}
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="-1.5" y="-1.5" width={size + 3} height={size + 3} rx="1.2" fill={bg} />
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width="0.96"
          height="0.96"
          fill={cell.fill}
        />
      ))}
    </svg>
  );
}

/**
 * Contactless NFC wave mark rotated cleanly to match real physical NFC icons.
 */
function NfcSignalMark({ className = 'w-6 h-6 text-[#FF6B00]' }: { className?: string }) {
  return <Wifi className={`${className} rotate-90`} strokeWidth={2} aria-hidden="true" />;
}

interface MenuCategory {
  id: 'signature' | 'coffee' | 'desserts';
  label: string;
  items: { name: string; note: string; price: string }[];
}

const MENU_PREVIEW_CATEGORIES: MenuCategory[] = [
  {
    id: 'signature',
    label: 'Signature',
    items: [
      { name: 'Charcoal Truffle Toast', note: 'Sourdough · Herb butter', price: '—' },
      { name: 'Smoked Citrus Bowl', note: 'Seasonal greens · Roasted grain', price: '—' },
      { name: 'House Flatbread', note: 'Crisp crust · Fresh basil', price: '—' },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee',
    items: [
      { name: 'Single-Origin Espresso', note: 'Velvet crema · Balanced finish', price: '—' },
      { name: 'Iced Pour-Over', note: 'Slow brewed · Citrus aroma', price: '—' },
      { name: 'Cold Brew Tonic', note: 'Chilled concentrate · Orange peel', price: '—' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { name: 'Dark Cocoa Tart', note: 'Ganache · Crisp shell', price: '—' },
      { name: 'Vanilla Bean Choux', note: 'Light cream · Toasted sugar', price: '—' },
      { name: 'Espresso Tiramisu', note: 'Layered sponge · Cocoa dust', price: '—' },
    ],
  },
];

interface NfcMockup3DProps {
  variant: NfcMockupVariant;
  interactive?: boolean;
  flipped?: boolean;
  onToggleFlip?: () => void;
  size?: 'compact' | 'standard' | 'hero' | 'drawer';
  accentFinish?: 'obsidian' | 'orange-rim';
  className?: string;
}

export function NfcMockup3D({
  variant,
  interactive = true,
  flipped = false,
  onToggleFlip,
  size = 'standard',
  accentFinish = 'obsidian',
  className = '',
}: NfcMockup3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; sheenX: number; sheenY: number }>({
    rx: variant === 'review-stand' ? 6 : 8,
    ry: variant === 'business-card' ? -12 : -10,
    sheenX: 30,
    sheenY: 22,
  });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const [menuCategory, setMenuCategory] = useState<MenuCategory['id']>('signature');

  const baseAngle = {
    rx: variant === 'review-stand' ? 6 : variant === 'custom-nfc' ? 14 : 8,
    ry: variant === 'business-card' ? -12 : variant === 'qr-menu' ? 8 : -10,
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (dragging && dragOrigin.current) {
      const dx = e.clientX - dragOrigin.current.x;
      const dy = e.clientY - dragOrigin.current.y;
      setTilt({
        rx: Math.max(-28, Math.min(28, dragOrigin.current.rx - dy * 0.28)),
        ry: Math.max(-42, Math.min(42, dragOrigin.current.ry + dx * 0.34)),
        sheenX: Math.max(0, Math.min(100, 50 + dx * 0.25)),
        sheenY: Math.max(0, Math.min(100, 50 + dy * 0.25)),
      });
      return;
    }

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const maxAngle = size === 'drawer' ? 18 : 13;
    setTilt({
      rx: (0.5 - py) * maxAngle * 1.35,
      ry: (px - 0.5) * maxAngle * 1.65,
      sheenX: px * 100,
      sheenY: py * 100,
    });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (size !== 'drawer' || !interactive) return;
    // Allow category tab buttons inside QR menu to receive clicks normally
    if ((e.target as HTMLElement).closest('button')) return;
    setDragging(true);
    dragOrigin.current = { x: e.clientX, y: e.clientY, rx: tilt.rx, ry: tilt.ry };
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragOrigin.current = null;
  };

  const handlePointerLeave = () => {
    setDragging(false);
    dragOrigin.current = null;
    setTilt({ rx: baseAngle.rx, ry: baseAngle.ry, sheenX: 30, sheenY: 22 });
  };

  const scaleClass =
    size === 'compact'
      ? 'scale-[0.82] sm:scale-[0.9]'
      : size === 'hero'
        ? 'scale-[0.84] sm:scale-100 lg:scale-[1.06]'
        : size === 'drawer'
          ? 'scale-[0.88] sm:scale-[1.05] lg:scale-[1.12]'
          : 'scale-[0.86] sm:scale-[0.95]';

  const currentMenu =
    MENU_PREVIEW_CATEGORIES.find((cat) => cat.id === menuCategory) ?? MENU_PREVIEW_CATEGORIES[0];

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className={`perspective-stage relative flex items-center justify-center select-none ${
        size === 'drawer' && interactive ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''
      } ${className}`}
    >
      {/* Subtle orange floor bounce glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-6 h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.22)_0%,rgba(255,107,0,0)_72%)] blur-xl"
      />

      <div
        className={`preserve-3d transition-transform ${
          dragging ? 'duration-0' : 'duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
        } ${scaleClass}`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
        }}
      >
        <div className={dragging ? 'preserve-3d' : 'preserve-3d animate-thm-float'}>
        {/* 1. GOOGLE REVIEW NFC CARD */}
        {variant === 'review-card' && (
          <div className="preserve-3d relative h-[212px] w-[336px] sm:h-[228px] sm:w-[360px]">
            {/* Thickness edge backplate for authentic PVC slab depth */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[18px] bg-[#FF6B00]/35"
              style={{ transform: 'translateZ(-5px)' }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[18px] bg-[#1A1A1A]"
              style={{ transform: 'translateZ(-2.5px)' }}
            />

            {/* FRONT FACE */}
            <div
              className={`backface-hidden surface-matte-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[18px] p-6 shadow-[0_32px_70px_-16px_rgba(0,0,0,0.95)] transition-[border-color] duration-300 ${
                accentFinish === 'orange-rim'
                  ? 'border border-[#FF6B00]/80'
                  : 'border border-white/15'
              }`}
              style={{ transform: 'translateZ(2px)' }}
            >
              {/* Specular directional sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.14) 0%, rgba(255,107,0,0.06) 28%, transparent 62%)`,
                }}
              />
              {/* Subtle continuous specular sheen glide */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-thm-sheen"
              />
              {/* Precision orange edge accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent opacity-80"
              />

              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A3A3A3] uppercase">
                    Google Review
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#FF6B00] text-[#FF6B00]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#FF6B00]/55 animate-thm-nfc-wave"
                  />
                  <NfcSignalMark className="h-5 w-5 text-[#FF6B00]" />
                </div>
              </div>

              <div className="relative">
                <p className="font-display text-2xl font-semibold tracking-tight text-white leading-tight">
                  Tap to review us
                </p>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  Hold your phone near the card
                </p>
              </div>

              <div className="relative flex items-end justify-between border-t border-white/10 pt-3">
                <BrandMark className="h-6 w-auto opacity-95" />
                <span className="text-[10px] font-medium tracking-[0.18em] text-[#A3A3A3] uppercase">
                  NFC · QR Backup
                </span>
              </div>
            </div>

            {/* BACK FACE (QR CODE BACKUP) */}
            <div
              className="backface-hidden rotate-y-180 surface-matte-card absolute inset-0 flex items-center justify-between gap-5 overflow-hidden rounded-[18px] border border-white/15 p-6 shadow-[0_32px_70px_-16px_rgba(0,0,0,0.95)]"
              style={{ transform: 'rotateY(180deg) translateZ(2px)' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent opacity-80"
              />
              <div className="flex flex-col justify-between h-full py-1">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
                    QR Backup
                  </p>
                  <p className="font-display mt-2 text-lg font-semibold text-white leading-snug">
                    No NFC?
                    <br />
                    Scan to review
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] text-[#A3A3A3]">
                    Custom business branding printed on matte PVC
                  </p>
                  <BrandMark className="h-5 w-auto opacity-90" />
                </div>
              </div>
              <div className="shrink-0 rounded-xl bg-white p-2 shadow-[0_12px_28px_rgba(0,0,0,0.65)]">
                <QrMatrixSvg className="h-28 w-28" seed={19} />
              </div>
            </div>
          </div>
        )}

        {/* 2. GOOGLE REVIEW NFC STAND (Smoked Acrylic Countertop Display) */}
        {variant === 'review-stand' && (
          <div className="preserve-3d relative flex flex-col items-center pt-2 pb-4">
            {/* Angled acrylic face */}
            <div
              className="surface-smoked-acrylic preserve-3d relative flex h-[288px] w-[204px] flex-col items-center justify-between overflow-hidden rounded-[20px] border border-white/20 px-5 py-6 shadow-[0_30px_60px_-14px_rgba(0,0,0,0.95)]"
              style={{ transform: 'rotateX(10deg) translateZ(10px)' }}
            >
              {/* Beveled side edge highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-white/40 via-[#FF6B00]/50 to-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.09) ${tilt.sheenX}%, transparent 78%)`,
                }}
              />

              <div className="relative flex w-full flex-col items-center text-center">
                <BrandMark className="h-6 w-auto opacity-95" />
                <div className="mt-3 h-px w-10 bg-[#FF6B00]" />
                <p className="font-display mt-3 text-[15px] font-semibold leading-tight text-white">
                  Share your experience
                </p>
                <div className="mt-2 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#FF6B00] text-[#FF6B00]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="relative flex flex-col items-center gap-2.5">
                <div className="rounded-xl bg-white p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.7)]">
                  <QrMatrixSvg className="h-20 w-20" seed={41} />
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3] uppercase">
                  <NfcSignalMark className="h-3.5 w-3.5 text-[#FF6B00]" />
                  <span>Tap or Scan</span>
                </div>
              </div>

              <p className="relative text-[10px] tracking-[0.18em] text-white/75 uppercase">
                Google Review Stand
              </p>
            </div>

            {/* Weighted matte obsidian acrylic base */}
            <div
              aria-hidden="true"
              className="relative -mt-3 h-9 w-[236px] rounded-[12px] border border-white/15 bg-gradient-to-b from-[#1F1F1F] via-[#0B0B0B] to-[#050505] shadow-[0_24px_45px_rgba(0,0,0,0.95)]"
              style={{ transform: 'rotateX(62deg) translateZ(-2px)' }}
            >
              <div className="absolute inset-x-4 top-2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#FF6B00]/80 to-transparent" />
            </div>
          </div>
        )}

        {/* 3. CUSTOM NFC DIGITAL BUSINESS CARD + MOBILE PROFILE */}
        {variant === 'business-card' && (
          <div className="preserve-3d relative flex h-[282px] w-[356px] sm:w-[392px] items-center justify-center">
            {/* Back-plane smartphone profile mockup */}
            <div
              className="absolute right-1 sm:right-3 top-1 flex h-[268px] w-[142px] flex-col overflow-hidden rounded-[22px] border border-white/20 bg-[#0A0A0A] p-3 shadow-[0_28px_60px_rgba(0,0,0,0.95)]"
              style={{ transform: 'translateZ(-18px) rotateY(8deg)' }}
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
              <div className="flex flex-col items-center text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FF6B00]/50 bg-[#141414]">
                  <span className="font-display text-xs font-semibold tracking-wider text-[#FF6B00]">
                    THM
                  </span>
                </div>
                <p className="font-display mt-2 text-xs font-semibold text-white">
                  Your Name
                </p>
                <p className="text-[10px] text-[#A3A3A3]">Founder · Your Brand</p>
              </div>

              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#FF6B00] py-1.5 text-[10px] font-semibold text-black">
                  <UserPlus className="h-3 w-3" aria-hidden="true" />
                  Save Contact
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-[9px] text-white">
                    <Phone className="h-2.5 w-2.5 text-[#FF6B00]" aria-hidden="true" />
                    Call
                  </div>
                  <div className="flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-[9px] text-white">
                    <MessageCircle className="h-2.5 w-2.5 text-[#FF6B00]" aria-hidden="true" />
                    Chat
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[9px] text-[#A3A3A3]">
                  <span className="flex items-center gap-1.5">
                    <Globe className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                    Website
                  </span>
                  <span className="text-[#FF6B00]">→</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[9px] text-[#A3A3A3]">
                  <span className="flex items-center gap-1.5">
                    <Instagram className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                    Social Links
                  </span>
                  <span className="text-[#FF6B00]">→</span>
                </div>
              </div>
            </div>

            {/* Foreground brushed metallic NFC Business Card */}
            <div
              className="preserve-3d absolute left-0 sm:left-2 bottom-4 h-[156px] w-[250px] sm:h-[164px] sm:w-[264px]"
              style={{ transform: 'translateZ(24px)' }}
            >
              {/* Front */}
              <div
                className={`backface-hidden surface-brushed-metal absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[15px] p-5 shadow-[0_26px_55px_rgba(0,0,0,0.95)] transition-[border-color] duration-300 ${
                  accentFinish === 'orange-rim'
                    ? 'border border-[#FF6B00]/85'
                    : 'border border-white/20'
                }`}
                style={{ transform: 'translateZ(2px)' }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,107,0,0.18) 0%, transparent 56%)`,
                  }}
                />
                <div className="relative flex items-start justify-between">
                  <BrandMark className="h-6 w-auto" />
                  <NfcSignalMark className="h-4 w-4 text-[#FF6B00]" />
                </div>
                <div className="relative">
                  <div className="h-[2px] w-7 bg-[#FF6B00] mb-2" />
                  <p className="font-display text-sm font-semibold tracking-wide text-white">
                    Digital Identity Card
                  </p>
                  <p className="text-[10px] text-[#A3A3A3]">
                    Tap to open contact profile
                  </p>
                </div>
              </div>

              {/* Back */}
              <div
                className="backface-hidden rotate-y-180 surface-brushed-metal absolute inset-0 flex items-center justify-between gap-3 overflow-hidden rounded-[15px] border border-white/20 p-4 shadow-[0_26px_55px_rgba(0,0,0,0.95)]"
                style={{ transform: 'rotateY(180deg) translateZ(2px)' }}
              >
                <div>
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
                    QR Fallback
                  </p>
                  <p className="font-display mt-1 text-sm font-semibold text-white leading-tight">
                    Scan to save contact
                  </p>
                  <p className="mt-2 text-[10px] text-[#A3A3A3]">
                    Links · WhatsApp · Social
                  </p>
                </div>
                <div className="shrink-0 rounded-lg bg-white p-1.5">
                  <QrMatrixSvg className="h-20 w-20" seed={73} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. QR DIGITAL MENU (Interactive Mobile Menu + Tabletop QR Plaque) */}
        {variant === 'qr-menu' && (
          <div className="preserve-3d relative flex h-[304px] w-[346px] sm:w-[376px] items-center justify-center">
            {/* Tabletop QR Plaque behind left */}
            <div
              className="surface-smoked-acrylic absolute left-1 sm:left-3 bottom-5 flex h-[176px] w-[132px] flex-col items-center justify-between rounded-[16px] border border-white/20 p-3.5 shadow-[0_24px_48px_rgba(0,0,0,0.9)]"
              style={{ transform: 'translateZ(-10px) rotateY(-14deg)' }}
            >
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
                Table 04
              </span>
              <div className="rounded-lg bg-white p-1.5">
                <QrMatrixSvg className="h-[74px] w-[74px]" seed={55} />
              </div>
              <span className="text-[10px] font-medium text-white">Scan Menu</span>
            </div>

            {/* Interactive Mobile Menu Preview */}
            <div
              className="absolute right-0 sm:right-2 top-0 flex h-[296px] w-[206px] flex-col overflow-hidden rounded-[26px] border border-white/20 bg-[#0B0B0B] p-3.5 shadow-[0_32px_68px_rgba(0,0,0,0.95)]"
              style={{ transform: 'translateZ(20px)' }}
            >
              <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-white/20" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-white leading-none">
                    Digital Menu
                  </p>
                  <p className="mt-1 text-[9px] text-[#A3A3A3]">
                    Preview Layout
                  </p>
                </div>
                <span className="text-[9px] font-semibold tracking-[0.15em] text-[#FF6B00] uppercase">
                  Live
                </span>
              </div>

              {/* Working category filter */}
              <div className="mt-3 flex gap-1 border-b border-white/10 pb-2">
                {MENU_PREVIEW_CATEGORIES.map((cat) => {
                  const isActive = cat.id === menuCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuCategory(cat.id);
                      }}
                      className={`px-2 py-1 text-[9px] font-semibold transition-colors whitespace-nowrap cursor-pointer rounded ${
                        isActive
                          ? 'bg-[#FF6B00] text-black'
                          : 'bg-white/[0.04] text-[#A3A3A3] hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Menu items */}
              <div className="mt-2.5 flex-1 space-y-2 overflow-hidden">
                {currentMenu.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-white/[0.03] p-2"
                  >
                    <div className="h-8 w-8 shrink-0 rounded-md bg-gradient-to-br from-[#232323] to-[#111111] border border-white/10 flex items-center justify-center">
                      <span className="h-2 w-2 rounded-full bg-[#FF6B00]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="truncate text-[8.5px] text-[#A3A3A3]">
                        {item.note}
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold text-[#FF6B00] shrink-0 tabular-nums">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-2 text-center text-[8.5px] text-[#A3A3A3]">
                Your dishes, photography &amp; prices
              </p>
            </div>
          </div>
        )}

        {/* 5. CUSTOM NFC SOLUTIONS (Modular Hub & Smart Link Routing) */}
        {variant === 'custom-nfc' && (
          <div className="preserve-3d relative flex h-[268px] w-[338px] sm:w-[376px] items-center justify-center">
            {/* Subtle vector routing lines */}
            <svg
              viewBox="0 0 360 250"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <line x1="180" y1="125" x2="62" y2="50" stroke="rgba(255,107,0,0.45)" strokeWidth="1" />
              <line x1="180" y1="125" x2="298" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              <line x1="180" y1="125" x2="62" y2="200" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              <line x1="180" y1="125" x2="298" y2="200" stroke="rgba(255,107,0,0.45)" strokeWidth="1" />
              <circle cx="180" cy="125" r="78" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />
            </svg>

            {/* Four destination nodes */}
            <div
              className="absolute left-2 top-5 rounded-xl border border-white/15 bg-[#0F0F0F] px-3 py-2 text-[10px] font-medium text-white shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
              style={{ transform: 'translateZ(12px)' }}
            >
              Booking Flow
            </div>
            <div
              className="absolute right-2 top-5 rounded-xl border border-white/15 bg-[#0F0F0F] px-3 py-2 text-[10px] font-medium text-white shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
              style={{ transform: 'translateZ(8px)' }}
            >
              WhatsApp Chat
            </div>
            <div
              className="absolute left-2 bottom-5 rounded-xl border border-white/15 bg-[#0F0F0F] px-3 py-2 text-[10px] font-medium text-white shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
              style={{ transform: 'translateZ(8px)' }}
            >
              Brand Microsite
            </div>
            <div
              className="absolute right-2 bottom-5 rounded-xl border border-white/15 bg-[#0F0F0F] px-3 py-2 text-[10px] font-medium text-white shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
              style={{ transform: 'translateZ(12px)' }}
            >
              Custom Redirect
            </div>

            {/* Central Custom NFC Core Tile */}
            <div
              className="surface-brushed-metal relative flex h-[126px] w-[126px] flex-col items-center justify-center rounded-[24px] border border-[#FF6B00]/55 shadow-[0_26px_60px_rgba(0,0,0,0.95)]"
              style={{ transform: 'translateZ(26px)' }}
            >
              <NfcSignalMark className="h-8 w-8 text-[#FF6B00]" />
              <p className="font-display mt-2 text-xs font-semibold tracking-wide text-white">
                Custom NFC
              </p>
              <span className="mt-0.5 flex items-center gap-1 text-[9px] text-[#A3A3A3]">
                <Link2 className="h-2.5 w-2.5" aria-hidden="true" />
                Smart Routing
              </span>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Flip affordance strictly when card supports front/back view and caller exposes handler */}
      {onToggleFlip && (variant === 'review-card' || variant === 'business-card') && (
        <button
          type="button"
          onClick={onToggleFlip}
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0E0E0E] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] focus-visible:outline-2 focus-visible:outline-[#FF6B00] whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {flipped ? 'Show Front Face' : 'Flip to QR Back'}
        </button>
      )}
    </div>
  );
}
