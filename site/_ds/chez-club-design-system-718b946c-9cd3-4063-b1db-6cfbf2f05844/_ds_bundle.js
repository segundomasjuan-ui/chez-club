/* @ds-bundle: {"format":4,"namespace":"ChezClubDesignSystem_718b94","components":[{"name":"Divider","sourcePath":"components/brand/Divider.jsx"},{"name":"Frame","sourcePath":"components/brand/Frame.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Ornament","sourcePath":"components/brand/Ornament.jsx"},{"name":"Pattern","sourcePath":"components/brand/Pattern.jsx"},{"name":"Texture","sourcePath":"components/brand/Texture.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"EventCard","sourcePath":"components/content/EventCard.jsx"},{"name":"EventDate","sourcePath":"components/content/EventDate.jsx"},{"name":"EventRow","sourcePath":"components/content/EventRow.jsx"},{"name":"PhotoPlaceholder","sourcePath":"components/content/PhotoPlaceholder.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"ICON_NAMES","sourcePath":"components/core/Icon.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Stepper","sourcePath":"components/forms/Stepper.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/brand/Divider.jsx":"3916c45b2cb2","components/brand/Frame.jsx":"c456c8c5585c","components/brand/Logo.jsx":"47c0e2238444","components/brand/Ornament.jsx":"788788018d9d","components/brand/Pattern.jsx":"f93d2d74ea94","components/brand/Texture.jsx":"a6c2371bac9e","components/content/Card.jsx":"bfe53ddfd9d4","components/content/EventCard.jsx":"4d0617cb37b1","components/content/EventDate.jsx":"a68f7fac3ece","components/content/EventRow.jsx":"c6a8beacc93c","components/content/PhotoPlaceholder.jsx":"43bacb2263cd","components/core/Badge.jsx":"26e601baf7f8","components/core/Button.jsx":"bd9722020118","components/core/Icon.jsx":"91bc3c7b86f1","components/core/IconButton.jsx":"2291a3ec23d7","components/core/Tag.jsx":"8a0755611c6c","components/feedback/Dialog.jsx":"dad87402562a","components/feedback/Toast.jsx":"2d19a0e7c591","components/feedback/Tooltip.jsx":"97dd6ddc5f6c","components/forms/Checkbox.jsx":"20c745f67d2e","components/forms/Radio.jsx":"6dfceb4e7517","components/forms/Select.jsx":"fa74e6369c89","components/forms/Stepper.jsx":"55238425159c","components/forms/Switch.jsx":"4f02335bab13","components/forms/TextField.jsx":"a101c6703f86","components/navigation/NavBar.jsx":"1a21eff32dca","components/navigation/Tabs.jsx":"7dfd11e4398b","ui_kits/web/AgendaScreen.jsx":"0d55da640f6e","ui_kits/web/App.jsx":"bce625e2d985","ui_kits/web/EventScreen.jsx":"0e9167a885d6","ui_kits/web/HomeScreen.jsx":"8a0106f31783","ui_kits/web/ReservationScreen.jsx":"65824af21098","ui_kits/web/Site.jsx":"57d6657677a1","ui_kits/web/data.js":"1b5ff5345017"},"inlinedExternals":[],"unexposedExports":[{"name":"formatEventDate","sourcePath":"components/content/EventDate.jsx"},{"name":"toDate","sourcePath":"components/content/EventDate.jsx"}]} */

