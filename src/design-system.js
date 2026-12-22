/* @ds-bundle: {"format":4,"namespace":"JunkEnPoyDesignSystem_03f858","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Wordmark","sourcePath":"components/brand/Wordmark.jsx"},{"name":"BeforeAfter","sourcePath":"components/content/BeforeAfter.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"CheckItem","sourcePath":"components/content/CheckItem.jsx"},{"name":"SectionHeading","sourcePath":"components/content/SectionHeading.jsx"},{"name":"ServiceArea","sourcePath":"components/content/ServiceArea.jsx"},{"name":"ServiceCard","sourcePath":"components/content/ServiceCard.jsx"},{"name":"Badge","sourcePath":"components/controls/Badge.jsx"},{"name":"Button","sourcePath":"components/controls/Button.jsx"},{"name":"PhoneButton","sourcePath":"components/controls/PhoneButton.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"7ba8d30d2b63","components/brand/Wordmark.jsx":"c318cd9f5adf","components/content/BeforeAfter.jsx":"dccb19ec6f9a","components/content/Card.jsx":"b6ea57aa04e7","components/content/CheckItem.jsx":"07e55a513541","components/content/SectionHeading.jsx":"441db4a6537e","components/content/ServiceArea.jsx":"a164af596855","components/content/ServiceCard.jsx":"ca19163beaad","components/controls/Badge.jsx":"4a8011a8269c","components/controls/Button.jsx":"0556d7d36a91","components/controls/PhoneButton.jsx":"02eab43afbc3","ui_kits/website/Contact.jsx":"bea821836fd2","ui_kits/website/Footer.jsx":"c7f89bdd56a7","ui_kits/website/Header.jsx":"9708d7c0d981","ui_kits/website/Hero.jsx":"b510eac09fba","ui_kits/website/Sections.jsx":"49893094ee4d","ui_kits/website/Site.jsx":"e693c33d5508"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.JunkEnPoyDesignSystem_03f858 = window.JunkEnPoyDesignSystem_03f858 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Wordmark.jsx
try { (() => {
/**
 * Typographic "JUNK EN POY" wordmark. Pure type — always renders, no asset needed.
 * "JUNK" in brand green, "EN POY" in the ground's contrasting color.
 */
function Wordmark({
  size = '2.5rem',
  onDark = false,
  llc = false,
  block = false
}) {
  const en = onDark ? 'var(--white)' : 'var(--ink-900)';
  const junk = onDark ? 'var(--green-400)' : 'var(--green-500)'; // lime on dark, olive on light
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: block ? 'flex' : 'inline-flex',
      alignItems: 'baseline',
      gap: '0.24em',
      fontSize: size,
      lineHeight: 1,
      textTransform: 'uppercase',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      color: junk,
      letterSpacing: '0.01em'
    }
  }, "Junk"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 800,
      color: en,
      letterSpacing: '0.005em'
    }
  }, "En\xA0Poy"), llc && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      color: en,
      fontSize: '0.45em',
      opacity: 0.7
    }
  }, "LLC"));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
/**
 * Brand lockup: the mascot logo image + optional wordmark.
 * `src` must point at the mascot asset (assets/logo-mascot.png) resolved from
 * wherever the page lives. Falls back to a type-only Wordmark if no src.
 */
