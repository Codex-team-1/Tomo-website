import { motion, useReducedMotion } from "motion/react";
import { TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type IconScoutAssetName =
  | "coffee-bag"
  | "coffee-cup"
  | "coffee-pot"
  | "chemex"
  | "grinder"
  | "cake-slice"
  | "cafe-sign"
  | "takeaway-bag";

const MONOCHROME_ASSETS = new Set<IconScoutAssetName>([
  "coffee-pot",
  "chemex",
  "cake-slice",
  "cafe-sign",
  "takeaway-bag",
]);

interface IconScoutIconProps {
  name: IconScoutAssetName;
  alt?: string;
  size?: number;
  className?: string;
}

/**
 * Renders a clean, locally cached free IconScout asset with dark-mode handling
 * for monochrome line icons.
 */
export function IconScoutIcon({
  name,
  alt = "",
  size = 28,
  className,
}: IconScoutIconProps) {
  const isMono = MONOCHROME_ASSETS.has(name);

  return (
    <img
      src={`/images/iconscout/icon-${name}.webp`}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      aria-hidden={alt === "" ? true : undefined}
      className={cn(
        "shrink-0 object-contain select-none",
        isMono && "opacity-90 dark:invert",
        className
      )}
    />
  );
}

/**
 * Warm editorial storefront & awning illustration inspired by coffee-shop flat art,
 * rendered strictly in Tomo design system tokens.
 */
export function TomoStorefrontIllustration({
  className,
}: {
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      aria-hidden="true"
      className={cn("text-primary", className)}
    >
      {/* Organic backdrop blob */}
      <path
        d="M24 94C20 44 64 16 124 20C186 24 220 56 216 102C212 138 168 148 116 146C64 144 28 134 24 94Z"
        fill="var(--color-surface)"
      />
      {/* Cafe building */}
      <rect
        x="52"
        y="52"
        width="136"
        height="82"
        rx="12"
        fill="var(--color-bg)"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* Caramel & cream awning */}
      <path
        d="M44 54C44 45 50 39 59 39H181C190 39 196 45 196 54V60C196 65 191 69 186 69C181 69 177 65 177 60C177 65 172 69 167 69C162 69 158 65 158 60C158 65 153 69 148 69C143 69 139 65 139 60C139 65 134 69 129 69C124 69 120 65 120 60C120 65 115 69 110 69C105 69 101 65 101 60C101 65 96 69 91 69C86 69 82 65 82 60C82 65 77 69 72 69C67 69 63 65 63 60C63 65 58 69 53 69C48 69 44 65 44 60V54Z"
        fill="var(--color-accent)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Left window */}
      <rect
        x="66"
        y="80"
        width="44"
        height="34"
        rx="8"
        fill="var(--color-surface)"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      {/* Right arched wooden door */}
      <path
        d="M128 134V89C128 83.5 132.5 79 138 79H162C167.5 79 172 83.5 172 89V134"
        fill="var(--color-accent)"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      {/* Door handle */}
      <circle cx="136" cy="108" r="2.2" fill="currentColor" />
      {/* Gentle steam puff above chimney/roof */}
      <motion.circle
        cx="166"
        cy="27"
        r="4"
        fill="var(--color-accent)"
        fillOpacity="0.45"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -4, 0], opacity: [0.35, 0.75, 0.35] }
        }
        transition={{ duration: 3, repeat: Infinity, ease: TOMO_EASE }}
      />
      {/* Ground line */}
      <path
        d="M36 134H204"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Rich, modern editorial Café-Brunch-Bakery Hero illustration in Tomo's exact palette
 * (Espresso, Cream, Caramel, Sand, and Sage), with subtle reduced-motion-safe animations.
 */