(() => {

const __ds_ns = (window.ChezClubDesignSystem_718b94 = window.ChezClubDesignSystem_718b94 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ON_DARK = ['champagne', 'crudo-lino'];
const ON_LIGHT = ['cereza'];
function Logo({
  variant = 'chezclub',
  on = 'dark',
  color,
  height = 48,
  clearSpace = false,
  className = '',
  style,
  ...rest
}) {
  const c = color || (on === 'light' ? 'cereza' : 'champagne');
  const allowed = on === 'light' ? ON_LIGHT : ON_DARK;
  if (!allowed.includes(c) && typeof console !== 'undefined') {
    console.warn(`[Chez Club] Logo color "${c}" no está aprobado sobre fondo ${on === 'light' ? 'Blanco perlado' : 'Bordo terciopelo'}. Aprobados: ${allowed.join(', ')}.`);
  }
  const pad = clearSpace ? Math.round(height * 0.26) : 0;
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": "Chez Club",
    className: `cc-asset cc-logo-${variant}-${c} ${className}`.trim(),
    style: {
      display: 'inline-block',
      height,
      padding: pad,
      boxSizing: 'content-box',
      backgroundOrigin: 'content-box',
      backgroundClip: 'content-box',
      flex: 'none',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/Ornament.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Ornament({
  name = 'corazon',
  color = 'champagne',
  width = 120,
  label,
  className = '',
  style,
  ...rest
}) {
  const a11y = label ? {
    role: 'img',
    'aria-label': label
  } : {
    'aria-hidden': true
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `cc-asset cc-heart-${color} ${className}`.trim(),
    "data-ornament": name,
    style: {
      display: 'inline-block',
      width,
      flex: 'none',
      ...style
    }
  }, a11y, rest));
}
Object.assign(__ds_scope, { Ornament });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Ornament.jsx", error: String((e && e.message) || e) }); }

// components/brand/Divider.jsx
try { (() => {
function Divider({
  variant = 'single',
  color,
  ornamentColor = 'champagne',
  ornamentWidth = 56,
  spacing = 32,
  className = '',
  style
}) {
  const c = color || (variant === 'single' ? 'var(--border-subtle)' : 'var(--border-strong)');
  const wrap = {
    margin: `${spacing}px 0`,
    ...style
  };
  if (variant === 'ornament') {
    const rule = {
      flex: 1,
      height: 0,
      borderTop: `1px solid ${c}`
    };
    return /*#__PURE__*/React.createElement("div", {
      role: "separator",
      className: ('cc-divider ' + className).trim(),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        ...wrap
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: rule
    }), /*#__PURE__*/React.createElement(__ds_scope.Ornament, {
      color: ornamentColor,
      width: ornamentWidth
    }), /*#__PURE__*/React.createElement("span", {
      style: rule
    }));
  }
  if (variant === 'double') {
    return /*#__PURE__*/React.createElement("div", {
      role: "separator",
      className: ('cc-divider ' + className).trim(),
      style: {
        height: 3,
        borderTop: `1px solid ${c}`,
        borderBottom: `1px solid ${c}`,
        ...wrap
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    role: "separator",
    className: ('cc-divider ' + className).trim(),
    style: {
      height: 0,
      borderTop: `1px solid ${c}`,
      ...wrap
    }
  });
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Divider.jsx", error: String((e && e.message) || e) }); }

// components/brand/Frame.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Frame({
  double = true,
  gap = 5,
  color = 'var(--border-strong)',
  padding = 40,
  ornament,
  ornamentWidth = 64,
  ornamentBg = 'var(--surface-page)',
  children,
  className = '',
  style,
  innerStyle,
  ...rest
}) {
  const line = `1px solid ${color}`;
  const orn = ornament ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: 'translate(-50%,-50%)',
      padding: '0 14px',
      background: ornamentBg,
      lineHeight: 0,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Ornament, {
    color: typeof ornament === 'string' ? ornament : 'champagne',
    width: ornamentWidth
  })) : null;
  if (!double) {
    return /*#__PURE__*/React.createElement("div", _extends({
      className: ('cc-frame ' + className).trim(),
      style: {
        position: 'relative',
        border: line,
        padding,
        boxSizing: 'border-box',
        ...style
      }
    }, rest), orn, children);
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ('cc-frame ' + className).trim(),
    style: {
      position: 'relative',
      border: line,
      padding: gap,
      boxSizing: 'border-box',
      ...style
    }
  }, rest), orn, /*#__PURE__*/React.createElement("div", {
    style: {
      border: line,
      padding,
      boxSizing: 'border-box',
      height: '100%',
      ...innerStyle
    }
  }, children));
}
Object.assign(__ds_scope, { Frame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Frame.jsx", error: String((e && e.message) || e) }); }

// components/brand/Pattern.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TILEABLE = [3, 4, 5];
const MASKS = {
  none: undefined,
  center: 'radial-gradient(ellipse 72% 66% at 50% 50%, transparent 0%, transparent 52%, #000 94%)',
  bottom: 'linear-gradient(180deg, #000 0%, rgba(0,0,0,.6) 45%, transparent 100%)',
  top: 'linear-gradient(0deg, #000 0%, rgba(0,0,0,.6) 45%, transparent 100%)'
};
function Pattern({
  trama = 3,
  color = 'champagne',
  mode,
  opacity = 0.16,
  tileSize,
  mask = 'none',
  as = 'div',
  children,
  className = '',
  style,
  ...rest
}) {
  let m = mode || (trama === 2 ? 'contain' : trama === 1 ? 'cover' : 'tile');
  if (m === 'tile' && !TILEABLE.includes(trama)) m = 'cover';
  const layerClass = m === 'tile' ? `cc-tile-${trama}-${color}` : `cc-trama-${trama}-${color}`;
  const maskImage = MASKS[mask];
  const layer = {
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    pointerEvents: 'none',
    opacity,
    ...(m === 'contain' ? {
      backgroundSize: 'contain'
    } : null),
    ...(tileSize ? {
      '--cc-tile-size': tileSize + 'px'
    } : null),
    ...(maskImage ? {
      WebkitMaskImage: maskImage,
      maskImage
    } : null)
  };
  const El = as;
  return /*#__PURE__*/React.createElement(El, _extends({
    className: ('cc-pattern ' + className).trim(),
    style: {
      position: 'relative',
      isolation: 'isolate',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    className: layerClass,
    style: layer
  }), children);
}
Object.assign(__ds_scope, { Pattern });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Pattern.jsx", error: String((e && e.message) || e) }); }

// components/brand/Texture.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Texture({
  texture = 1,
  scrim = 0,
  as = 'div',
  children,
  className = '',
  style,
  ...rest
}) {
  const El = as;
  return /*#__PURE__*/React.createElement(El, _extends({
    className: (`cc-texture-${texture} ` + className).trim(),
    style: {
      position: 'relative',
      isolation: 'isolate',
      ...style
    }
  }, rest), scrim ? /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      background: 'var(--color-velvet-night)',
      opacity: scrim,
      pointerEvents: 'none'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Texture });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Texture.jsx", error: String((e && e.message) || e) }); }

// components/content/EventDate.jsx
try { (() => {
const WD = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const WD_LONG = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MO = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MO_LONG = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function toDate(date) {
  if (!date) return null;
  if (date instanceof Date) return date;
  return new Date(String(date).length <= 10 ? date + 'T12:00:00' : date);
}

/** "Vie 14 nov · 23:30 h" (short) or "Viernes 14 de noviembre · 23:30 h" (long). */
function formatEventDate(date, time, long = false) {
  const d = toDate(date);
  if (!d) return time ? `${time} h` : '';
  const base = long ? `${WD_LONG[d.getDay()]} ${d.getDate()} de ${MO_LONG[d.getMonth()]}` : `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`;
  return time ? `${base} · ${time} h` : base;
}
function EventDate({
  date,
  weekday,
  day,
  month,
  size = 'md',
  framed = false,
  layout = 'stack',
  className = '',
  style
}) {
  const d = toDate(date);
  const wd = weekday ?? (d ? WD[d.getDay()] : '');
  const dd = day ?? (d ? d.getDate() : '');
  const mo = month ?? (d ? MO[d.getMonth()] : '');
  const cls = ['cc-edate', size === 'lg' && 'cc-edate--lg', framed && 'cc-edate--framed', layout === 'inline' && 'cc-edate--inline', className].filter(Boolean).join(' ');
  const label = d ? formatEventDate(d, null, true) : `${wd} ${dd} ${mo}`;
  return /*#__PURE__*/React.createElement("time", {
    className: cls,
    style: style,
    dateTime: d ? d.toISOString().slice(0, 10) : undefined,
    "aria-label": label
  }, /*#__PURE__*/React.createElement("span", {
    className: "cc-edate__wd",
    "aria-hidden": "true"
  }, wd), /*#__PURE__*/React.createElement("span", {
    className: "cc-edate__day",
    "aria-hidden": "true"
  }, dd), /*#__PURE__*/React.createElement("span", {
    className: "cc-edate__mo",
    "aria-hidden": "true"
  }, mo));
}
Object.assign(__ds_scope, { toDate, formatEventDate, EventDate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EventDate.jsx", error: String((e && e.message) || e) }); }

// components/content/PhotoPlaceholder.jsx
try { (() => {
function PhotoPlaceholder({
  label = 'Fotografía',
  description,
  ratio,
  patternColor = 'champagne',
  className = '',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ('cc-photo ' + className).trim(),
    style: {
      ...(ratio ? {
        aspectRatio: ratio,
        height: 'auto'
      } : null),
      ...style
    },
    role: "img",
    "aria-label": description ? `${label}: ${description}` : label
  }, /*#__PURE__*/React.createElement("div", {
    className: `cc-photo__layer cc-tile-3-${patternColor}`,
    "aria-hidden": "true",
    style: {
      '--cc-tile-size': '150px'
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "cc-photo__label"
  }, label), description ? /*#__PURE__*/React.createElement("span", {
    className: "cc-photo__desc"
  }, description) : null);
}
Object.assign(__ds_scope, { PhotoPlaceholder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PhotoPlaceholder.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  variant = 'outline',
  media,
  mediaRatio = '4/5',
  placeholder,
  eyebrow,
  title,
  children,
  footer,
  href,
  onClick,
  className = '',
  style,
  ...rest
}) {
  const interactive = !!(href || onClick);
  const El = href ? 'a' : 'div';
  const cls = ['cc-card', variant !== 'outline' && `cc-card--${variant}`, interactive && 'cc-card--interactive', className].filter(Boolean).join(' ');
  let mediaEl = null;
  if (media || placeholder) {
    const inner = typeof media === 'string' ? /*#__PURE__*/React.createElement("img", {
      src: media,
      alt: ""
    }) : media || /*#__PURE__*/React.createElement(__ds_scope.PhotoPlaceholder, {
      description: typeof placeholder === 'string' ? placeholder : undefined
    });
    mediaEl = /*#__PURE__*/React.createElement("div", {
      className: "cc-card__media",
      style: {
        aspectRatio: mediaRatio
      }
    }, inner);
  }
  return /*#__PURE__*/React.createElement(El, _extends({
    className: cls,
    style: style,
    href: href,
    onClick: onClick,
    tabIndex: onClick && !href ? 0 : undefined
  }, rest), mediaEl, eyebrow || title || children ? /*#__PURE__*/React.createElement("div", {
    className: "cc-card__body"
  }, eyebrow ? /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    className: "cc-card__title"
  }, title) : null, children ? /*#__PURE__*/React.createElement("div", {
    className: "cc-card__text"
  }, children) : null) : null, footer ? /*#__PURE__*/React.createElement("div", {
    className: "cc-card__footer"
  }, footer) : null);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Badge({
  children,
  tone = 'default',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['cc-badge', `cc-badge--${tone}`, className].filter(Boolean).join(' ')
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Lucide icons (ISC) v0.460 — copied from lucide-static into assets/icons/*.svg.
// Substitute for a brand icon set (the manual defines none): linear, simple, discreet.
const ICONS = {
  "chevron-down": [["path", {
    "d": "m6 9 6 6 6-6"
  }]],
  "chevron-up": [["path", {
    "d": "m18 15-6-6-6 6"
  }]],
  "chevron-left": [["path", {
    "d": "m15 18-6-6 6-6"
  }]],
  "chevron-right": [["path", {
    "d": "m9 18 6-6-6-6"
  }]],
  "arrow-right": [["path", {
    "d": "M5 12h14"
  }], ["path", {
    "d": "m12 5 7 7-7 7"
  }]],
  "arrow-left": [["path", {
    "d": "m12 19-7-7 7-7"
  }], ["path", {
    "d": "M19 12H5"
  }]],
  "arrow-up-right": [["path", {
    "d": "M7 7h10v10"
  }], ["path", {
    "d": "M7 17 17 7"
  }]],
  "check": [["path", {
    "d": "M20 6 9 17l-5-5"
  }]],
  "x": [["path", {
    "d": "M18 6 6 18"
  }], ["path", {
    "d": "m6 6 12 12"
  }]],
  "plus": [["path", {
    "d": "M5 12h14"
  }], ["path", {
    "d": "M12 5v14"
  }]],
  "minus": [["path", {
    "d": "M5 12h14"
  }]],
  "menu": [["line", {
    "x1": "4",
    "x2": "20",
    "y1": "12",
    "y2": "12"
  }], ["line", {
    "x1": "4",
    "x2": "20",
    "y1": "6",
    "y2": "6"
  }], ["line", {
    "x1": "4",
    "x2": "20",
    "y1": "18",
    "y2": "18"
  }]],
  "search": [["circle", {
    "cx": "11",
    "cy": "11",
    "r": "8"
  }], ["path", {
    "d": "m21 21-4.3-4.3"
  }]],
  "sliders-horizontal": [["line", {
    "x1": "21",
    "x2": "14",
    "y1": "4",
    "y2": "4"
  }], ["line", {
    "x1": "10",
    "x2": "3",
    "y1": "4",
    "y2": "4"
  }], ["line", {
    "x1": "21",
    "x2": "12",
    "y1": "12",
    "y2": "12"
  }], ["line", {
    "x1": "8",
    "x2": "3",
    "y1": "12",
    "y2": "12"
  }], ["line", {
    "x1": "21",
    "x2": "16",
    "y1": "20",
    "y2": "20"
  }], ["line", {
    "x1": "12",
    "x2": "3",
    "y1": "20",
    "y2": "20"
  }], ["line", {
    "x1": "14",
    "x2": "14",
    "y1": "2",
    "y2": "6"
  }], ["line", {
    "x1": "8",
    "x2": "8",
    "y1": "10",
    "y2": "14"
  }], ["line", {
    "x1": "16",
    "x2": "16",
    "y1": "18",
    "y2": "22"
  }]],
  "calendar": [["path", {
    "d": "M8 2v4"
  }], ["path", {
    "d": "M16 2v4"
  }], ["rect", {
    "width": "18",
    "height": "18",
    "x": "3",
    "y": "4",
    "rx": "2"
  }], ["path", {
    "d": "M3 10h18"
  }]],
  "calendar-days": [["path", {
    "d": "M8 2v4"
  }], ["path", {
    "d": "M16 2v4"
  }], ["rect", {
    "width": "18",
    "height": "18",
    "x": "3",
    "y": "4",
    "rx": "2"
  }], ["path", {
    "d": "M3 10h18"
  }], ["path", {
    "d": "M8 14h.01"
  }], ["path", {
    "d": "M12 14h.01"
  }], ["path", {
    "d": "M16 14h.01"
  }], ["path", {
    "d": "M8 18h.01"
  }], ["path", {
    "d": "M12 18h.01"
  }], ["path", {
    "d": "M16 18h.01"
  }]],
  "clock": [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["polyline", {
    "points": "12 6 12 12 16 14"
  }]],
  "map-pin": [["path", {
    "d": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
  }], ["circle", {
    "cx": "12",
    "cy": "10",
    "r": "3"
  }]],
  "map": [["path", {
    "d": "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"
  }], ["path", {
    "d": "M15 5.764v15"
  }], ["path", {
    "d": "M9 3.236v15"
  }]],
  "users": [["path", {
    "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }], ["circle", {
    "cx": "9",
    "cy": "7",
    "r": "4"
  }], ["path", {
    "d": "M22 21v-2a4 4 0 0 0-3-3.87"
  }], ["path", {
    "d": "M16 3.13a4 4 0 0 1 0 7.75"
  }]],
  "user": [["path", {
    "d": "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
  }], ["circle", {
    "cx": "12",
    "cy": "7",
    "r": "4"
  }]],
  "ticket": [["path", {
    "d": "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"
  }], ["path", {
    "d": "M13 5v2"
  }], ["path", {
    "d": "M13 17v2"
  }], ["path", {
    "d": "M13 11v2"
  }]],
  "qr-code": [["rect", {
    "width": "5",
    "height": "5",
    "x": "3",
    "y": "3",
    "rx": "1"
  }], ["rect", {
    "width": "5",
    "height": "5",
    "x": "16",
    "y": "3",
    "rx": "1"
  }], ["rect", {
    "width": "5",
    "height": "5",
    "x": "3",
    "y": "16",
    "rx": "1"
  }], ["path", {
    "d": "M21 16h-3a2 2 0 0 0-2 2v3"
  }], ["path", {
    "d": "M21 21v.01"
  }], ["path", {
    "d": "M12 7v3a2 2 0 0 1-2 2H7"
  }], ["path", {
    "d": "M3 12h.01"
  }], ["path", {
    "d": "M12 3h.01"
  }], ["path", {
    "d": "M12 16v.01"
  }], ["path", {
    "d": "M16 12h1"
  }], ["path", {
    "d": "M21 12v.01"
  }], ["path", {
    "d": "M12 21v-1"
  }]],
  "music": [["path", {
    "d": "M9 18V5l12-2v13"
  }], ["circle", {
    "cx": "6",
    "cy": "18",
    "r": "3"
  }], ["circle", {
    "cx": "18",
    "cy": "16",
    "r": "3"
  }]],
  "mic-vocal": [["path", {
    "d": "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12"
  }], ["path", {
    "d": "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5"
  }], ["circle", {
    "cx": "16",
    "cy": "7",
    "r": "5"
  }]],
  "disc-3": [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M6 12c0-1.7.7-3.2 1.8-4.2"
  }], ["circle", {
    "cx": "12",
    "cy": "12",
    "r": "2"
  }], ["path", {
    "d": "M18 12c0 1.7-.7 3.2-1.8 4.2"
  }]],
  "headphones": [["path", {
    "d": "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"
  }]],
  "wine": [["path", {
    "d": "M8 22h8"
  }], ["path", {
    "d": "M7 10h10"
  }], ["path", {
    "d": "M12 15v7"
  }], ["path", {
    "d": "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"
  }]],
  "martini": [["path", {
    "d": "M8 22h8"
  }], ["path", {
    "d": "M12 11v11"
  }], ["path", {
    "d": "m19 3-7 8-7-8Z"
  }]],
  "glass-water": [["path", {
    "d": "M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z"
  }], ["path", {
    "d": "M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"
  }]],
  "armchair": [["path", {
    "d": "M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"
  }], ["path", {
    "d": "M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"
  }], ["path", {
    "d": "M5 18v2"
  }], ["path", {
    "d": "M19 18v2"
  }]],
  "shirt": [["path", {
    "d": "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"
  }]],
  "key-round": [["path", {
    "d": "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
  }], ["circle", {
    "cx": "16.5",
    "cy": "7.5",
    "r": ".5",
    "fill": "currentColor"
  }]],
  "moon": [["path", {
    "d": "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
  }]],
  "phone": [["path", {
    "d": "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
  }]],
  "mail": [["rect", {
    "width": "20",
    "height": "16",
    "x": "2",
    "y": "4",
    "rx": "2"
  }], ["path", {
    "d": "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
  }]],
  "message-circle": [["path", {
    "d": "M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
  }]],
  "instagram": [["rect", {
    "width": "20",
    "height": "20",
    "x": "2",
    "y": "2",
    "rx": "5",
    "ry": "5"
  }], ["path", {
    "d": "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
  }], ["line", {
    "x1": "17.5",
    "x2": "17.51",
    "y1": "6.5",
    "y2": "6.5"
  }]],
  "share-2": [["circle", {
    "cx": "18",
    "cy": "5",
    "r": "3"
  }], ["circle", {
    "cx": "6",
    "cy": "12",
    "r": "3"
  }], ["circle", {
    "cx": "18",
    "cy": "19",
    "r": "3"
  }], ["line", {
    "x1": "8.59",
    "x2": "15.42",
    "y1": "13.51",
    "y2": "17.49"
  }], ["line", {
    "x1": "15.41",
    "x2": "8.59",
    "y1": "6.51",
    "y2": "10.49"
  }]],
  "external-link": [["path", {
    "d": "M15 3h6v6"
  }], ["path", {
    "d": "M10 14 21 3"
  }], ["path", {
    "d": "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
  }]],
  "info": [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 16v-4"
  }], ["path", {
    "d": "M12 8h.01"
  }]],
  "circle-alert": [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["line", {
    "x1": "12",
    "x2": "12",
    "y1": "8",
    "y2": "12"
  }], ["line", {
    "x1": "12",
    "x2": "12.01",
    "y1": "16",
    "y2": "16"
  }]],
  "circle-check": [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "m9 12 2 2 4-4"
  }]],
  "lock": [["rect", {
    "width": "18",
    "height": "11",
    "x": "3",
    "y": "11",
    "rx": "2",
    "ry": "2"
  }], ["path", {
    "d": "M7 11V7a5 5 0 0 1 10 0v4"
  }]],
  "credit-card": [["rect", {
    "width": "20",
    "height": "14",
    "x": "2",
    "y": "5",
    "rx": "2"
  }], ["line", {
    "x1": "2",
    "x2": "22",
    "y1": "10",
    "y2": "10"
  }]]
};
const ICON_NAMES = Object.keys(ICONS);
function Icon({
  name,
  size = 20,
  strokeWidth = 1.25,
  color = 'currentColor',
  title,
  style,
  className = '',
  ...rest
}) {
  const nodes = ICONS[name];
  if (!nodes) return null;
  const a11y = title ? {
    role: 'img',
    'aria-label': title
  } : {
    'aria-hidden': true
  };
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: ('cc-icon ' + className).trim(),
    style: {
      flex: 'none',
      display: 'inline-block',
      verticalAlign: 'middle',
      ...style
    }
  }, a11y, rest), title ? /*#__PURE__*/React.createElement("title", null, title) : null, nodes.map(([tag, attrs], i) => {
    const p = {};
    for (const k in attrs) p[k.replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = attrs[k];
    return React.createElement(tag, {
      key: i,
      ...p
    });
  }));
}
Object.assign(__ds_scope, { ICON_NAMES, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  href,
  type = 'button',
  children,
  className = '',
  ...rest
}) {
  const cls = ['cc-btn', `cc-btn--${variant}`, size !== 'md' && `cc-btn--${size}`, fullWidth && 'cc-btn--block', className].filter(Boolean).join(' ');
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: iconSize
  }) : null, /*#__PURE__*/React.createElement("span", null, children), iconRight ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: iconSize
  }) : null);
  if (href) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: disabled ? undefined : href,
      "aria-disabled": disabled || undefined,
      className: cls
    }, rest), inner);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    className: cls
  }, rest), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const cls = ['cc-iconbtn', `cc-iconbtn--${variant}`, size !== 'md' && `cc-iconbtn--${size}`, className].filter(Boolean).join(' ');
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 24 : 20;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    "aria-label": label,
    title: label,
    disabled: disabled,
    className: cls
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSize
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  children,
  tone = 'default',
  size = 'md',
  icon,
  selected,
  onClick,
  className = '',
  ...rest
}) {
  const cls = ['cc-tag', tone !== 'default' && `cc-tag--${tone}`, size === 'lg' && 'cc-tag--lg', className].filter(Boolean).join(' ');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'lg' ? 15 : 13
  }) : null, /*#__PURE__*/React.createElement("span", null, children));
  if (onClick || selected !== undefined) {
    return /*#__PURE__*/React.createElement("button", _extends({
      type: "button",
      className: cls,
      "aria-pressed": !!selected,
      onClick: onClick
    }, rest), inner);
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), inner);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/EventCard.jsx
try { (() => {
function EventCard({
  name,
  date,
  time,
  type,
  types,
  status,
  statusTone = 'accent',
  price,
  image,
  imageAlt = '',
  placeholder = 'Escenario con luz roja, banda en vivo',
  ctaLabel = 'Ver evento',
  soldOut = false,
  href,
  onClick,
  className = '',
  style
}) {
  const El = href ? 'a' : 'div';
  const list = types || (type ? [type] : []);
  return /*#__PURE__*/React.createElement(El, {
    className: ['cc-ecard', soldOut && 'is-soldout', className].filter(Boolean).join(' '),
    style: style,
    href: href,
    onClick: onClick,
    tabIndex: onClick && !href ? 0 : undefined,
    role: onClick && !href ? 'link' : undefined,
    onKeyDown: onClick && !href ? e => {
      if (e.key === 'Enter') onClick(e);
    } : undefined
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-ecard__media"
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt
  }) : /*#__PURE__*/React.createElement(__ds_scope.PhotoPlaceholder, {
    description: placeholder
  }), status ? /*#__PURE__*/React.createElement("span", {
    className: "cc-ecard__badge"
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: soldOut ? 'muted' : statusTone
  }, status)) : null), /*#__PURE__*/React.createElement("div", {
    className: "cc-ecard__body"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "cc-ecard__name"
  }, name), /*#__PURE__*/React.createElement("div", {
    className: "cc-ecard__meta"
  }, __ds_scope.formatEventDate(date, time)), list.length ? /*#__PURE__*/React.createElement("div", {
    className: "cc-ecard__tags"
  }, list.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t
  }, t))) : null), /*#__PURE__*/React.createElement("span", {
    className: "cc-ecard__date"
  }, /*#__PURE__*/React.createElement(__ds_scope.EventDate, {
    date: date,
    framed: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "cc-ecard__footer"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cc-ecard__price"
  }, price || ''), !soldOut ? /*#__PURE__*/React.createElement("span", {
    className: "cc-ecard__cta"
  }, ctaLabel, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 16,
    className: "cc-ecard__arrow"
  })) : null));
}
Object.assign(__ds_scope, { EventCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EventCard.jsx", error: String((e && e.message) || e) }); }

// components/content/EventRow.jsx
try { (() => {
function EventRow({
  name,
  date,
  time,
  type,
  types,
  status,
  statusTone = 'accent',
  price,
  ctaLabel = 'Entradas',
  soldOut = false,
  href,
  onClick,
  className = '',
  style
}) {
  const El = href ? 'a' : 'div';
  const list = types || (type ? [type] : []);
  return /*#__PURE__*/React.createElement(El, {
    className: ['cc-erow', soldOut && 'is-soldout', className].filter(Boolean).join(' '),
    style: style,
    href: href,
    onClick: onClick,
    tabIndex: onClick && !href ? 0 : undefined,
    role: onClick && !href ? 'link' : undefined,
    onKeyDown: onClick && !href ? e => {
      if (e.key === 'Enter') onClick(e);
    } : undefined
  }, /*#__PURE__*/React.createElement(__ds_scope.EventDate, {
    date: date
  }), /*#__PURE__*/React.createElement("div", {
    className: "cc-erow__main"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "cc-erow__name"
  }, name), /*#__PURE__*/React.createElement("div", {
    className: "cc-erow__meta"
  }, time ? /*#__PURE__*/React.createElement("span", {
    className: "cc-erow__time"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "clock",
    size: 15
  }), `${time} h`) : null, list.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t
  }, t)))), /*#__PURE__*/React.createElement("div", {
    className: "cc-erow__aside"
  }, status ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: soldOut ? 'muted' : statusTone
  }, status) : null, price ? /*#__PURE__*/React.createElement("span", {
    className: "cc-erow__price"
  }, price) : null, !soldOut ? /*#__PURE__*/React.createElement("span", {
    className: "cc-erow__cta"
  }, ctaLabel, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 16,
    className: "cc-erow__arrow"
  })) : null));
}
Object.assign(__ds_scope, { EventRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EventRow.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open = true,
  onClose,
  eyebrow,
  title,
  children,
  actions,
  ornament = false,
  align = 'center',
  contained = false,
  width = 520,
  className = '',
  style
}) {
  const titleId = React.useId();
  React.useEffect(() => {
    if (!open || !onClose) return undefined;
    const h = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  const ornColor = typeof ornament === 'string' ? ornament : 'champagne';
  return /*#__PURE__*/React.createElement("div", {
    className: "cc-dialog-scrim",
    style: contained ? {
      position: 'absolute'
    } : undefined,
    onMouseDown: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": title ? titleId : undefined,
    className: ['cc-dialog', align === 'start' && 'cc-dialog--start', className].filter(Boolean).join(' '),
    style: {
      maxWidth: width,
      ...style
    }
  }, onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Cerrar",
    size: "sm",
    className: "cc-dialog__close",
    onClick: onClose
  }) : null, ornament ? /*#__PURE__*/React.createElement(__ds_scope.Ornament, {
    color: ornColor,
    width: 76,
    className: "cc-dialog__ornament"
  }) : null, eyebrow ? /*#__PURE__*/React.createElement("div", {
    className: "cc-eyebrow cc-dialog__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    className: "cc-dialog__title"
  }, title) : null, /*#__PURE__*/React.createElement("div", {
    className: "cc-dialog__body"
  }, children), actions ? /*#__PURE__*/React.createElement("div", {
    className: "cc-dialog__actions"
  }, actions) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const ICON = {
  default: 'info',
  success: 'circle-check',
  error: 'circle-alert'
};
function Toast({
  tone = 'default',
  title,
  message,
  action,
  onClose,
  floating = false,
  className = '',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: tone === 'error' ? 'alert' : 'status',
    className: ['cc-toast', floating && 'cc-toast--floating', className].filter(Boolean).join(' '),
    style: style
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ICON[tone] || ICON.default,
    size: 20,
    className: "cc-toast__icon"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cc-toast__content"
  }, title ? /*#__PURE__*/React.createElement("div", {
    className: "cc-toast__title"
  }, title) : null, message ? /*#__PURE__*/React.createElement("div", {
    className: "cc-toast__msg"
  }, message) : null), action || null, onClose ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cc-toast__close",
    "aria-label": "Cerrar",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  placement = 'top',
  open = false,
  children,
  className = '',
  style
}) {
  const id = React.useId();
  return /*#__PURE__*/React.createElement("span", {
    className: ('cc-tooltip-wrap ' + className).trim(),
    style: style,
    "aria-describedby": id
  }, children, /*#__PURE__*/React.createElement("span", {
    id: id,
    role: "tooltip",
    className: ['cc-tooltip', placement === 'bottom' && 'cc-tooltip--bottom', open && 'is-open'].filter(Boolean).join(' ')
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  id,
  className = '',
  style,
  ...rest
}) {
  const autoId = React.useId();
  const fid = id || autoId;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    className: ('cc-check ' + className).trim(),
    style: style,
    "data-disabled": disabled || undefined
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "checkbox",
    className: "cc-check__input",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "cc-check__box",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    strokeWidth: 2
  })), label || description ? /*#__PURE__*/React.createElement("span", {
    className: "cc-check__text"
  }, /*#__PURE__*/React.createElement("span", null, label), description ? /*#__PURE__*/React.createElement("span", {
    className: "cc-check__desc"
  }, description) : null) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  description,
  aside,
  variant = 'default',
  name,
  value,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  id,
  className = '',
  style,
  ...rest
}) {
  const autoId = React.useId();
  const fid = id || autoId;
  const cls = ['cc-radio', variant === 'card' && 'cc-radio--card', checked && 'is-checked', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    className: cls,
    style: style,
    "data-disabled": disabled || undefined
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "radio",
    className: "cc-radio__input",
    name: name,
    value: value,
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "cc-radio__dot",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "cc-radio__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cc-radio__label"
  }, label), description ? /*#__PURE__*/React.createElement("span", {
    className: "cc-radio__desc"
  }, description) : null), aside ? /*#__PURE__*/React.createElement("span", {
    className: "cc-radio__aside"
  }, aside) : null);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  id,
  className = '',
  style,
  children,
  value,
  defaultValue,
  ...rest
}) {
  const autoId = React.useId();
  const fid = id || autoId;
  const describedBy = error ? fid + '-err' : hint ? fid + '-hint' : undefined;
  const uncontrolledDefault = value === undefined && defaultValue === undefined && placeholder ? '' : defaultValue;
  return /*#__PURE__*/React.createElement("div", {
    className: ('cc-field ' + className).trim(),
    style: style
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    className: "cc-field__label"
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "cc-field__control"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    className: "cc-input cc-select",
    value: value,
    defaultValue: value === undefined ? uncontrolledDefault : undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder) : null, options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value,
    disabled: o.disabled
  }, o.label)), children), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    className: "cc-select__chev"
  })), error ? /*#__PURE__*/React.createElement("div", {
    id: fid + '-err',
    className: "cc-field__error"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "circle-alert",
    size: 15
  }), error) : hint ? /*#__PURE__*/React.createElement("div", {
    id: fid + '-hint',
    className: "cc-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Stepper.jsx
try { (() => {
function Stepper({
  label,
  value,
  defaultValue = 2,
  min = 1,
  max = 20,
  step = 1,
  onChange,
  unit,
  hint,
  className = '',
  style
}) {
  const labelId = React.useId();
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const set = n => {
    const c = Math.max(min, Math.min(max, n));
    if (value === undefined) setInner(c);
    if (onChange) onChange(c);
  };
  const unitText = typeof unit === 'function' ? unit(v) : unit;
  return /*#__PURE__*/React.createElement("div", {
    className: ('cc-field ' + className).trim(),
    style: style
  }, label ? /*#__PURE__*/React.createElement("span", {
    id: labelId,
    className: "cc-field__label"
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "cc-stepper",
    role: "group",
    "aria-labelledby": label ? labelId : undefined
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cc-stepper__btn",
    onClick: () => set(v - step),
    disabled: v <= min,
    "aria-label": "Restar"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "minus",
    size: 18
  })), /*#__PURE__*/React.createElement("output", {
    className: "cc-stepper__value",
    "aria-live": "polite"
  }, v, unitText ? /*#__PURE__*/React.createElement("span", {
    className: "cc-stepper__unit"
  }, unitText) : null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cc-stepper__btn",
    onClick: () => set(v + step),
    disabled: v >= max,
    "aria-label": "Sumar"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus",
    size: 18
  }))), hint ? /*#__PURE__*/React.createElement("div", {
    className: "cc-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  id,
  className = '',
  style,
  ...rest
}) {
  const autoId = React.useId();
  const fid = id || autoId;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    className: ('cc-switch ' + className).trim(),
    style: style,
    "data-disabled": disabled || undefined
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "checkbox",
    role: "switch",
    className: "cc-switch__input",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "cc-switch__track",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cc-switch__thumb"
  })), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TextField({
  label,
  hint,
  error,
  icon,
  multiline = false,
  id,
  className = '',
  style,
  inputStyle,
  ...rest
}) {
  const autoId = React.useId();
  const fid = id || autoId;
  const describedBy = error ? fid + '-err' : hint ? fid + '-hint' : undefined;
  const Control = multiline ? 'textarea' : 'input';
  const withIcon = icon && !multiline;
  return /*#__PURE__*/React.createElement("div", {
    className: ('cc-field ' + className).trim(),
    style: style
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    className: "cc-field__label"
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "cc-field__control"
  }, withIcon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    className: "cc-field__icon"
  }) : null, /*#__PURE__*/React.createElement(Control, _extends({
    id: fid,
    className: 'cc-input' + (withIcon ? ' cc-input--with-icon' : ''),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    style: inputStyle
  }, rest))), error ? /*#__PURE__*/React.createElement("div", {
    id: fid + '-err',
    className: "cc-field__error"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "circle-alert",
    size: 15
  }), error) : hint ? /*#__PURE__*/React.createElement("div", {
    id: fid + '-hint',
    className: "cc-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function NavBar({
  links = [],
  current,
  onNavigate,
  cta,
  layout = 'split',
  transparent = false,
  sticky = false,
  logoColor,
  logoOn = 'dark',
  logoHeight = 40,
  onLogoClick,
  onMenu,
  className = '',
  style
}) {
  const idOf = l => l.id || l.label;
  const renderLinks = items => /*#__PURE__*/React.createElement("nav", {
    className: "cc-nav__links",
    "aria-label": "Principal"
  }, items.map(l => /*#__PURE__*/React.createElement("a", {
    key: idOf(l),
    href: l.href || '#',
    className: "cc-nav__link",
    "aria-current": current === idOf(l) ? 'page' : undefined,
    onClick: e => {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(idOf(l));
      }
    }
  }, l.label)));
  const brand = /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cc-nav__brand",
    onClick: onLogoClick,
    "aria-label": "Chez Club \u2014 inicio"
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "chezclub",
    on: logoOn,
    color: logoColor,
    height: logoHeight,
    "aria-hidden": "true"
  }));
  const ctaEl = cta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: cta.variant || 'secondary',
    size: "sm",
    onClick: cta.onClick,
    href: cta.href
  }, cta.label) : null;
  const menu = onMenu ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "menu",
    label: "Men\xFA",
    className: "cc-nav__menu",
    onClick: onMenu
  }) : null;
  const cls = ['cc-nav', layout === 'center' && 'cc-nav--center', transparent && 'cc-nav--transparent', sticky && 'cc-nav--sticky', className].filter(Boolean).join(' ');
  if (layout === 'center') {
    const half = Math.ceil(links.length / 2);
    return /*#__PURE__*/React.createElement("header", {
      className: cls,
      style: style
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-nav__bar"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-nav__start"
    }, menu, renderLinks(links.slice(0, half))), brand, /*#__PURE__*/React.createElement("div", {
      className: "cc-nav__end"
    }, renderLinks(links.slice(half)), ctaEl)));
  }
  return /*#__PURE__*/React.createElement("header", {
    className: cls,
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-nav__bar"
  }, brand, /*#__PURE__*/React.createElement("div", {
    className: "cc-nav__end"
  }, renderLinks(links), ctaEl, menu)));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  className = '',
  style,
  'aria-label': ariaLabel
}) {
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].id));
  const v = value ?? inner;
  const select = id => {
    if (value === undefined) setInner(id);
    if (onChange) onChange(id);
  };
  const onKeyDown = e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = items.findIndex(it => it.id === v);
    const n = items[(i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length];
    select(n.id);
    const btn = e.currentTarget.querySelector(`[data-tab="${n.id}"]`);
    if (btn) btn.focus();
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    "aria-label": ariaLabel,
    className: ('cc-tabs ' + className).trim(),
    style: style,
    onKeyDown: onKeyDown
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    type: "button",
    role: "tab",
    "data-tab": it.id,
    "aria-selected": v === it.id,
    tabIndex: v === it.id ? 0 : -1,
    className: "cc-tab",
    onClick: () => select(it.id)
  }, it.label, it.count != null ? /*#__PURE__*/React.createElement("span", {
    className: "cc-tab__count"
  }, it.count) : null)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/AgendaScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    Pattern,
    Tabs,
    EventRow
  } = window.ChezClubDesignSystem_718b94;
  const {
    events
  } = window.CHEZ_DATA;
  const FILTERS = [{
    id: 'todo',
    label: 'Todo',
    test: () => true
  }, {
    id: 'shows',
    label: 'Shows en vivo',
    test: e => e.types.includes('Show en vivo')
  }, {
    id: 'djs',
    label: 'DJs',
    test: e => e.types.includes('DJ')
  }, {
    id: 'fiestas',
    label: 'Fiestas',
    test: e => e.types.includes('Fiesta')
  }];
  const GROUPS = [{
    id: 'semana',
    label: 'Esta semana',
    test: e => e.date <= '2026-11-15'
  }, {
    id: 'proxima',
    label: 'Próxima semana',
    test: e => e.date > '2026-11-15' && e.date <= '2026-11-22'
  }, {
    id: 'fin',
    label: 'Fin de mes',
    test: e => e.date > '2026-11-22'
  }];
  function AgendaScreen({
    openEvent
  }) {
    const [f, setF] = React.useState('todo');
    const filter = FILTERS.find(x => x.id === f);
    const list = events.filter(filter.test);
    const items = FILTERS.map(x => ({
      id: x.id,
      label: x.label,
      count: events.filter(x.test).length
    }));
    return /*#__PURE__*/React.createElement("div", {
      className: "kit-page"
    }, /*#__PURE__*/React.createElement(Pattern, {
      trama: 3,
      color: "champagne",
      opacity: 0.12,
      tileSize: 160,
      mask: "bottom",
      className: "kit-page-head"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-page-title",
      style: {
        marginBottom: 48
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Agenda"), /*#__PURE__*/React.createElement("h1", {
      className: "cc-h1"
    }, "Noviembre"), /*#__PURE__*/React.createElement("p", {
      className: "cc-lead"
    }, "Shows en vivo, DJs y fiestas. Puertas desde las 22:30 h.")), /*#__PURE__*/React.createElement(Tabs, {
      "aria-label": "Filtrar agenda",
      items: items,
      value: f,
      onChange: setF
    }))), /*#__PURE__*/React.createElement("div", {
      className: "kit-container"
    }, GROUPS.map(g => {
      const rows = list.filter(g.test);
      if (!rows.length) return null;
      return /*#__PURE__*/React.createElement("section", {
        className: "kit-group",
        key: g.id
      }, /*#__PURE__*/React.createElement("div", {
        className: "kit-group__title"
      }, /*#__PURE__*/React.createElement("h2", {
        className: "cc-h4"
      }, g.label), /*#__PURE__*/React.createElement("span", {
        className: "cc-caption"
      }, rows.length, " ", rows.length === 1 ? 'noche' : 'noches')), rows.map(e => /*#__PURE__*/React.createElement(EventRow, _extends({
        key: e.id
      }, e, {
        onClick: e.soldOut ? undefined : () => openEvent(e.id)
      }))));
    }), !list.length ? /*#__PURE__*/React.createElement("div", {
      className: "kit-empty"
    }, "No hay noches con este filtro este mes.") : null));
  }
  Object.assign(window, {
    AgendaScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/AgendaScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/App.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    Toast
  } = window.ChezClubDesignSystem_718b94;
  function parseHash() {
    const h = (window.CHEZ_INITIAL_ROUTE || location.hash.slice(1) || 'home').split(':');
    return {
      route: h[0] || 'home',
      param: h[1]
    };
  }
  function App() {
    const init = parseHash();
    const [route, setRoute] = React.useState(init.route);
    const [eventId, setEventId] = React.useState(init.route === 'event' ? init.param || 'jazz' : 'jazz');
    const [resDate, setResDate] = React.useState(init.route === 'reservas' ? init.param : undefined);
    const [scrolled, setScrolled] = React.useState(false);
    const [toast, setToast] = React.useState(null);
    const timer = React.useRef(null);
    React.useEffect(() => {
      const h = () => setScrolled(window.scrollY > 40);
      window.addEventListener('scroll', h, {
        passive: true
      });
      h();
      return () => window.removeEventListener('scroll', h);
    }, []);
    const go = (r, opts = {}) => {
      setRoute(r);
      if (r === 'reservas') setResDate(opts.date);
      try {
        history.replaceState(null, '', '#' + r + (opts.date ? ':' + opts.date : ''));
      } catch (e) {}
      if (opts.anchor) {
        setTimeout(() => {
          const el = document.getElementById(opts.anchor);
          if (el) window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - 84,
            behavior: 'smooth'
          });
        }, 80);
      } else window.scrollTo(0, 0);
    };
    const openEvent = id => {
      setEventId(id);
      setRoute('event');
      try {
        history.replaceState(null, '', '#event:' + id);
      } catch (e) {}
      window.scrollTo(0, 0);
    };
    const notify = t => {
      setToast(t);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), 4600);
    };
    let screen;
    if (route === 'agenda') screen = /*#__PURE__*/React.createElement(AgendaScreen, {
      openEvent: openEvent
    });else if (route === 'event') screen = /*#__PURE__*/React.createElement(EventScreen, {
      key: eventId,
      id: eventId,
      go: go,
      notify: notify
    });else if (route === 'reservas') screen = /*#__PURE__*/React.createElement(ReservationScreen, {
      key: resDate || 'r',
      initialDate: resDate,
      go: go,
      notify: notify
    });else screen = /*#__PURE__*/React.createElement(HomeScreen, {
      go: go,
      openEvent: openEvent
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "kit",
      "data-screen-label": route
    }, /*#__PURE__*/React.createElement(SiteHeader, {
      route: route,
      go: go,
      overHero: route === 'home' && !scrolled
    }), /*#__PURE__*/React.createElement("main", {
      className: route === 'home' ? '' : 'kit-main'
    }, screen), /*#__PURE__*/React.createElement(SiteFooter, null), toast ? /*#__PURE__*/React.createElement(Toast, _extends({
      floating: true
    }, toast, {
      onClose: () => setToast(null)
    })) : null);
  }
  ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/EventScreen.jsx