function Logo({
  src,
  size = 56,
  showName = true,
  onDark = false,
  llc = true
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.6rem'
    }
  }, src && /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "Junk En Poy mascot logo",
    width: size,
    height: size,
    style: {
      width: size,
      height: size,
      objectFit: 'contain',
      flex: 'none'
    }
  }), showName && /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: `${Math.round(size * 0.62)}px`,
    onDark: onDark,
    llc: llc
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/content/BeforeAfter.jsx
try { (() => {
const {
  useState
} = React;

/** Before/After image pair with corner labels + green arrow. Tap either image to zoom. */
function BeforeAfter({
  before,
  after,
  alt = 'Junk removal before and after'
}) {
  const [zoom, setZoom] = useState(null); // {src,label} or null

  const Label = ({
    text,
    color
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 10,
      left: 10,
      zIndex: 2,
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(0.85rem,2.5vw,1.1rem)',
      letterSpacing: '0.03em',
      color: 'var(--white)',
      background: color,
      padding: '3px 12px',
      borderRadius: 'var(--radius-sm)',
      textTransform: 'uppercase'
    }
  }, text);
  const pane = {
    position: 'relative',
    flex: '1 1 0',
    minWidth: 0,
    aspectRatio: '4 / 3',
    overflow: 'hidden',
    padding: 0,
    border: 0,
    background: 'none',
    cursor: 'zoom-in',
    display: 'block'
  };
  const img = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  };
  const zoomHint = {
    position: 'absolute',
    bottom: 8,
    right: 8,
    zIndex: 2,
    display: 'grid',
    placeItems: 'center',
    width: '1.9rem',
    height: '1.9rem',
    borderRadius: '50%',
    background: 'rgba(0,0,0,.6)',
    color: 'var(--white)',
    pointerEvents: 'none'
  };
  const Magnifier = ({
    s = '1rem'
  }) => /*#__PURE__*/React.createElement("svg", {
    width: s,
    height: s,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7",
    stroke: "currentColor",
    strokeWidth: "2.4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 20l-3.2-3.2M11 8v6M8 11h6",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      position: 'relative',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: 'var(--border-w-thick) solid var(--ink-900)',
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: pane,
    onClick: () => setZoom({
      src: before,
      label: 'Before'
    }),
    "aria-label": "Zoom in on the before photo"
  }, /*#__PURE__*/React.createElement(Label, {
    text: "Before",
    color: "var(--ink-900)"
  }), /*#__PURE__*/React.createElement("img", {
    src: before,
    alt: alt,
    style: img
  }), /*#__PURE__*/React.createElement("span", {
    style: zoomHint
  }, /*#__PURE__*/React.createElement(Magnifier, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 3,
      background: 'var(--ink-900)'
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: pane,
    onClick: () => setZoom({
      src: after,
      label: 'After'
    }),
    "aria-label": "Zoom in on the after photo"
  }, /*#__PURE__*/React.createElement(Label, {
    text: "After",
    color: "var(--green-600)"
  }), /*#__PURE__*/React.createElement("img", {
    src: after,
    alt: alt,
    style: img
  }), /*#__PURE__*/React.createElement("span", {
    style: zoomHint
  }, /*#__PURE__*/React.createElement(Magnifier, null))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%,-50%)',
      zIndex: 3,
      display: 'grid',
      placeItems: 'center',
      width: 'clamp(2.2rem,6vw,3rem)',
      height: 'clamp(2.2rem,6vw,3rem)',
      borderRadius: '50%',
      background: 'var(--green-500)',
      color: 'var(--ink-900)',
      border: '3px solid var(--ink-900)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "1.2rem",
    height: "1.2rem",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 12h15m0 0-6-6m6 6-6 6",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), zoom && /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: () => setZoom(null),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(0,0,0,.9)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'clamp(1rem,4vw,2.5rem)',
      cursor: 'zoom-out'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      textTransform: 'uppercase',
      color: 'var(--white)',
      fontSize: '1.5rem',
      marginBottom: '0.75rem',
      letterSpacing: '0.03em'
    }
  }, zoom.label), /*#__PURE__*/React.createElement("img", {
    src: zoom.src,
    alt: `${zoom.label} — ${alt}`,
    style: {
      maxWidth: '100%',
      maxHeight: '80vh',
      objectFit: 'contain',
      borderRadius: 'var(--radius-md)',
      border: '3px solid var(--white)'
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setZoom(null),
    "aria-label": "Close",
    style: {
      position: 'fixed',
      top: 'max(1rem,env(safe-area-inset-top))',
      right: '1rem',
      width: 48,
      height: 48,
      borderRadius: '50%',
      border: '2px solid var(--white)',
      background: 'rgba(0,0,0,.5)',
      color: 'var(--white)',
      fontSize: '1.5rem',
      cursor: 'pointer',
      display: 'grid',
      placeItems: 'center',
      lineHeight: 1
    }
  }, "\xD7"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,.7)',
      marginTop: '0.75rem',
      fontFamily: 'var(--font-body)',
      fontSize: '0.95rem'
    }
  }, "Tap anywhere to close")));
}
Object.assign(__ds_scope, { BeforeAfter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/BeforeAfter.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Generic bordered content card. Chunky 2px outline, subtle lift on the brand. */
function Card({
  children,
  dark = false,
  pad = 'var(--sp-5)',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: dark ? 'var(--ink-900)' : 'var(--surface-card)',
      color: dark ? 'var(--white)' : 'var(--text-body)',
      border: `var(--border-w) solid ${dark ? 'var(--ink-800)' : 'var(--border)'}`,
      borderRadius: 'var(--radius-lg)',
      padding: pad,
      boxShadow: dark ? 'none' : 'var(--shadow-md)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/CheckItem.jsx
try { (() => {
/** Checkmark list row. The brand's signature "✓ benefit" pattern from the flyers. */
function CheckItem({
  children,
  tone = 'brand',
  size = 'md'
}) {
  const color = {
    brand: 'var(--green-500)',
    remove: 'var(--red-500)',
    choose: 'var(--blue-500)',
    dark: 'var(--ink-900)',
    lime: 'var(--green-400)'
  }[tone] || 'var(--green-500)';
  const dim = size === 'lg' ? '1.9em' : size === 'sm' ? '1.35em' : '1.6em';
  const fs = size === 'lg' ? 'var(--fs-body-lg)' : size === 'sm' ? 'var(--fs-small)' : 'var(--fs-body)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.7em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      placeItems: 'center',
      width: dim,
      height: dim,
      flex: 'none',
      borderRadius: '50%',
      background: color,
      color: 'var(--white)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "0.62em",
    height: "0.62em",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 12.5 9.5 18 20 6",
    stroke: "currentColor",
    strokeWidth: "3.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: fs,
      color: 'var(--text-strong)',
      lineHeight: 1.3
    }
  }, children));
}
Object.assign(__ds_scope, { CheckItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CheckItem.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeading.jsx
try { (() => {
/** Eyebrow + display heading + optional lead. The standard section opener. */
function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  onDark = false,
  as = 'h2'
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.6rem',
      textAlign: align,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      maxWidth: align === 'center' ? '46rem' : undefined,
      marginInline: align === 'center' ? 'auto' : undefined
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 800,
      fontSize: 'var(--fs-eyebrow)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--green-600)'
    }
  }, eyebrow), /*#__PURE__*/React.createElement(Tag, {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 'var(--fs-h2)',
      lineHeight: 'var(--lh-tight)',
      letterSpacing: '0.01em',
      textTransform: 'uppercase',
      color: onDark ? 'var(--white)' : 'var(--ink-900)',
      textWrap: 'balance'
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-body)',
      color: onDark ? 'rgba(255,255,255,.82)' : 'var(--text-body)',
      textWrap: 'balance'
    }
  }, lead));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceArea.jsx
try { (() => {
/** A service-area town chip with a small pin glyph. */
function ServiceArea({
  children,
  onDark = false
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.45em',
      padding: '0.5em 1em',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--fs-small)',
      background: onDark ? 'rgba(255,255,255,.08)' : 'var(--green-050)',
      color: onDark ? 'var(--white)' : 'var(--green-700)',
      border: `2px solid ${onDark ? 'rgba(141,198,63,.5)' : 'var(--green-400)'}`
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "1em",
    height: "1em",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z",
    fill: "currentColor",
    opacity: ".9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "2.4",
    fill: onDark ? 'var(--ink-900)' : 'var(--green-050)'
  })), children);
}
Object.assign(__ds_scope, { ServiceArea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceArea.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
/**
 * A single service offering: icon in a green disc, title, short description.
 * Pass `icon` as any node (e.g. a Lucide <i data-lucide> or an <svg>).
 */
function ServiceCard({
  icon,
  title,
  children,
  href,
  photo,
  photoAlt
}) {
  // A real photo of the work beats a generic icon: when one is supplied it
  // becomes the card's header (full-bleed, 2:1 — the shape of the crew's
  // before/after shots) and the icon disc is dropped. Cards with no photo yet
  // keep the original icon treatment, so the grid never shows a broken image.
  const media = photo ? /*#__PURE__*/React.createElement("div", {
    style: {
      margin: 'calc(var(--sp-5) * -1) calc(var(--sp-5) * -1) var(--sp-4)',
      borderRadius: 'calc(var(--radius-lg) - var(--border-w)) calc(var(--radius-lg) - var(--border-w)) 0 0',
      overflow: 'hidden',
      background: 'var(--gray-100)',
      aspectRatio: '2 / 1'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: photo,
    alt: photoAlt || title,
    loading: "lazy",
    decoding: "async",
    style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
  })) : null;
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, media, !photo && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      placeItems: 'center',
      width: '3.4rem',
      height: '3.4rem',
      borderRadius: 'var(--radius-md)',
      background: 'var(--green-050)',
      color: 'var(--green-700)',
      border: '2px solid var(--green-400)',
      flex: 'none',
      fontSize: '1.6rem'
    }
  }, icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: photo ? '0 0 0.4rem' : '1rem 0 0.4rem',
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 'var(--fs-h3)',
      textTransform: 'uppercase',
      letterSpacing: '0.01em',
      color: 'var(--ink-900)'
    }
  }, title), children && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text-body)',
      textWrap: 'pretty'
    }
  }, children));
  const style = {
    display: 'block',
    textAlign: 'left',
    textDecoration: 'none',
    background: 'var(--surface-card)',
    border: 'var(--border-w) solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--sp-5)',
    boxShadow: 'var(--shadow-md)',
    transition: 'transform var(--dur) var(--ease), border-color var(--dur) var(--ease)'
  };
  return href ? /*#__PURE__*/React.createElement("a", {
    className: "jep-service-card",
    href: href,
    style: style
  }, inner) : /*#__PURE__*/React.createElement("div", {
    className: "jep-service-card",
    style: style
  }, inner);
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/controls/Badge.jsx
try { (() => {
/** Small status/label pill. */
function Badge({
  children,
  tone = 'brand',
  outline = false
}) {
  const tones = {
    brand: ['var(--green-500)', 'var(--white)', 'var(--green-700)'],
    dark: ['var(--ink-900)', 'var(--white)', 'var(--ink-900)'],
    remove: ['var(--red-500)', 'var(--white)', 'var(--red-500)'],
    choose: ['var(--blue-500)', 'var(--white)', 'var(--blue-500)'],
    neutral: ['var(--gray-100)', 'var(--gray-700)', 'var(--gray-200)'],
    light: ['var(--white)', 'var(--ink-900)', 'var(--white)']
  };
  const [bg, fg, bd] = tones[tone] || tones.brand;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.4em',
      padding: '0.35em 0.85em',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '0.8125rem',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      background: outline ? 'transparent' : bg,
      color: outline ? bd : fg,
      border: `2px solid ${bd}`
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Badge.jsx", error: String((e && e.message) || e) }); }

// components/controls/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Junk En Poy primary action button. Renders an <a> when `href` is set,
 * otherwise a <button>. Chunky, high-contrast, grandparent-friendly hit area.
 */
function Button({
  children,
  variant = 'primary',
  size = 'lg',
  href,
  icon,
  iconRight,
  block = false,
  type = 'button',
  onClick,
  disabled,
  style: styleProp,
  ...rest
}) {
  const pad = {
    sm: '10px 16px',
    md: '13px 22px',
    lg: '17px 30px'
  }[size];
  const fs = {
    sm: '1rem',
    md: '1.125rem',
    lg: '1.3125rem'
  }[size];
  const palette = {
    primary: {
      bg: 'var(--green-500)',
      fg: 'var(--white)',
      bd: 'var(--green-700)'
    },
    dark: {
      bg: 'var(--ink-900)',
      fg: 'var(--white)',
      bd: 'var(--ink-900)'
    },
    outline: {
      bg: 'transparent',
      fg: 'var(--ink-900)',
      bd: 'var(--ink-900)'
    },
    ghost: {
      bg: 'transparent',
      fg: 'var(--green-700)',
      bd: 'transparent'
    }
  }[variant] || {};
  const style = {
    display: block ? 'flex' : 'inline-flex',
    width: block ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.6em',
    padding: pad,
    fontFamily: 'var(--font-body)',
    fontWeight: 800,
    fontSize: fs,
    lineHeight: 1,
    letterSpacing: '0.01em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    color: palette.fg,
    background: palette.bg,
    border: `var(--border-w) solid ${palette.bd}`,
    borderRadius: 'var(--radius-md)',
    opacity: disabled ? 0.5 : 1,
    transition: 'transform var(--dur-fast) var(--ease), filter var(--dur) var(--ease)',
    WebkitTapHighlightColor: 'transparent',
    ...styleProp
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: "jep-btn",
    style: style,
    href: href,
    type: href ? undefined : type,
    onClick: onClick,
    disabled: href ? undefined : disabled
  }, rest), icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Button.jsx", error: String((e && e.message) || e) }); }

// components/controls/PhoneButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Inline phone glyph (currentColor) — no icon-font dependency. */
function PhoneGlyph({
  size = '1.4em'
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    style: {
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6.5 3.5c.6 0 1.1.4 1.3 1l1 3.1c.2.6 0 1.2-.5 1.6l-1.3 1a12 12 0 0 0 5.3 5.3l1-1.3c.4-.5 1-.7 1.6-.5l3.1 1c.6.2 1 .7 1 1.3v3c0 .9-.7 1.6-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5h1.5Z",
    fill: "currentColor"
  }));
}

/** Inline chat/SMS glyph (currentColor). */
function TextGlyph({
  size = '1.4em'
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    style: {
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-4 3.5V17H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.1",
    fill: "var(--ink-900)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10.5",
    r: "1.1",
    fill: "var(--ink-900)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "15.5",
    cy: "10.5",
    r: "1.1",
    fill: "var(--ink-900)"
  }));
}
const DEFAULT_SMS = "Hi Junk En Poy! I'd like a free estimate. Here's what I need hauled away: ";

/**
 * THE primary conversion action for the site. Two modes:
 *  - mode="call" → tel: link (default)
 *  - mode="text" → sms: link with a prefilled draft; opens the phone's
 *    default messaging app so the customer can attach a photo and hit send.
 * The `sms:${digits}?&body=` form works on both iOS and Android.
 */
function PhoneButton({
  phone = '970-485-8701',
  mode = 'call',
  message = DEFAULT_SMS,
  label,
  variant = 'primary',
  block = true,
  ...rest
}) {
  let digits = String(phone).replace(/[^0-9+]/g, '');
  if (!digits.startsWith('+')) digits = '+1' + digits.replace(/^1/, '');
  const isText = mode === 'text';
  const href = isText ? `sms:${digits}?&body=${encodeURIComponent(message)}` : `tel:${digits}`;
  const shownLabel = label || (isText ? 'Tap to Text' : 'Tap to Call');
  const skins = {
    primary: {
      bg: 'var(--green-500)',
      border: 'var(--green-700)',
      fg: 'var(--white)',
      circleBg: 'var(--ink-900)',
      circleFg: 'var(--green-400)'
    },
    dark: {
      bg: 'var(--ink-900)',
      border: 'var(--ink-900)',
      fg: 'var(--white)',
      circleBg: 'var(--green-500)',
      circleFg: 'var(--white)'
    },
    outline: {
      bg: 'transparent',
      border: 'var(--white)',
      fg: 'var(--white)',
      circleBg: 'rgba(255,255,255,.15)',
      circleFg: 'var(--white)'
    }
  };
  const s = skins[variant] || skins.primary;
  return /*#__PURE__*/React.createElement("a", _extends({
    className: "jep-phone-btn",
    href: href,
    style: {
      display: block ? 'flex' : 'inline-flex',
      width: block ? '100%' : undefined,
      alignItems: 'center',
      gap: '0.75rem',
      textDecoration: 'none',
      padding: '16px 24px',
      borderRadius: 'var(--radius-lg)',
      background: s.bg,
      color: s.fg,
      border: `var(--border-w-thick) solid ${s.border}`,
      transition: 'transform var(--dur-fast) var(--ease)'
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      placeItems: 'center',
      width: '2.6em',
      height: '2.6em',
      borderRadius: '50%',
      background: s.circleBg,
      color: s.circleFg,
      flex: 'none'
    }
  }, isText ? /*#__PURE__*/React.createElement(TextGlyph, null) : /*#__PURE__*/React.createElement(PhoneGlyph, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '0.9375rem',
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      opacity: 0.85
    }
  }, shownLabel), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '1.9rem',
      letterSpacing: '0.01em'
    }
  }, phone)));
}
Object.assign(__ds_scope, { PhoneButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/PhoneButton.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
const NS = window.JunkEnPoyDesignSystem_03f858;
const {
  SectionHeading,
  PhoneButton,
  CheckItem
} = NS;
window.KIT = window.KIT || {};

/** Contact = call or text. No forms — one tap to a real person. */
function Contact() {
  return /*#__PURE__*/React.createElement("section", {
    id: "contact",
    style: {
      background: 'var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-narrow)',
      margin: '0 auto',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    onDark: true,
    align: "center",
    eyebrow: "Get Started",
    title: "Call or text for a free estimate",
    lead: "Text a photo of your junk and we'll send a price back. Same-day replies."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 460,
      margin: '2.25rem auto 0',
      display: 'grid',
      gap: '1rem'
    }
  }, /*#__PURE__*/React.createElement(PhoneButton, {
    mode: "call"
  }), /*#__PURE__*/React.createElement(PhoneButton, {
    mode: "text",
    variant: "outline"
  }))));
}
window.KIT.Contact = Contact;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
const NS = window.JunkEnPoyDesignSystem_03f858;
const {
  Logo,
  Wordmark
} = NS;
const AF = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};
function Footer() {
  const social = [['Facebook', 'https://www.facebook.com/share/1B4aPGw6PC', 'M13.5 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.3 1.4-1.3H16V5.6c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2.2H8.2V14h2.4v7h2.9Z'], ['Instagram', 'https://www.instagram.com/junk.en.poy', 'M12 8.9A3.1 3.1 0 1 0 12 15a3.1 3.1 0 0 0 0-6.1Zm0 5.1A2 2 0 1 1 12 10a2 2 0 0 1 0 4Zm3.2-5.2a.72.72 0 1 1-1.45 0 .72.72 0 0 1 1.45 0ZM17 8.9c0-1-.3-1.9-1-2.6-.7-.7-1.6-1-2.6-1-1 0-3.8-.1-4.8 0-1 0-1.9.3-2.6 1-.7.7-1 1.6-1 2.6 0 1-.1 3.8 0 4.8 0 1 .3 1.9 1 2.6.7.7 1.6 1 2.6 1 1 .1 3.8.1 4.8 0 1 0 1.9-.3 2.6-1 .7-.7 1-1.6 1-2.6.1-1 .1-3.8 0-4.8Zm-1.3 5.9c-.2.5-.6.9-1.1 1.1-.7.3-2.5.2-3.6.2s-2.8.1-3.6-.2c-.5-.2-.9-.6-1.1-1.1-.3-.8-.2-2.5-.2-3.6s-.1-2.8.2-3.6c.2-.5.6-.9 1.1-1.1.8-.3 2.5-.2 3.6-.2s2.8-.1 3.6.2c.5.2.9.6 1.1 1.1.3.8.2 2.5.2 3.6s.1 2.8-.2 3.6Z']];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ink-900)',
      borderTop: '3px solid var(--green-500)',
      color: 'rgba(255,255,255,.75)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '3rem var(--gutter)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: '2rem'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      color: '#fff',
      textTransform: 'uppercase',
      fontSize: '1.1rem',
      margin: '0 0 .75rem'
    }
  }, "Contact"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '.25rem 0'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:9704858701",
    style: {
      color: 'var(--green-400)',
      fontWeight: 700,
      fontSize: '1.25rem'
    }
  }, "970-485-8701")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '.25rem 0'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "mailto:junkenpoy@gmail.com",
    style: {
      color: '#fff'
    }
  }, "junkenpoy@gmail.com")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '.75rem 0 0'
    }
  }, "Serving Breckenridge, Frisco, Silverthorne, Dillon, Keystone & Blue River.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      color: '#fff',
      textTransform: 'uppercase',
      fontSize: '1.1rem',
      margin: '0 0 .75rem'
    }
  }, "Follow"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '.75rem'
    }
  }, social.map(([name, url, d]) => /*#__PURE__*/React.createElement("a", {
    key: name,
    href: url,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": name,
    style: {
      display: 'grid',
      placeItems: 'center',
      width: 44,
      height: 44,
      borderRadius: '50%',
      background: 'rgba(255,255,255,.08)',
      color: '#fff',
      border: '2px solid rgba(157,191,59,.4)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: d
  }))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,.12)',
      padding: '1.25rem var(--gutter)',
      textAlign: 'center',
      fontSize: '.9375rem'
    }
  }, "\xA9 ", new Date().getFullYear(), " Junk En Poy LLC \xB7 Summit County, Colorado"));
}
window.KIT.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
const {
  useState,
  useEffect
} = React;
const NS = window.JunkEnPoyDesignSystem_03f858;
const {
  Button
} = NS;
const ASSET = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};