export function HeroSceneIllustration({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  const steamProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          animate: { y: [0, -7, 0], opacity: [0.35, 0.9, 0.35] },
          transition: {
            duration: 3.4,
            delay,
            repeat: Infinity,
            ease: TOMO_EASE,
          },
        };

  const floatProps = (delay: number, offset = 5) =>
    prefersReducedMotion
      ? {}
      : {
          animate: { y: [0, -offset, 0] },
          transition: {
            duration: 4.6,
            delay,
            repeat: Infinity,
            ease: TOMO_EASE,
          },
        };

  return (
    <svg
      viewBox="0 0 640 440"
      fill="none"
      role="img"
      aria-label="Illustration artisanale Tomo Café Brunch Bakery"
      className={cn("h-full w-full text-primary select-none", className)}
    >
      <defs>
        <radialGradient id="tomo-lamp-glow" cx="50%" cy="22%" r="55%">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.24" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tomo-window-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-bg)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--color-surface)" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Warm cream-to-sand backdrop */}
      <rect width="640" height="440" fill="var(--color-surface)" />
      <rect width="640" height="440" fill="url(#tomo-lamp-glow)" />

      {/* Arched cafe window */}
      <path
        d="M174 342V172C174 106 228 54 294 54H346C412 54 466 106 466 172V342H174Z"
        fill="url(#tomo-window-grad)"
        stroke="currentColor"
        strokeWidth="3"
      />
      {/* Window muntins */}
      <path
        d="M320 54V342M174 206H466"
        stroke="var(--color-border)"
        strokeWidth="2.5"
      />

      {/* Hanging pendant lamp */}
      <path d="M320 0V74" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M286 98C286 80 301 68 320 68C339 68 354 80 354 98H286Z"
        fill="var(--color-accent)"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="320" cy="101" r="6" fill="var(--color-bg)" stroke="currentColor" strokeWidth="2" />

      {/* Botanical plant on the left */}
      <g>
        <path
          d="M116 342L108 292H148L140 342H116Z"
          fill="var(--color-accent)"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <motion.g {...floatProps(0.4, 3)}>
          <path
            d="M128 292C126 254 114 228 92 214"
            stroke="var(--color-success)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M128 292C132 248 144 218 164 202"
            stroke="var(--color-success)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M90 214C76 208 72 192 86 184C100 176 112 194 104 210C100 216 94 216 90 214Z"
            fill="var(--color-success)"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M164 204C158 188 170 172 184 180C198 188 190 208 174 212C168 214 166 208 164 204Z"
            fill="var(--color-success)"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M128 250C114 234 118 212 132 210C146 208 148 232 134 248Z"
            fill="var(--color-success)"
            fillOpacity="0.85"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </motion.g>
      </g>

      {/* Cafe wooden counter & marble surface */}
      <rect
        x="76"
        y="342"
        width="488"
        height="16"
        rx="8"
        fill="var(--color-bg)"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M96 358H544V410C544 416 539 420 532 420H108C101 420 96 416 96 410V358Z"
        fill="var(--color-accent)"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2.8"
      />

      {/* Left: Chemex Pour-over Carafe */}
      <g>
        <path
          d="M196 244H244L230 282L250 326C253 333 248 342 240 342H200C192 342 187 333 190 326L210 282L196 244Z"
          fill="var(--color-bg)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Coffee liquid inside Chemex */}
        <path
          d="M195 316L202 302H238L245 316L248 326C250 332 246 339 239 339H201C194 339 190 332 192 326L195 316Z"
          fill="var(--color-primary)"
          fillOpacity="0.88"
        />
        {/* Wood collar & leather tie */}
        <rect
          x="207"
          y="274"
          width="26"
          height="16"
          rx="4"
          fill="var(--color-accent)"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M214 282H226"
          stroke="var(--color-bg)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Center: Striped Ceramic Cup with animated steam */}
      <g>
        <motion.path
          d="M294 252C290 242 298 234 294 224"
          stroke="var(--color-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          {...steamProps(0)}
        />
        <motion.path
          d="M312 246C308 235 316 227 312 215"
          stroke="var(--color-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          {...steamProps(0.9)}
        />
        <motion.path
          d="M330 252C326 242 334 234 330 224"
          stroke="var(--color-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          {...steamProps(1.7)}
        />

        {/* Cup body */}
        <path
          d="M280 272H344V306C344 323 330 336 312 336C294 336 280 323 280 306V272Z"
          fill="var(--color-bg)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Checkered / striped Tomo cup pattern */}
        <rect x="291" y="280" width="12" height="14" rx="3" fill="var(--color-accent)" fillOpacity="0.7" />
        <rect x="315" y="280" width="12" height="14" rx="3" fill="var(--color-accent)" fillOpacity="0.7" />
        <rect x="303" y="298" width="12" height="14" rx="3" fill="var(--color-primary)" fillOpacity="0.82" />
        {/* Cup handle */}
        <path
          d="M344 280H352C359 280 364 285 364 292C364 299 359 304 352 304H344"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Saucer */}
        <path
          d="M268 340H356"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Right: Artisanal Bakery Stand with Dome, Pavlova & Croissant */}
      <g>
        {/* Stand pedestal */}
        <path
          d="M420 342L428 320H454L462 342H420Z"
          fill="var(--color-bg)"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect
          x="390"
          y="312"
          width="102"
          height="10"
          rx="5"
          fill="var(--color-bg)"
          stroke="currentColor"
          strokeWidth="2.6"
        />
        {/* Pavlova / Layered Cake */}
        <path
          d="M406 312V284C406 277 412 272 419 272H463C470 272 476 277 476 284V312H406Z"
          fill="var(--color-accent)"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        {/* Cream drip topping */}
        <path
          d="M406 284C412 290 420 290 426 284C432 290 440 290 446 284C452 290 460 290 466 284C470 288 474 288 476 284V278C476 273 471 268 465 268H417C411 268 406 273 406 278V284Z"
          fill="var(--color-bg)"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Berry on top */}
        <circle
          cx="441"
          cy="261"
          r="7"
          fill="var(--color-error)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        {/* Glass cloche highlight */}
        <path
          d="M396 312V268C396 243 416 224 441 224C466 224 486 243 486 268V312"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeOpacity="0.55"
        />
        <circle
          cx="441"
          cy="218"
          r="5"
          fill="var(--color-bg)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </g>

      {/* Croissant plate foreground right */}
      <g>
        <path
          d="M500 342H556"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M506 334C510 318 528 312 544 320C554 326 552 337 540 339C526 341 504 339 506 334Z"
          fill="var(--color-accent)"
          fillOpacity="0.65"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