try { (() => {
(() => {
  const {
    Button,
    IconButton,
    Badge,
    Tag,
    Icon,
    Radio,
    Stepper,
    Divider,
    Dialog,
    Tooltip,
    EventDate,
    PhotoPlaceholder
  } = window.ChezClubDesignSystem_718b94;
  const {
    events,
    tickets
  } = window.CHEZ_DATA;
  const F = window.CHEZ_FMT;
  function EventScreen({
    id,
    go,
    notify
  }) {
    const e = events.find(x => x.id === id) || events[0];
    const [ticket, setTicket] = React.useState('general');
    const [qty, setQty] = React.useState(2);
    const [done, setDone] = React.useState(false);
    const t = tickets.find(x => x.id === ticket);
    const perUnit = ticket !== 'mesa';
    const total = t.price * (perUnit ? qty : 1);
    return /*#__PURE__*/React.createElement("div", {
      className: "kit-page"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-back"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      iconLeft: "arrow-left",
      onClick: () => go('agenda')
    }, "Agenda")), /*#__PURE__*/React.createElement("div", {
      className: "kit-event"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-event__media"
    }, /*#__PURE__*/React.createElement(PhotoPlaceholder, {
      ratio: "4/5",
      description: e.placeholder
    }), e.status ? /*#__PURE__*/React.createElement("span", {
      className: "kit-event__badge"
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: e.soldOut ? 'muted' : e.statusTone
    }, e.status)) : null), /*#__PURE__*/React.createElement("div", {
      className: "kit-stack"
    }, /*#__PURE__*/React.createElement(EventDate, {
      date: e.date,
      size: "lg",
      framed: true,
      style: {
        alignSelf: 'flex-start'
      }
    }), /*#__PURE__*/React.createElement("h1", {
      className: "cc-h1"
    }, e.name), /*#__PURE__*/React.createElement("div", {
      className: "kit-meta"
    }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 17
    }), F.long(e.date)), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
      name: "clock",
      size: 17
    }), `${e.time} h`), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
      name: "key-round",
      size: 17
    }), `Puertas ${e.doors} h`)), /*#__PURE__*/React.createElement("div", {
      className: "kit-row",
      style: {
        gap: 8
      }
    }, e.types.map(x => /*#__PURE__*/React.createElement(Tag, {
      key: x
    }, x))), /*#__PURE__*/React.createElement("p", {
      className: "cc-body",
      style: {
        color: 'var(--text-secondary)',
        maxWidth: '56ch'
      }
    }, e.description), /*#__PURE__*/React.createElement(Divider, {
      spacing: 6
    }), e.soldOut ? /*#__PURE__*/React.createElement("div", {
      className: "kit-soldout"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-h4"
    }, "Entradas agotadas"), /*#__PURE__*/React.createElement("p", {
      className: "cc-body-s",
      style: {
        color: 'var(--text-secondary)'
      }
    }, "Dejanos tus datos y te avisamos si se libera un lugar."), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => notify({
        tone: 'success',
        title: 'Te sumamos a la lista de espera',
        message: 'Te escribimos si se libera un lugar.'
      })
    }, "Sumarme a la lista de espera")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("fieldset", {
      className: "kit-fieldset"
    }, /*#__PURE__*/React.createElement("legend", {
      className: "cc-field__label"
    }, "Entradas"), tickets.map(x => /*#__PURE__*/React.createElement(Radio, {
      key: x.id,
      variant: "card",
      name: "ticket",
      value: x.id,
      label: x.label,
      description: x.description,
      aside: F.money(x.price),
      checked: ticket === x.id,
      onChange: () => setTicket(x.id)
    }))), /*#__PURE__*/React.createElement("div", {
      className: "kit-row",
      style: {
        justifyContent: 'space-between',
        alignItems: 'flex-end'
      }
    }, perUnit ? /*#__PURE__*/React.createElement(Stepper, {
      label: "Cantidad",
      value: qty,
      onChange: setQty,
      min: 1,
      max: 10,
      unit: v => v === 1 ? 'entrada' : 'entradas'
    }) : /*#__PURE__*/React.createElement("span", {
      className: "cc-caption"
    }, "Una mesa para 4 personas."), /*#__PURE__*/React.createElement("div", {
      className: "kit-total"
    }, /*#__PURE__*/React.createElement("span", {
      className: "cc-field__label"
    }, "Total"), /*#__PURE__*/React.createElement("span", {
      className: "kit-total__n"
    }, F.money(total)))), /*#__PURE__*/React.createElement("div", {
      className: "kit-row"
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      iconRight: "arrow-right",
      onClick: () => setDone(true)
    }, "Comprar entradas"), /*#__PURE__*/React.createElement(Tooltip, {
      label: "Compartir evento"
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "share-2",
      label: "Compartir",
      variant: "secondary",
      onClick: () => notify({
        tone: 'success',
        title: 'Link copiado',
        message: 'Compartilo con quien quieras.'
      })
    })), /*#__PURE__*/React.createElement(Tooltip, {
      label: "C\xF3mo llegar"
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "map-pin",
      label: "C\xF3mo llegar",
      variant: "secondary"
    })))), /*#__PURE__*/React.createElement("div", {
      className: "cc-caption"
    }, "Chez Club \xB7 Recoleta, Buenos Aires \xB7 Dress code elegante")))), /*#__PURE__*/React.createElement(Dialog, {
      open: done,
      onClose: () => setDone(false),
      ornament: true,
      eyebrow: "Entradas reservadas",
      title: `Te esperamos el ${F.weekday(e.date)} ${F.day(e.date)}`,
      actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        onClick: () => {
          setDone(false);
          go('reservas', {
            date: e.date
          });
        }
      }, "Reservar mesa"), /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        variant: "ghost",
        onClick: () => setDone(false)
      }, "Cerrar"))
    }, perUnit ? `${qty} ${qty === 1 ? 'entrada' : 'entradas'}` : 'Mesa para 4', " \xB7 ", e.name, " \xB7 puertas ", e.doors, " h. Te enviamos los c\xF3digos de ingreso por email."));
  }
  Object.assign(window, {
    EventScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/EventScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    Pattern,
    Logo,
    Button,
    Badge,
    Icon,
    EventCard,
    PhotoPlaceholder,
    Frame
  } = window.ChezClubDesignSystem_718b94;
  const {
    events,
    tonight
  } = window.CHEZ_DATA;
  function HomeScreen({
    go,
    openEvent
  }) {
    const tonightEv = events.find(e => e.date === tonight);
    const next = events.filter(e => e.date > tonight && !e.soldOut).slice(0, 3);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Pattern, {
      as: "section",
      trama: 4,
      color: "champagne",
      opacity: 0.15,
      tileSize: 176,
      mask: "center",
      className: "kit-hero",
      style: {
        background: 'var(--surface-page)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-hero__inner"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Recoleta \xB7 Buenos Aires"), /*#__PURE__*/React.createElement(Logo, {
      height: 156,
      className: "kit-hero__logo"
    }), /*#__PURE__*/React.createElement("p", {
      className: "cc-lead",
      style: {
        maxWidth: '38ch'
      }
    }, "M\xFAsica, elegancia y misterio. Bandas en vivo y DJs, de jueves a s\xE1bado."), /*#__PURE__*/React.createElement("div", {
      className: "kit-row",
      style: {
        justifyContent: 'center',
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      onClick: () => go('reservas')
    }, "Reservar mesa"), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      variant: "secondary",
      onClick: () => go('agenda')
    }, "Ver agenda"))), tonightEv ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "kit-tonight",
      onClick: () => openEvent(tonightEv.id)
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "live"
    }, "Esta noche"), /*#__PURE__*/React.createElement("span", {
      className: "kit-tonight__name"
    }, tonightEv.name), /*#__PURE__*/React.createElement("span", {
      className: "kit-tonight__meta"
    }, tonightEv.time, " h \xB7 ", tonightEv.types.join(' · ')), /*#__PURE__*/React.createElement("span", {
      className: "kit-tonight__cta"
    }, "Ver evento ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 16
    }))) : null), /*#__PURE__*/React.createElement("section", {
      className: "kit-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-section-head"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-stack",
      style: {
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Agenda"), /*#__PURE__*/React.createElement("h2", {
      className: "cc-h2"
    }, "Pr\xF3ximas noches")), /*#__PURE__*/React.createElement(Button, {
      variant: "link",
      onClick: () => go('agenda')
    }, "Agenda completa")), /*#__PURE__*/React.createElement("div", {
      className: "kit-grid-3"
    }, next.map(e => /*#__PURE__*/React.createElement(EventCard, _extends({
      key: e.id
    }, e, {
      onClick: () => openEvent(e.id)
    })))))), /*#__PURE__*/React.createElement("section", {
      className: "kit-section kit-section--sunken",
      id: "casa"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container kit-split"
    }, /*#__PURE__*/React.createElement(PhotoPlaceholder, {
      ratio: "4/5",
      description: "El sal\xF3n: luces rojas, terciopelo y la barra encendida"
    }), /*#__PURE__*/React.createElement("div", {
      className: "kit-stack"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "La casa"), /*#__PURE__*/React.createElement("div", {
      className: "cc-display-m",
      style: {
        color: 'var(--text-expressive)'
      }
    }, "Bienvenidos"), /*#__PURE__*/React.createElement("p", {
      className: "cc-body",
      style: {
        color: 'var(--text-secondary)',
        maxWidth: '50ch'
      }
    }, "Chez es un bar en Recoleta: \xEDntimo, sofisticado y magn\xE9tico. Luces rojas, brillo, bandas en vivo y DJs curados. Una noche donde conviven la m\xFAsica, la elegancia y el misterio."), /*#__PURE__*/React.createElement("div", {
      className: "kit-facts"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-fact"
    }, /*#__PURE__*/React.createElement("span", {
      className: "cc-eyebrow"
    }, "Noches"), /*#__PURE__*/React.createElement("b", null, "Jueves a s\xE1bados")), /*#__PURE__*/React.createElement("div", {
      className: "kit-fact"
    }, /*#__PURE__*/React.createElement("span", {
      className: "cc-eyebrow"
    }, "Puertas"), /*#__PURE__*/React.createElement("b", null, "Desde las 22:30 h")), /*#__PURE__*/React.createElement("div", {
      className: "kit-fact"
    }, /*#__PURE__*/React.createElement("span", {
      className: "cc-eyebrow"
    }, "Dress code"), /*#__PURE__*/React.createElement("b", null, "Elegante")))))), /*#__PURE__*/React.createElement("section", {
      className: "kit-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container kit-narrow"
    }, /*#__PURE__*/React.createElement(Frame, {
      ornament: true,
      padding: 64,
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Reservas"), /*#__PURE__*/React.createElement("div", {
      className: "cc-display-s",
      style: {
        color: 'var(--text-expressive)',
        margin: '16px 0 14px'
      }
    }, "Una mesa te espera"), /*#__PURE__*/React.createElement("p", {
      className: "cc-lead",
      style: {
        margin: '0 auto',
        maxWidth: '40ch'
      }
    }, "Mesas, barra y lista de invitados. Confirmamos por WhatsApp."), /*#__PURE__*/React.createElement("div", {
      className: "kit-row",
      style: {
        justifyContent: 'center',
        marginTop: 34
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "framed",
      size: "lg",
      onClick: () => go('reservas')
    }, "Reservar"))))));
  }
  Object.assign(window, {
    HomeScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/ReservationScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    Button,
    Tag,
    Radio,
    Stepper,
    Select,
    TextField,
    Checkbox,
    Switch,
    Frame,
    Dialog
  } = window.ChezClubDesignSystem_718b94;
  const {
    events,
    reservationTypes,
    times
  } = window.CHEZ_DATA;
  const F = window.CHEZ_FMT;
  const NIGHTS = ['2026-11-12', '2026-11-13', '2026-11-14', '2026-11-19', '2026-11-20', '2026-11-21', '2026-11-26', '2026-11-27', '2026-11-28'];
  function Step({
    n,
    title,
    children
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "kit-step"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-step__head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "kit-step__n"
    }, n), /*#__PURE__*/React.createElement("h2", {
      className: "cc-h4"
    }, title)), children);
  }
  function ReservationScreen({
    initialDate,
    go,
    notify
  }) {
    const [date, setDate] = React.useState(initialDate || '2026-11-14');
    const [type, setType] = React.useState('mesa');
    const [people, setPeople] = React.useState(4);
    const [time, setTime] = React.useState('23:30 h');
    const [form, setForm] = React.useState({
      name: '',
      phone: '',
      email: '',
      notes: ''
    });
    const [terms, setTerms] = React.useState(false);
    const [celebration, setCelebration] = React.useState(false);
    const [errors, setErrors] = React.useState({});
    const [confirmed, setConfirmed] = React.useState(false);
    const ev = events.find(e => e.date === date);
    const rt = reservationTypes.find(x => x.id === type);
    const field = k => ({
      value: form[k],
      onChange: e => {
        setForm({
          ...form,
          [k]: e.target.value
        });
        if (errors[k]) setErrors({
          ...errors,
          [k]: undefined
        });
      }
    });
    const submit = e => {
      e.preventDefault();
      const er = {};
      if (!form.name.trim()) er.name = 'Contanos a nombre de quién va la reserva.';
      if (form.phone.replace(/\D/g, '').length < 8) er.phone = 'Necesitamos un teléfono para confirmar.';
      if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Revisá el formato del email.';
      if (!terms) er.terms = 'Aceptá las condiciones para continuar.';
      setErrors(er);
      if (Object.keys(er).length) {
        notify({
          tone: 'error',
          title: 'Faltan algunos datos',
          message: 'Revisá los campos marcados.'
        });
        return;
      }
      setConfirmed(true);
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "kit-page"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-page-title"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Reservas"), /*#__PURE__*/React.createElement("h1", {
      className: "cc-h1"
    }, "Reserv\xE1 tu noche"), /*#__PURE__*/React.createElement("p", {
      className: "cc-lead"
    }, "Mesas, barra y lista de invitados. Confirmamos por WhatsApp en minutos.")), /*#__PURE__*/React.createElement("form", {
      className: "kit-res",
      onSubmit: submit,
      noValidate: true
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-stack kit-stack--lg"
    }, /*#__PURE__*/React.createElement(Step, {
      n: "01",
      title: "\xBFQu\xE9 noche?"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-chips"
    }, NIGHTS.map(d => /*#__PURE__*/React.createElement(Tag, {
      key: d,
      size: "lg",
      selected: date === d,
      onClick: () => setDate(d)
    }, F.short(d)))), /*#__PURE__*/React.createElement("div", {
      className: "cc-caption"
    }, ev ? `${ev.name} · ${ev.time} h${ev.soldOut ? ' · entradas agotadas, la barra sigue abierta' : ''}` : 'Noche de barra, sin show programado.')), /*#__PURE__*/React.createElement(Step, {
      n: "02",
      title: "Tipo de reserva"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-fieldset",
      role: "radiogroup",
      "aria-label": "Tipo de reserva"
    }, reservationTypes.map(x => /*#__PURE__*/React.createElement(Radio, {
      key: x.id,
      variant: "card",
      name: "tipo",
      value: x.id,
      label: x.label,
      description: x.description,
      aside: x.aside,
      checked: type === x.id,
      onChange: () => setType(x.id)
    })))), /*#__PURE__*/React.createElement(Step, {
      n: "03",
      title: "Personas y llegada"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-form-grid"
    }, /*#__PURE__*/React.createElement(Stepper, {
      label: "Personas",
      value: people,
      onChange: setPeople,
      min: 1,
      max: type === 'barra' ? 4 : 8,
      unit: v => v === 1 ? 'persona' : 'personas'
    }), /*#__PURE__*/React.createElement(Select, {
      label: "Horario de llegada",
      options: times,
      value: time,
      onChange: e => setTime(e.target.value),
      hint: type === 'lista' ? 'Con lista, el ingreso es hasta la 01:00 h.' : undefined
    }))), /*#__PURE__*/React.createElement(Step, {
      n: "04",
      title: "Tus datos"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-form-grid"
    }, /*#__PURE__*/React.createElement(TextField, _extends({
      className: "kit-span",
      label: "Nombre y apellido",
      placeholder: "A nombre de qui\xE9n va la reserva",
      autoComplete: "name",
      error: errors.name
    }, field('name'))), /*#__PURE__*/React.createElement(TextField, _extends({
      label: "Tel\xE9fono",
      icon: "phone",
      placeholder: "+54 9 11 \u2026",
      autoComplete: "tel",
      error: errors.phone,
      hint: "Te escribimos por WhatsApp."
    }, field('phone'))), /*#__PURE__*/React.createElement(TextField, _extends({
      label: "Email",
      icon: "mail",
      placeholder: "nombre@correo.com",
      autoComplete: "email",
      error: errors.email
    }, field('email'))), /*#__PURE__*/React.createElement(TextField, _extends({
      className: "kit-span",
      label: "Comentarios",
      multiline: true,
      rows: 3,
      placeholder: "Alergias, una sorpresa, una mesa en particular\u2026"
    }, field('notes'))), /*#__PURE__*/React.createElement("div", {
      className: "kit-span kit-stack",
      style: {
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Es una celebraci\xF3n especial",
      checked: celebration,
      onChange: e => setCelebration(e.target.checked)
    }), /*#__PURE__*/React.createElement(Checkbox, {
      label: "Acepto las condiciones de la reserva",
      description: errors.terms || 'Tolerancia de 30 minutos. Cancelación sin cargo hasta las 18:00 h.',
      checked: terms,
      onChange: e => {
        setTerms(e.target.checked);
        setErrors({
          ...errors,
          terms: undefined
        });
      },
      "aria-invalid": errors.terms ? true : undefined
    })))), /*#__PURE__*/React.createElement("div", {
      className: "kit-row"
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      size: "lg",
      iconRight: "arrow-right"
    }, "Confirmar reserva"))), /*#__PURE__*/React.createElement("aside", {
      className: "kit-sticky"
    }, /*#__PURE__*/React.createElement(Frame, {
      ornament: true,
      padding: 32
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow",
      style: {
        textAlign: 'center'
      }
    }, "Tu reserva"), /*#__PURE__*/React.createElement("div", {
      className: "kit-summary"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Noche"), /*#__PURE__*/React.createElement("span", null, F.long(date))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Programa"), /*#__PURE__*/React.createElement("span", null, ev ? ev.name : 'Barra')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Tipo"), /*#__PURE__*/React.createElement("span", null, rt.label)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Personas"), /*#__PURE__*/React.createElement("span", null, people)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Llegada"), /*#__PURE__*/React.createElement("span", null, time)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Consumo"), /*#__PURE__*/React.createElement("span", null, rt.aside))), /*#__PURE__*/React.createElement("p", {
      className: "cc-caption",
      style: {
        textAlign: 'center'
      }
    }, celebration ? 'Avisanos qué celebran en comentarios.' : 'Te confirmamos por WhatsApp en minutos.'))))), /*#__PURE__*/React.createElement(Dialog, {
      open: confirmed,
      onClose: () => setConfirmed(false),
      ornament: true,
      eyebrow: "Reserva confirmada",
      title: `Te esperamos el ${F.weekday(date)} ${F.day(date)}`,
      actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        onClick: () => {
          setConfirmed(false);
          go('home');
        }
      }, "Volver al inicio"), /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        variant: "ghost",
        onClick: () => setConfirmed(false)
      }, "Cerrar"))
    }, rt.label, " para ", people, " \xB7 llegada ", time, ". Te escribimos al ", form.phone, " para confirmar."));
  }
  Object.assign(window, {
    ReservationScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/ReservationScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Site.jsx
try { (() => {
(() => {
  const {
    NavBar,
    Logo,
    Button,
    IconButton,
    Pattern
  } = window.ChezClubDesignSystem_718b94;
  const LINKS = [{
    id: 'agenda',
    label: 'Agenda'
  }, {
    id: 'casa',
    label: 'La casa'
  }, {
    id: 'reservas',
    label: 'Reservas'
  }, {
    id: 'contacto',
    label: 'Contacto'
  }];
  function SiteHeader({
    route,
    go,
    overHero
  }) {
    const [menu, setMenu] = React.useState(false);
    const current = route === 'event' ? 'agenda' : route;
    const nav = id => {
      setMenu(false);
      if (id === 'casa' || id === 'contacto') go('home', {
        anchor: id
      });else go(id);
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "kit-header"
    }, /*#__PURE__*/React.createElement(NavBar, {
      links: LINKS,
      current: current,
      onNavigate: nav,
      onLogoClick: () => nav('home'),
      transparent: overHero,
      cta: {
        label: 'Reservar',
        onClick: () => nav('reservas')
      },
      onMenu: () => setMenu(true)
    })), menu ? /*#__PURE__*/React.createElement(MobileMenu, {
      current: current,
      nav: nav,
      onClose: () => setMenu(false)
    }) : null);
  }
  function MobileMenu({
    current,
    nav,
    onClose
  }) {
    return /*#__PURE__*/React.createElement(Pattern, {
      trama: 4,
      color: "champagne",
      opacity: 0.1,
      tileSize: 150,
      mask: "center",
      className: "kit-menu",
      style: {
        background: 'var(--surface-page)',
        position: 'fixed'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-menu__top"
    }, /*#__PURE__*/React.createElement(Logo, {
      height: 34
    }), /*#__PURE__*/React.createElement(IconButton, {
      icon: "x",
      label: "Cerrar men\xFA",
      onClick: onClose
    })), /*#__PURE__*/React.createElement("nav", {
      className: "kit-menu__links",
      "aria-label": "Men\xFA"
    }, LINKS.map(l => /*#__PURE__*/React.createElement("button", {
      key: l.id,
      type: "button",
      className: "kit-menu__link",
      "aria-current": current === l.id ? 'page' : undefined,
      onClick: () => nav(l.id)
    }, l.label))), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      fullWidth: true,
      onClick: () => nav('reservas')
    }, "Reservar mesa"), /*#__PURE__*/React.createElement("div", {
      className: "kit-menu__meta"
    }, "Recoleta \xB7 Buenos Aires"));
  }
  function SiteFooter() {
    return /*#__PURE__*/React.createElement("footer", {
      className: "kit-footer",
      id: "contacto"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kit-container kit-footer__grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Logo, {
      height: 60
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        maxWidth: '30ch',
        marginTop: 22
      }
    }, "Una casa nocturna en Recoleta. M\xFAsica, elegancia y misterio.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "D\xF3nde"), /*#__PURE__*/React.createElement("p", null, "Recoleta", /*#__PURE__*/React.createElement("br", null), "Buenos Aires"), /*#__PURE__*/React.createElement(Button, {
      variant: "link",
      size: "sm",
      iconRight: "arrow-up-right"
    }, "C\xF3mo llegar")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Cu\xE1ndo"), /*#__PURE__*/React.createElement("p", null, "Jueves a s\xE1bados", /*#__PURE__*/React.createElement("br", null), "Puertas desde las 22:30 h")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "cc-eyebrow"
    }, "Contacto"), /*#__PURE__*/React.createElement("div", {
      className: "kit-footer__social"
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "instagram",
      label: "Instagram",
      variant: "secondary"
    }), /*#__PURE__*/React.createElement(IconButton, {
      icon: "message-circle",
      label: "WhatsApp",
      variant: "secondary"
    }), /*#__PURE__*/React.createElement(IconButton, {
      icon: "mail",
      label: "Email",
      variant: "secondary"
    })))), /*#__PURE__*/React.createElement("div", {
      className: "kit-container kit-footer__legal"
    }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Chez Club \xB7 Recoleta"), /*#__PURE__*/React.createElement("span", null, "Beber con moderaci\xF3n. Prohibida la venta de alcohol a menores de 18 a\xF1os.")));
  }
  Object.assign(window, {
    SiteHeader,
    SiteFooter
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Site.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/data.js
try { (() => {
/* Chez Club web kit — sample content (ficticio). Fechas relativas a noviembre 2026. */
window.CHEZ_DATA = {
  tonight: '2026-11-12',
  events: [{
    id: 'boleros',
    name: 'Jueves de boleros',
    date: '2026-11-12',
    time: '23:00',
    doors: '22:30',
    types: ['Show en vivo'],
    status: 'Esta noche',
    statusTone: 'live',
    price: 'Desde $ 20.000',
    description: 'Un cuarteto de cuerdas y voz recorre boleros clásicos en el salón. Después, la barra sigue encendida con selección de vinilos.',
    placeholder: 'Cantante bajo luz roja, micrófono antiguo, contraluz'
  }, {
    id: 'vinilos',
    name: 'Sesión de vinilos',
    date: '2026-11-13',
    time: '00:30',
    doors: '23:30',
    types: ['DJ'],
    price: 'Lista de invitados',
    ctaLabel: 'Anotarme',
    description: 'Selección de soul, funk y disco en vinilo, de la medianoche al amanecer. Ingreso con lista hasta la 01:00 h.',
    placeholder: 'Cabina de DJ, manos sobre los discos, reflejos en la barra'
  }, {
    id: 'jazz',
    name: 'Noche de jazz en el salón',
    date: '2026-11-14',
    time: '23:30',
    doors: '22:30',
    types: ['Show en vivo', 'Jazz'],
    status: 'Últimos lugares',
    statusTone: 'accent',
    price: 'Desde $ 25.000',
    description: 'Trío de piano, contrabajo y batería en dos sets. Mesas con servicio de barra durante todo el show.',
    placeholder: 'Contrabajo y piano en penumbra, humo y luz cálida'
  }, {
    id: 'soul',
    name: 'Banda invitada: boleros y soul',
    date: '2026-11-19',
    time: '23:00',
    doors: '22:30',
    types: ['Show en vivo'],
    price: '$ 30.000',
    description: 'Una banda de siete músicos entre el bolero y el soul. Sala de pie y mesas reservadas.',
    placeholder: 'Banda completa en el escenario, bronces brillando'
  }, {
    id: 'disco',
    name: 'DJ invitado: disco y house',
    date: '2026-11-20',
    time: '01:00',
    doors: '00:00',
    types: ['DJ', 'Fiesta'],
    status: 'Agotado',
    soldOut: true,
    price: '$ 18.000',
    description: 'Set extendido de disco y house. Entradas agotadas; consultá por lista de espera en la puerta.',
    placeholder: 'Pista llena, bola de espejos, destellos rojos'
  }, {
    id: 'piano',
    name: 'Piano bar de medianoche',
    date: '2026-11-21',
    time: '00:00',
    doors: '23:00',
    types: ['Show en vivo'],
    price: 'Desde $ 20.000',
    description: 'Piano en vivo para acompañar la barra. Una noche para quedarse conversando.',
    placeholder: 'Piano de cola, copas sobre la tapa, luz baja'
  }, {
    id: 'gala',
    name: 'Gala de fin de mes',
    date: '2026-11-28',
    time: '23:30',
    doors: '23:00',
    types: ['Fiesta', 'DJ'],
    status: 'Nuevo',
    statusTone: 'default',
    price: 'Desde $ 35.000',
    description: 'Cierre de mes con banda en vivo y DJ hasta el amanecer. Dress code elegante.',
    placeholder: 'Invitados elegantes brindando, destellos y sombras'
  }],
  tickets: [{
    id: 'general',
    label: 'Entrada general',
    description: 'Acceso al salón y a la barra',
    price: 25000
  }, {
    id: 'mesa',
    label: 'Mesa para 4',
    description: 'Ubicación frente al escenario · consumo incluido',
    price: 140000
  }, {
    id: 'barra',
    label: 'Barra',
    description: 'Lugar reservado en la barra',
    price: 30000
  }],
  reservationTypes: [{
    id: 'mesa',
    label: 'Mesa',
    description: 'De 2 a 8 personas · consumo mínimo por mesa',
    aside: 'Desde $ 120.000'
  }, {
    id: 'barra',
    label: 'Barra',
    description: 'Hasta 4 personas · sin consumo mínimo',
    aside: 'Sin cargo'
  }, {
    id: 'lista',
    label: 'Lista de invitados',
    description: 'Ingreso hasta la 01:00 h',
    aside: 'Sin cargo'
  }],
  times: ['22:30 h', '23:00 h', '23:30 h', '00:00 h', '00:30 h', '01:00 h']
};
(function () {
  var WD = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var WDS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  var MO = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var MOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var d = function (s) {
    return new Date(s + 'T12:00:00');
  };
  var cap = function (s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
  window.CHEZ_FMT = {
    money: function (n) {
      return '$ ' + n.toLocaleString('es-AR');
    },
    weekday: function (s) {
      return WD[d(s).getDay()];
    },
    day: function (s) {
      return d(s).getDate();
    },
    long: function (s) {
      var x = d(s);
      return cap(WD[x.getDay()]) + ' ' + x.getDate() + ' de ' + MO[x.getMonth()];
    },
    short: function (s) {
      var x = d(s);
      return WDS[x.getDay()] + ' ' + x.getDate() + ' ' + MOS[x.getMonth()];
    }
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Frame = __ds_scope.Frame;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Ornament = __ds_scope.Ornament;

__ds_ns.Pattern = __ds_scope.Pattern;

__ds_ns.Texture = __ds_scope.Texture;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.EventCard = __ds_scope.EventCard;

__ds_ns.EventDate = __ds_scope.EventDate;

__ds_ns.EventRow = __ds_scope.EventRow;

__ds_ns.PhotoPlaceholder = __ds_scope.PhotoPlaceholder;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