/* Transparent over the hero (which carries the big logo); solid + logo after scrolling. */
function Header({
  onNav
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, {
      passive: true
    });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const links = [['Services', 'services'], ['About', 'owners'], ['Results', 'results'], ['Areas', 'areas'], ['Contact', 'contact']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: scrolled ? 'var(--ink-900)' : 'transparent',
      borderBottom: scrolled ? '3px solid var(--green-500)' : '3px solid transparent',
      transition: 'background .25s ease, border-color .25s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '10px var(--gutter)',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      minHeight: 56
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    onClick: e => {
      e.preventDefault();
      onNav('top');
    },
    "aria-label": "Back to top",
    style: {
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      opacity: scrolled ? 1 : 0,
      pointerEvents: scrolled ? 'auto' : 'none',
      transition: 'opacity .25s ease'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: R().logoTitle || `${ASSET}/logo-title.png`,
    alt: "Junk En Poy",
    style: {
      height: 'clamp(34px,6vw,44px)',
      width: 'auto',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: '1.5rem',
      alignItems: 'center'
    },
    className: "jep-nav"
  }, links.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: `#${id}`,
    onClick: e => {
      e.preventDefault();
      onNav(id);
    },
    style: {
      color: '#fff',
      fontWeight: 700,
      fontSize: '1.0625rem',
      textDecoration: 'none',
      textTransform: 'uppercase',
      letterSpacing: '.04em',
      textShadow: scrolled ? 'none' : '0 1px 6px rgba(0,0,0,.6)'
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "jep-header-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md",
    onClick: () => onNav('contact')
  }, "Free Estimate"))));
}
window.KIT.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
const NS = window.JunkEnPoyDesignSystem_03f858;
const {
  PhoneButton
} = NS;
const A = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};

