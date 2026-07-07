/* ===== MedicareFAQ — Color tokens =====
   Source: EIP Brand Guidelines 2025 (Color Palette) + MedicareFAQ Social Kit 2026.
   EIP Blue and EIP Red are primary across ALL designs. Azure and Sky Blue are
   secondary — they support, never compete. Neutrals are blue-tinted greys
   (never pure neutral grey) so the palette stays cohesively "EIP". */

:root {
  /* --- Brand primaries --- */
  --eip-blue: #222C69;      /* primary — headers, surfaces, brand fields */
  --eip-red: #BA0000;       /* primary — CTAs, accents, emphasis */

  /* --- Brand secondaries --- */
  --azure: #1565D8;         /* accent links, interactive blue */
  --sky-blue: #E6EFFE;      /* soft tint surface */
  --ink: #062145;           /* deepest brand navy — headings, links, body on light */

  /* --- Blue-tinted neutral ramp (cohesive with the navy) --- */
  --navy-900: #062145;
  --navy-800: #1A2358;
  --navy-700: #222C69;
  --navy-600: #3A4675;      /* body text on tint */
  --navy-500: #5C6685;      /* muted body / secondary text */
  --navy-400: #7E8CB8;      /* tertiary / captions */
  --navy-300: #9099B8;      /* placeholder, disabled label */
  --navy-200: #C3CCEC;      /* light text on dark navy */
  --navy-100: #D2E0F8;      /* borders on sky */
  --navy-050: #E6EFFE;      /* = sky blue */
  --canvas: #EEF1F6;        /* app/page background */
  --white: #FFFFFF;

  /* --- Functional / status --- */
  --gold: #F0B429;          /* star ratings, awards */
  --success: #2E7D32;
  --success-surface: #EEF6EE;
  --success-border: #CFE6CF;
  --danger: #BA0000;        /* = EIP red */
  --danger-surface: #FBEDED;
  --danger-border: #EBCDCD;

  /* === Semantic aliases — reference these in components === */
  --color-brand: var(--eip-blue);
  --color-accent: var(--eip-red);
  --color-link: var(--ink);
  --color-link-hover: var(--azure);

  --text-strong: var(--ink);        /* headings */
  --text-body: var(--ink);          /* default body */
  --text-muted: var(--navy-500);    /* secondary copy */
  --text-faint: var(--navy-400);    /* captions, meta */
  --text-on-brand: var(--white);    /* text on navy/red */
  --text-on-brand-muted: var(--navy-200);

  --surface-page: var(--canvas);
  --surface-card: var(--white);
  --surface-tint: var(--sky-blue);  /* soft callout / section */
  --surface-brand: var(--eip-blue); /* navy panels */

  --border-subtle: var(--navy-100);
  --border-strong: var(--eip-blue);

  --focus-ring: var(--azure);
}
