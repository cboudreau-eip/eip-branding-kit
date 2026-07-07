/* ===== MedicareFAQ — Effects: radius, borders, shadows =====
   Cards are white with a soft navy-tinted drop shadow and a 10px radius — never
   harsh black shadows. CTAs are full pill (999px). The brand "red rule" is an
   8px red bar pinned to the top/left edge of navy panels. */

:root {
  /* --- Corner radii --- */
  --radius-sm: 6px;     /* chips, small tags, code labels */
  --radius-md: 10px;    /* cards, surfaces, inputs */
  --radius-lg: 14px;    /* large media wells */
  --radius-pill: 999px; /* buttons, badges */
  --radius-circle: 50%; /* avatars / profile marks */

  /* --- Borders --- */
  --border-width: 1px;
  --border-card: 1px solid var(--border-subtle);
  --rule-red: 8px;      /* signature red edge bar */

  /* --- Shadows (navy-tinted, soft) --- */
  --shadow-sm: 0 2px 14px rgba(6, 33, 69, 0.10);   /* resting card */
  --shadow-md: 0 2px 18px rgba(6, 33, 69, 0.16);   /* raised / post tile */
  --shadow-lg: 0 4px 14px rgba(6, 33, 69, 0.22);   /* avatar, hover lift */
  --shadow-focus: 0 0 0 3px rgba(21, 101, 216, 0.35); /* azure focus ring */

  /* --- Motion --- */
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1); /* @kind other */
  --duration-fast: 120ms; /* @kind other */
  --duration-base: 200ms; /* @kind other */
}