/* Hero = the flyer's layout: JUNK EN POY logo, the three hands, the quote — stacked over the truck+mountains photo. */
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      position: 'relative',
      background: 'var(--ink-900)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: R().heroTruckMtn || `${A}/hero-truck-mountains.jpg`,
    alt: "Junk En Poy truck and loaded trailer in front of the Summit County mountains",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center 72%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg,rgba(16,17,16,.72) 0%,rgba(16,17,16,.38) 30%,rgba(16,17,16,.18) 55%,rgba(16,17,16,.72) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: 'calc(66px + clamp(1.5rem,4vw,3rem)) var(--gutter) clamp(3rem,7vw,5.5rem)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: R().logoTitle || `${A}/logo-title.png`,
    alt: "Junk En Poy",
    style: {
      width: 'min(520px,86%)',
      height: 'auto',
      filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.55))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'clamp(1.5rem,5vw,3rem)',
      marginTop: '1.1rem'
    },
    "aria-label": "Rock, paper, scissors"
  }, /*#__PURE__*/React.createElement("img", {
    src: R().handRock || `${A}/hand-rock.png`,
    alt: "",
    style: {
      height: 'clamp(38px,6vw,54px)',
      width: 'auto',
      filter: 'invert(1) drop-shadow(0 2px 6px rgba(0,0,0,.5))'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: R().handPaper || `${A}/hand-paper.png`,
    alt: "",
    style: {
      height: 'clamp(38px,6vw,54px)',
      width: 'auto',
      filter: 'invert(1) drop-shadow(0 2px 6px rgba(0,0,0,.5))'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: R().handScissors || `${A}/hand-scissors.png`,
    alt: "",
    style: {
      height: 'clamp(38px,6vw,54px)',
      width: 'auto',
      filter: 'invert(1) drop-shadow(0 2px 6px rgba(0,0,0,.5))'
    }
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 'clamp(1.5rem,4vw,2.5rem) 0 0',
      maxWidth: '24ch',
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 'clamp(1.7rem,4.2vw,3.1rem)',
      lineHeight: 'var(--lh-tight)',
      color: '#fff',
      letterSpacing: '.01em',
      textWrap: 'balance',
      textShadow: '0 2px 12px rgba(0,0,0,.75), 0 0 40px rgba(0,0,0,.5)'
    }
  }, "A cleaner community starts with responsible disposal"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '46ch',
      margin: '.9rem 0 0',
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-body)',
      color: 'rgba(255,255,255,.95)',
      textWrap: 'balance',
      textShadow: '0 1px 8px rgba(0,0,0,.8)'
    }
  }, "Locally-owned junk removal service proudly serving Summit County"), /*#__PURE__*/React.createElement("div", {
    className: "jep-hero-cta",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '1rem',
      marginTop: 'clamp(9rem,26vw,15rem)',
      width: '100%',
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 300px',
      minWidth: 280,
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement(PhoneButton, {
    mode: "call"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 300px',
      minWidth: 280,
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement(PhoneButton, {
    mode: "text",
    variant: "outline"
  })))));
}
window.KIT.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Sections.jsx
try { (() => {
const NS = window.JunkEnPoyDesignSystem_03f858;
const {
  SectionHeading,
  ServiceCard,
  CheckItem,
  Badge,
  ServiceArea,
  BeforeAfter
} = NS;
const A2 = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};
const Ic = ({
  n
}) => /*#__PURE__*/React.createElement("i", {
  "data-lucide": n
});
const Wrap = ({
  children,
  bg,
  id
}) => /*#__PURE__*/React.createElement("section", {
  id: id,
  style: {
    background: bg || 'var(--white)'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container)',
    margin: '0 auto',
    padding: 'var(--section-y) var(--gutter)'
  }
}, children));
function Services() {
  const items = [['sofa', 'Furniture Removal', 'Couches, dressers, tables — any room, any size'], ['washing-machine', 'Appliance Removal', 'Fridges, washers, dryers, water heaters'], ['bed-double', 'Mattresses', 'Old mattresses and box springs'], ['warehouse', 'Garage & Household Junk', 'Clutter, boxes, and everything in between'], ['trees', 'Yard Debris', 'Branches, brush, and outdoor cleanup'], ['construction', 'Construction Debris', 'Remodel leftovers, drywall, lumber, and more'], ['bath', 'Hot Tubs', 'We break down and remove old hot tubs'], ['building-2', 'Property Cleanouts', 'Apartment, rental, estate & eviction cleanouts']];
  return /*#__PURE__*/React.createElement(Wrap, {
    id: "services",
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "What We Remove",
    title: "If it's junk, we haul it",
    align: "center",
    lead: "Send us a photo and we'll do all the loading, hauling, and responsible disposal."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))',
      gap: '1.25rem',
      marginTop: '2.5rem'
    }
  }, items.map(([ic, t, d]) => /*#__PURE__*/React.createElement(ServiceCard, {
    key: t,
    icon: /*#__PURE__*/React.createElement(Ic, {
      n: ic
    }),
    title: t
  }, d))));
}
function WhyUs() {
  const points = ['Locally-owned & operated', 'Free estimates', 'Fast & reliable service', 'We do all the loading', 'Fully insured', 'Fair, up-front pricing'];
  return /*#__PURE__*/React.createElement(Wrap, {
    id: "why",
    bg: "var(--ink-900)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
      gap: '2.5rem',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    onDark: true,
    eyebrow: "Why Choose Us",
    title: "Neighbors you can count on",
    lead: "A cleaner community starts with responsible disposal. We keep Summit County's mountains and neighborhoods clean."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: '1rem'
    }
  }, points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '.7em'
    }
  }, /*#__PURE__*/React.createElement(CheckItem, {
    size: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff'
    }
  }, p)))))));
}
function Results() {
  return /*#__PURE__*/React.createElement(Wrap, {
    id: "results"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Before & After",
    title: "See the difference",
    align: "center",
    lead: "Real jobs completed, usually same week."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
      gap: '1.5rem',
      marginTop: '2.5rem'
    }
  }, /*#__PURE__*/React.createElement(BeforeAfter, {
    before: R().baGarageB || `${A2}/before-after-garage-before.jpg`,
    after: R().baGarageA || `${A2}/before-after-garage-after.jpg`
  }), /*#__PURE__*/React.createElement(BeforeAfter, {
    before: R().baYardB || `${A2}/before-after-yard-before.jpg`,
    after: R().baYardA || `${A2}/before-after-yard-after.jpg`
  })));
}
function Areas() {
  const towns = ['Breckenridge', 'Frisco', 'Silverthorne', 'Dillon', 'Keystone', 'Blue River'];
  return /*#__PURE__*/React.createElement(Wrap, {
    id: "areas",
    bg: "var(--paper)"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Proudly Serving",
    title: "Summit County, Colorado",
    align: "center"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      gap: '1.5rem',
      margin: '1.25rem 0 0.25rem'
    },
    "aria-hidden": "true"
  }, [['handRock', 'hand-rock.png', '#3A3A38'], ['handPaper', 'hand-paper.png', '#3A3A38'], ['handScissors', 'hand-scissors.png', '#3A3A38']].map(([id, file, color]) => {
    const url = R()[id] || `${A2}/${file}`;
    return /*#__PURE__*/React.createElement("span", {
      key: id,
      style: {
        display: 'block',
        width: 52,
        height: 52,
        background: color,
        WebkitMaskImage: `url(${url})`,
        maskImage: `url(${url})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain'
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '.75rem',
      justifyContent: 'center',
      marginTop: '2rem'
    }
  }, towns.map(t => /*#__PURE__*/React.createElement(ServiceArea, {
    key: t
  }, t))));
}
function Owners() {
  const [zoom, setZoom] = React.useState(null);
  const photos = [['ownerSunset', 'owner-trailer-sunset.jpg', 'On the job at sunset with a full load'], ['ownersSelfie', 'owners-selfie.jpg', 'The owners with the Junk En Poy truck'], ['truckSummit', 'truck-summit-county.jpg', 'Loaded trailer in front of the Summit County peaks'], ['ownersPortrait', 'owners-portrait.jpg', 'The owners of Junk En Poy standing by their truck and trailer in Summit County']];
  const src = ([id, file]) => R()[id] || `${A2}/${file}`;
  return /*#__PURE__*/React.createElement(Wrap, {
    id: "owners"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
      gap: '2.5rem',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '.75rem'
    }
  }, photos.map((p, i) => /*#__PURE__*/React.createElement("img", {
    key: p[0],
    src: src(p),
    alt: p[2],
    onClick: () => setZoom(p),
    style: {
      width: '100%',
      aspectRatio: i === 0 ? '16/9' : '1/1',
      objectFit: 'cover',
      objectPosition: i === 0 ? 'center 35%' : 'center',
      gridColumn: i === 0 ? '1/-1' : 'auto',
      borderRadius: 'var(--radius-md)',
      border: '2px solid var(--ink-900)',
      display: 'block',
      cursor: 'zoom-in'
    }
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Meet Your Local Haulers",
    title: "Real neighbors, not a franchise",
    lead: "We're a family-run team based right here in Summit County. When you call or text, you're talking to the same people who show up, do the heavy lifting, and haul it away \u2014 clean, friendly, and on time."
  }))), zoom && /*#__PURE__*/React.createElement("div", {
    onClick: () => setZoom(null),
    role: "dialog",
    "aria-label": zoom[2],
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      background: 'rgba(16,17,16,.9)',
      display: 'grid',
      placeItems: 'center',
      cursor: 'zoom-out',
      padding: '2rem'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src(zoom),
    alt: zoom[2],
    style: {
      maxWidth: '94vw',
      maxHeight: '90vh',
      borderRadius: 'var(--radius-md)',
      border: '3px solid var(--green-500)',
      boxShadow: '0 20px 60px rgba(0,0,0,.6)'
    }
  })));
}
Object.assign(window.KIT, {
  Services,
  WhyUs,
  Owners,
  Results,
  Areas
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Site.jsx
try { (() => {
const NS = window.JunkEnPoyDesignSystem_03f858;
const K = window.KIT;
function Site() {
  const onNav = id => {
    if (id === 'top') return window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    const el = document.getElementById(id);
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 68,
      behavior: 'smooth'
    });
  };
  React.useEffect(() => {
    const t = setTimeout(() => window.lucide && window.lucide.createIcons(), 60);
    return () => clearTimeout(t);
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(K.Header, {
    onNav: onNav
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(K.Hero, {
    onNav: onNav
  }), /*#__PURE__*/React.createElement(K.Services, null), /*#__PURE__*/React.createElement(K.WhyUs, null), /*#__PURE__*/React.createElement(K.Owners, null), /*#__PURE__*/React.createElement(K.Results, null), /*#__PURE__*/React.createElement(K.Areas, null), /*#__PURE__*/React.createElement(K.Contact, null)), /*#__PURE__*/React.createElement(K.Footer, null), /*#__PURE__*/React.createElement("div", {
    className: "jep-callbar",
    style: {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 90,
      display: 'none',
      borderTop: '3px solid var(--green-700)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:+19704858701",
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '.5rem',
      padding: '14px',
      background: 'var(--green-500)',
      color: '#fff',
      textDecoration: 'none',
      fontFamily: 'var(--font-display)',
      fontSize: '1.35rem',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "phone"
  }), " Call"), /*#__PURE__*/React.createElement("a", {
    href: `sms:+19704858701?&body=${encodeURIComponent("Hi Junk En Poy! I'd like a free estimate. Here's what I need hauled away: ")}`,
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '.5rem',
      padding: '14px',
      background: 'var(--ink-900)',
      color: '#fff',
      textDecoration: 'none',
      fontFamily: 'var(--font-display)',
      fontSize: '1.35rem',
      textTransform: 'uppercase',
      borderLeft: '2px solid var(--green-500)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "message-square"
  }), " Text")));
}
window.KIT.Site = Site;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Site.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.BeforeAfter = __ds_scope.BeforeAfter;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.CheckItem = __ds_scope.CheckItem;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.ServiceArea = __ds_scope.ServiceArea;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.PhoneButton = __ds_scope.PhoneButton;

})();
