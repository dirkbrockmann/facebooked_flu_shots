(function(){"use strict";try{if(typeof document<"u"){var t=document.createElement("style");t.appendChild(document.createTextNode('/*! tailwindcss v4.1.16 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--tw-font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--tw-color-black:#000;--tw-color-white:#fff;--tw-spacing:.25rem;--tw-container-5xl:64rem;--tw-text-2xl:1.5rem;--tw-text-2xl--line-height:calc(2/1.5);--tw-text-3xl:1.875rem;--tw-text-3xl--line-height: 1.2 ;--tw-text-5xl:3rem;--tw-text-5xl--line-height:1;--tw-font-weight-light:300}}@layer base,components;@layer utilities{.tw\\:m-8{margin:calc(var(--tw-spacing)*8)}.tw\\:grid{display:grid}.tw\\:max-w-5xl{max-width:var(--tw-container-5xl)}.tw\\:grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.tw\\:border-1{border-style:var(--tw-border-style);border-width:1px}.tw\\:bg-white{background-color:var(--tw-color-white)}.tw\\:p-0{padding:calc(var(--tw-spacing)*0)}.tw\\:px-1{padding-inline:calc(var(--tw-spacing)*1)}.tw\\:px-10{padding-inline:calc(var(--tw-spacing)*10)}.tw\\:font-sans{font-family:var(--tw-font-sans)}.tw\\:text-2xl{font-size:var(--tw-text-2xl);line-height:var(--tw-leading,var(--tw-text-2xl--line-height))}.tw\\:text-3xl{font-size:var(--tw-text-3xl);line-height:var(--tw-leading,var(--tw-text-3xl--line-height))}.tw\\:text-5xl{font-size:var(--tw-text-5xl);line-height:var(--tw-leading,var(--tw-text-5xl--line-height))}.tw\\:font-light{--tw-font-weight:var(--tw-font-weight-light);font-weight:var(--tw-font-weight-light)}.tw\\:text-black{color:var(--tw-color-black)}@media(min-width:40rem){.tw\\:sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.tw\\:sm\\:gap-8{gap:calc(var(--tw-spacing)*8)}.tw\\:sm\\:p-0{padding:calc(var(--tw-spacing)*0)}}@media(prefers-color-scheme:dark){.tw\\:dark\\:border-white{border-color:var(--tw-color-white)}.tw\\:dark\\:bg-black{background-color:var(--tw-color-black)}.tw\\:dark\\:text-white{color:var(--tw-color-white)}}.debug-grid-16{background-image:linear-gradient(90deg,#0000ff1a 1px,#0000 1px),linear-gradient(#0000ff1a 1px,#0000 1px);background-repeat:repeat;background-size:6.25% 6.25%,6.25% 6.25%}}.explorable *,.explorable :before,.explorable :after{box-sizing:border-box}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}._displayPanel_16jlp_1,._controlPanel_16jlp_8{display:block;line-height:0;box-sizing:border-box}._displayPanel_16jlp_1>canvas,._displayPanel_16jlp_1>svg,._controlPanel_16jlp_8>svg,._controlPanel_16jlp_8>canvas{display:block;box-sizing:border-box}._inactive_16jlp_33,._inactive_16jlp_33 *{opacity:0;pointer-events:none}._edge_16jlp_41{stroke:#505050;stroke-width:.5px}._man_16jlp_46{fill:gray;stroke:#000}._vacc_16jlp_52{fill:#add8e6}._herd_16jlp_60{fill:green}._giant_16jlp_64{fill:#8b0000}@media(prefers-color-scheme:dark){._vaccination_label_16jlp_56,._button_label_16jlp_25,._legend_label_16jlp_29{fill:#d3d3d3}}')),document.head.appendChild(t)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
const Ju = {
  display_type: "svg",
  // either svg or canvas depending on explorable
  debug: !1,
  // if set to true, draws dots on the control panel to help widget placement
  debug_lattice: "debug-grid-16",
  controls_grid: { nx: 12, ny: 12 },
  display_size: { width: 500, height: 500 },
  controls_size: { width: 480, height: 480 },
  display_class: "tw:border-1 tw-border-black tw:dark:border-white tw:p-0",
  controls_class: "tw:p-0",
  container_class: "tw:font-sans tw:font-light tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:sm:gap-8 tw:px-1 tw:sm:p-0 tw:m-8"
};
function pe(t, n) {
  return t == null || n == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function Qu(t, n) {
  return t == null || n == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function ja(t) {
  let n, e, r;
  t.length !== 2 ? (n = pe, e = (s, l) => pe(t(s), l), r = (s, l) => t(s) - l) : (n = t === pe || t === Qu ? t : tl, e = t, r = t);
  function i(s, l, u = 0, c = s.length) {
    if (u < c) {
      if (n(l, l) !== 0) return c;
      do {
        const h = u + c >>> 1;
        e(s[h], l) < 0 ? u = h + 1 : c = h;
      } while (u < c);
    }
    return u;
  }
  function o(s, l, u = 0, c = s.length) {
    if (u < c) {
      if (n(l, l) !== 0) return c;
      do {
        const h = u + c >>> 1;
        e(s[h], l) <= 0 ? u = h + 1 : c = h;
      } while (u < c);
    }
    return u;
  }
  function a(s, l, u = 0, c = s.length) {
    const h = i(s, l, u, c - 1);
    return h > u && r(s[h - 1], l) > -r(s[h], l) ? h - 1 : h;
  }
  return { left: i, center: a, right: o };
}
function tl() {
  return 0;
}
function nl(t) {
  return t === null ? NaN : +t;
}
const el = ja(pe), rl = el.right;
ja(nl).center;
const il = Math.sqrt(50), ol = Math.sqrt(10), al = Math.sqrt(2);
function be(t, n, e) {
  const r = (n - t) / Math.max(0, e), i = Math.floor(Math.log10(r)), o = r / Math.pow(10, i), a = o >= il ? 10 : o >= ol ? 5 : o >= al ? 2 : 1;
  let s, l, u;
  return i < 0 ? (u = Math.pow(10, -i) / a, s = Math.round(t * u), l = Math.round(n * u), s / u < t && ++s, l / u > n && --l, u = -u) : (u = Math.pow(10, i) * a, s = Math.round(t / u), l = Math.round(n / u), s * u < t && ++s, l * u > n && --l), l < s && 0.5 <= e && e < 2 ? be(t, n, e * 2) : [s, l, u];
}
function sl(t, n, e) {
  if (n = +n, t = +t, e = +e, !(e > 0)) return [];
  if (t === n) return [t];
  const r = n < t, [i, o, a] = r ? be(n, t, e) : be(t, n, e);
  if (!(o >= i)) return [];
  const s = o - i + 1, l = new Array(s);
  if (r)
    if (a < 0) for (let u = 0; u < s; ++u) l[u] = (o - u) / -a;
    else for (let u = 0; u < s; ++u) l[u] = (o - u) * a;
  else if (a < 0) for (let u = 0; u < s; ++u) l[u] = (i + u) / -a;
  else for (let u = 0; u < s; ++u) l[u] = (i + u) * a;
  return l;
}
function kr(t, n, e) {
  return n = +n, t = +t, e = +e, be(t, n, e)[2];
}
function ul(t, n, e) {
  n = +n, t = +t, e = +e;
  const r = n < t, i = r ? kr(n, t, e) : kr(t, n, e);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function ll(t, n) {
  let e;
  if (n === void 0)
    for (const r of t)
      r != null && (e < r || e === void 0 && r >= r) && (e = r);
  else {
    let r = -1;
    for (let i of t)
      (i = n(i, ++r, t)) != null && (e < i || e === void 0 && i >= i) && (e = i);
  }
  return e;
}
var cl = { value: () => {
} };
function He() {
  for (var t = 0, n = arguments.length, e = {}, r; t < n; ++t) {
    if (!(r = arguments[t] + "") || r in e || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    e[r] = [];
  }
  return new de(e);
}
function de(t) {
  this._ = t;
}
function fl(t, n) {
  return t.trim().split(/^|\s+/).map(function(e) {
    var r = "", i = e.indexOf(".");
    if (i >= 0 && (r = e.slice(i + 1), e = e.slice(0, i)), e && !n.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    return { type: e, name: r };
  });
}
de.prototype = He.prototype = {
  constructor: de,
  on: function(t, n) {
    var e = this._, r = fl(t + "", e), i, o = -1, a = r.length;
    if (arguments.length < 2) {
      for (; ++o < a; ) if ((i = (t = r[o]).type) && (i = hl(e[i], t.name))) return i;
      return;
    }
    if (n != null && typeof n != "function") throw new Error("invalid callback: " + n);
    for (; ++o < a; )
      if (i = (t = r[o]).type) e[i] = Ki(e[i], t.name, n);
      else if (n == null) for (i in e) e[i] = Ki(e[i], t.name, null);
    return this;
  },
  copy: function() {
    var t = {}, n = this._;
    for (var e in n) t[e] = n[e].slice();
    return new de(t);
  },
  call: function(t, n) {
    if ((i = arguments.length - 2) > 0) for (var e = new Array(i), r = 0, i, o; r < i; ++r) e[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (o = this._[t], r = 0, i = o.length; r < i; ++r) o[r].value.apply(n, e);
  },
  apply: function(t, n, e) {
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (var r = this._[t], i = 0, o = r.length; i < o; ++i) r[i].value.apply(n, e);
  }
};
function hl(t, n) {
  for (var e = 0, r = t.length, i; e < r; ++e)
    if ((i = t[e]).name === n)
      return i.value;
}
function Ki(t, n, e) {
  for (var r = 0, i = t.length; r < i; ++r)
    if (t[r].name === n) {
      t[r] = cl, t = t.slice(0, r).concat(t.slice(r + 1));
      break;
    }
  return e != null && t.push({ name: n, value: e }), t;
}
var Tr = "http://www.w3.org/1999/xhtml";
const Wi = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Tr,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ue(t) {
  var n = t += "", e = n.indexOf(":");
  return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), Wi.hasOwnProperty(n) ? { space: Wi[n], local: t } : t;
}
function pl(t) {
  return function() {
    var n = this.ownerDocument, e = this.namespaceURI;
    return e === Tr && n.documentElement.namespaceURI === Tr ? n.createElement(t) : n.createElementNS(e, t);
  };
}
function dl(t) {
  return function() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  };
}
function Da(t) {
  var n = Ue(t);
  return (n.local ? dl : pl)(n);
}
function gl() {
}
function ci(t) {
  return t == null ? gl : function() {
    return this.querySelector(t);
  };
}
function yl(t) {
  typeof t != "function" && (t = ci(t));
  for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = n[i], a = o.length, s = r[i] = new Array(a), l, u, c = 0; c < a; ++c)
      (l = o[c]) && (u = t.call(l, l.__data__, c, o)) && ("__data__" in l && (u.__data__ = l.__data__), s[c] = u);
  return new K(r, this._parents);
}
function _l(t) {
  return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
}
function vl() {
  return [];
}
function Fa(t) {
  return t == null ? vl : function() {
    return this.querySelectorAll(t);
  };
}
function ml(t) {
  return function() {
    return _l(t.apply(this, arguments));
  };
}
function wl(t) {
  typeof t == "function" ? t = ml(t) : t = Fa(t);
  for (var n = this._groups, e = n.length, r = [], i = [], o = 0; o < e; ++o)
    for (var a = n[o], s = a.length, l, u = 0; u < s; ++u)
      (l = a[u]) && (r.push(t.call(l, l.__data__, u, a)), i.push(l));
  return new K(r, i);
}
function La(t) {
  return function() {
    return this.matches(t);
  };
}
function qa(t) {
  return function(n) {
    return n.matches(t);
  };
}
var bl = Array.prototype.find;
function xl(t) {
  return function() {
    return bl.call(this.children, t);
  };
}
function Ml() {
  return this.firstElementChild;
}
function Al(t) {
  return this.select(t == null ? Ml : xl(typeof t == "function" ? t : qa(t)));
}
var $l = Array.prototype.filter;
function Nl() {
  return Array.from(this.children);
}
function kl(t) {
  return function() {
    return $l.call(this.children, t);
  };
}
function Tl(t) {
  return this.selectAll(t == null ? Nl : kl(typeof t == "function" ? t : qa(t)));
}
function Sl(t) {
  typeof t != "function" && (t = La(t));
  for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = n[i], a = o.length, s = r[i] = [], l, u = 0; u < a; ++u)
      (l = o[u]) && t.call(l, l.__data__, u, o) && s.push(l);
  return new K(r, this._parents);
}
function Xa(t) {
  return new Array(t.length);
}
function El() {
  return new K(this._enter || this._groups.map(Xa), this._parents);
}
function xe(t, n) {
  this.ownerDocument = t.ownerDocument, this.namespaceURI = t.namespaceURI, this._next = null, this._parent = t, this.__data__ = n;
}
xe.prototype = {
  constructor: xe,
  appendChild: function(t) {
    return this._parent.insertBefore(t, this._next);
  },
  insertBefore: function(t, n) {
    return this._parent.insertBefore(t, n);
  },
  querySelector: function(t) {
    return this._parent.querySelector(t);
  },
  querySelectorAll: function(t) {
    return this._parent.querySelectorAll(t);
  }
};
function Pl(t) {
  return function() {
    return t;
  };
}
function Ol(t, n, e, r, i, o) {
  for (var a = 0, s, l = n.length, u = o.length; a < u; ++a)
    (s = n[a]) ? (s.__data__ = o[a], r[a] = s) : e[a] = new xe(t, o[a]);
  for (; a < l; ++a)
    (s = n[a]) && (i[a] = s);
}
function zl(t, n, e, r, i, o, a) {
  var s, l, u = /* @__PURE__ */ new Map(), c = n.length, h = o.length, f = new Array(c), p;
  for (s = 0; s < c; ++s)
    (l = n[s]) && (f[s] = p = a.call(l, l.__data__, s, n) + "", u.has(p) ? i[s] = l : u.set(p, l));
  for (s = 0; s < h; ++s)
    p = a.call(t, o[s], s, o) + "", (l = u.get(p)) ? (r[s] = l, l.__data__ = o[s], u.delete(p)) : e[s] = new xe(t, o[s]);
  for (s = 0; s < c; ++s)
    (l = n[s]) && u.get(f[s]) === l && (i[s] = l);
}
function Cl(t) {
  return t.__data__;
}
function Il(t, n) {
  if (!arguments.length) return Array.from(this, Cl);
  var e = n ? zl : Ol, r = this._parents, i = this._groups;
  typeof t != "function" && (t = Pl(t));
  for (var o = i.length, a = new Array(o), s = new Array(o), l = new Array(o), u = 0; u < o; ++u) {
    var c = r[u], h = i[u], f = h.length, p = Rl(t.call(c, c && c.__data__, u, r)), g = p.length, _ = s[u] = new Array(g), v = a[u] = new Array(g), m = l[u] = new Array(f);
    e(c, h, _, v, m, p, n);
    for (var y = 0, x = 0, d, w; y < g; ++y)
      if (d = _[y]) {
        for (y >= x && (x = y + 1); !(w = v[x]) && ++x < g; ) ;
        d._next = w || null;
      }
  }
  return a = new K(a, r), a._enter = s, a._exit = l, a;
}
function Rl(t) {
  return typeof t == "object" && "length" in t ? t : Array.from(t);
}
function jl() {
  return new K(this._exit || this._groups.map(Xa), this._parents);
}
function Dl(t, n, e) {
  var r = this.enter(), i = this, o = this.exit();
  return typeof t == "function" ? (r = t(r), r && (r = r.selection())) : r = r.append(t + ""), n != null && (i = n(i), i && (i = i.selection())), e == null ? o.remove() : e(o), r && i ? r.merge(i).order() : i;
}
function Fl(t) {
  for (var n = t.selection ? t.selection() : t, e = this._groups, r = n._groups, i = e.length, o = r.length, a = Math.min(i, o), s = new Array(i), l = 0; l < a; ++l)
    for (var u = e[l], c = r[l], h = u.length, f = s[l] = new Array(h), p, g = 0; g < h; ++g)
      (p = u[g] || c[g]) && (f[g] = p);
  for (; l < i; ++l)
    s[l] = e[l];
  return new K(s, this._parents);
}
function Ll() {
  for (var t = this._groups, n = -1, e = t.length; ++n < e; )
    for (var r = t[n], i = r.length - 1, o = r[i], a; --i >= 0; )
      (a = r[i]) && (o && a.compareDocumentPosition(o) ^ 4 && o.parentNode.insertBefore(a, o), o = a);
  return this;
}
function ql(t) {
  t || (t = Xl);
  function n(h, f) {
    return h && f ? t(h.__data__, f.__data__) : !h - !f;
  }
  for (var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o) {
    for (var a = e[o], s = a.length, l = i[o] = new Array(s), u, c = 0; c < s; ++c)
      (u = a[c]) && (l[c] = u);
    l.sort(n);
  }
  return new K(i, this._parents).order();
}
function Xl(t, n) {
  return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function Bl() {
  var t = arguments[0];
  return arguments[0] = this, t.apply(null, arguments), this;
}
function Hl() {
  return Array.from(this);
}
function Ul() {
  for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
    for (var r = t[n], i = 0, o = r.length; i < o; ++i) {
      var a = r[i];
      if (a) return a;
    }
  return null;
}
function Yl() {
  let t = 0;
  for (const n of this) ++t;
  return t;
}
function Vl() {
  return !this.node();
}
function Gl(t) {
  for (var n = this._groups, e = 0, r = n.length; e < r; ++e)
    for (var i = n[e], o = 0, a = i.length, s; o < a; ++o)
      (s = i[o]) && t.call(s, s.__data__, o, i);
  return this;
}
function Kl(t) {
  return function() {
    this.removeAttribute(t);
  };
}
function Wl(t) {
  return function() {
    this.removeAttributeNS(t.space, t.local);
  };
}
function Zl(t, n) {
  return function() {
    this.setAttribute(t, n);
  };
}
function Jl(t, n) {
  return function() {
    this.setAttributeNS(t.space, t.local, n);
  };
}
function Ql(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    e == null ? this.removeAttribute(t) : this.setAttribute(t, e);
  };
}
function tc(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    e == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, e);
  };
}
function nc(t, n) {
  var e = Ue(t);
  if (arguments.length < 2) {
    var r = this.node();
    return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
  }
  return this.each((n == null ? e.local ? Wl : Kl : typeof n == "function" ? e.local ? tc : Ql : e.local ? Jl : Zl)(e, n));
}
function Ba(t) {
  return t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView;
}
function ec(t) {
  return function() {
    this.style.removeProperty(t);
  };
}
function rc(t, n, e) {
  return function() {
    this.style.setProperty(t, n, e);
  };
}
function ic(t, n, e) {
  return function() {
    var r = n.apply(this, arguments);
    r == null ? this.style.removeProperty(t) : this.style.setProperty(t, r, e);
  };
}
function oc(t, n, e) {
  return arguments.length > 1 ? this.each((n == null ? ec : typeof n == "function" ? ic : rc)(t, n, e ?? "")) : tn(this.node(), t);
}
function tn(t, n) {
  return t.style.getPropertyValue(n) || Ba(t).getComputedStyle(t, null).getPropertyValue(n);
}
function ac(t) {
  return function() {
    delete this[t];
  };
}
function sc(t, n) {
  return function() {
    this[t] = n;
  };
}
function uc(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    e == null ? delete this[t] : this[t] = e;
  };
}
function lc(t, n) {
  return arguments.length > 1 ? this.each((n == null ? ac : typeof n == "function" ? uc : sc)(t, n)) : this.node()[t];
}
function Ha(t) {
  return t.trim().split(/^|\s+/);
}
function fi(t) {
  return t.classList || new Ua(t);
}
function Ua(t) {
  this._node = t, this._names = Ha(t.getAttribute("class") || "");
}
Ua.prototype = {
  add: function(t) {
    var n = this._names.indexOf(t);
    n < 0 && (this._names.push(t), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(t) {
    var n = this._names.indexOf(t);
    n >= 0 && (this._names.splice(n, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(t) {
    return this._names.indexOf(t) >= 0;
  }
};
function Ya(t, n) {
  for (var e = fi(t), r = -1, i = n.length; ++r < i; ) e.add(n[r]);
}
function Va(t, n) {
  for (var e = fi(t), r = -1, i = n.length; ++r < i; ) e.remove(n[r]);
}
function cc(t) {
  return function() {
    Ya(this, t);
  };
}
function fc(t) {
  return function() {
    Va(this, t);
  };
}
function hc(t, n) {
  return function() {
    (n.apply(this, arguments) ? Ya : Va)(this, t);
  };
}
function pc(t, n) {
  var e = Ha(t + "");
  if (arguments.length < 2) {
    for (var r = fi(this.node()), i = -1, o = e.length; ++i < o; ) if (!r.contains(e[i])) return !1;
    return !0;
  }
  return this.each((typeof n == "function" ? hc : n ? cc : fc)(e, n));
}
function dc() {
  this.textContent = "";
}
function gc(t) {
  return function() {
    this.textContent = t;
  };
}
function yc(t) {
  return function() {
    var n = t.apply(this, arguments);
    this.textContent = n ?? "";
  };
}
function _c(t) {
  return arguments.length ? this.each(t == null ? dc : (typeof t == "function" ? yc : gc)(t)) : this.node().textContent;
}
function vc() {
  this.innerHTML = "";
}
function mc(t) {
  return function() {
    this.innerHTML = t;
  };
}
function wc(t) {
  return function() {
    var n = t.apply(this, arguments);
    this.innerHTML = n ?? "";
  };
}
function bc(t) {
  return arguments.length ? this.each(t == null ? vc : (typeof t == "function" ? wc : mc)(t)) : this.node().innerHTML;
}
function xc() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Mc() {
  return this.each(xc);
}
function Ac() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function $c() {
  return this.each(Ac);
}
function Nc(t) {
  var n = typeof t == "function" ? t : Da(t);
  return this.select(function() {
    return this.appendChild(n.apply(this, arguments));
  });
}
function kc() {
  return null;
}
function Tc(t, n) {
  var e = typeof t == "function" ? t : Da(t), r = n == null ? kc : typeof n == "function" ? n : ci(n);
  return this.select(function() {
    return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function Sc() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
function Ec() {
  return this.each(Sc);
}
function Pc() {
  var t = this.cloneNode(!1), n = this.parentNode;
  return n ? n.insertBefore(t, this.nextSibling) : t;
}
function Oc() {
  var t = this.cloneNode(!0), n = this.parentNode;
  return n ? n.insertBefore(t, this.nextSibling) : t;
}
function zc(t) {
  return this.select(t ? Oc : Pc);
}
function Cc(t) {
  return arguments.length ? this.property("__data__", t) : this.node().__data__;
}
function Ic(t) {
  return function(n) {
    t.call(this, n, this.__data__);
  };
}
function Rc(t) {
  return t.trim().split(/^|\s+/).map(function(n) {
    var e = "", r = n.indexOf(".");
    return r >= 0 && (e = n.slice(r + 1), n = n.slice(0, r)), { type: n, name: e };
  });
}
function jc(t) {
  return function() {
    var n = this.__on;
    if (n) {
      for (var e = 0, r = -1, i = n.length, o; e < i; ++e)
        o = n[e], (!t.type || o.type === t.type) && o.name === t.name ? this.removeEventListener(o.type, o.listener, o.options) : n[++r] = o;
      ++r ? n.length = r : delete this.__on;
    }
  };
}
function Dc(t, n, e) {
  return function() {
    var r = this.__on, i, o = Ic(n);
    if (r) {
      for (var a = 0, s = r.length; a < s; ++a)
        if ((i = r[a]).type === t.type && i.name === t.name) {
          this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = o, i.options = e), i.value = n;
          return;
        }
    }
    this.addEventListener(t.type, o, e), i = { type: t.type, name: t.name, value: n, listener: o, options: e }, r ? r.push(i) : this.__on = [i];
  };
}
function Fc(t, n, e) {
  var r = Rc(t + ""), i, o = r.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, u = s.length, c; l < u; ++l)
        for (i = 0, c = s[l]; i < o; ++i)
          if ((a = r[i]).type === c.type && a.name === c.name)
            return c.value;
    }
    return;
  }
  for (s = n ? Dc : jc, i = 0; i < o; ++i) this.each(s(r[i], n, e));
  return this;
}
function Ga(t, n, e) {
  var r = Ba(t), i = r.CustomEvent;
  typeof i == "function" ? i = new i(n, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(n, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(n, !1, !1)), t.dispatchEvent(i);
}
function Lc(t, n) {
  return function() {
    return Ga(this, t, n);
  };
}
function qc(t, n) {
  return function() {
    return Ga(this, t, n.apply(this, arguments));
  };
}
function Xc(t, n) {
  return this.each((typeof n == "function" ? qc : Lc)(t, n));
}
function* Bc() {
  for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
    for (var r = t[n], i = 0, o = r.length, a; i < o; ++i)
      (a = r[i]) && (yield a);
}
var Ka = [null];
function K(t, n) {
  this._groups = t, this._parents = n;
}
function Yn() {
  return new K([[document.documentElement]], Ka);
}
function Hc() {
  return this;
}
K.prototype = Yn.prototype = {
  constructor: K,
  select: yl,
  selectAll: wl,
  selectChild: Al,
  selectChildren: Tl,
  filter: Sl,
  data: Il,
  enter: El,
  exit: jl,
  join: Dl,
  merge: Fl,
  selection: Hc,
  order: Ll,
  sort: ql,
  call: Bl,
  nodes: Hl,
  node: Ul,
  size: Yl,
  empty: Vl,
  each: Gl,
  attr: nc,
  style: oc,
  property: lc,
  classed: pc,
  text: _c,
  html: bc,
  raise: Mc,
  lower: $c,
  append: Nc,
  insert: Tc,
  remove: Ec,
  clone: zc,
  datum: Cc,
  on: Fc,
  dispatch: Xc,
  [Symbol.iterator]: Bc
};
function Pn(t) {
  return typeof t == "string" ? new K([[document.querySelector(t)]], [document.documentElement]) : new K([[t]], Ka);
}
function Uc(t) {
  let n;
  for (; n = t.sourceEvent; ) t = n;
  return t;
}
function Zi(t, n) {
  if (t = Uc(t), n === void 0 && (n = t.currentTarget), n) {
    var e = n.ownerSVGElement || n;
    if (e.createSVGPoint) {
      var r = e.createSVGPoint();
      return r.x = t.clientX, r.y = t.clientY, r = r.matrixTransform(n.getScreenCTM().inverse()), [r.x, r.y];
    }
    if (n.getBoundingClientRect) {
      var i = n.getBoundingClientRect();
      return [t.clientX - i.left - n.clientLeft, t.clientY - i.top - n.clientTop];
    }
  }
  return [t.pageX, t.pageY];
}
const Yc = { passive: !1 }, On = { capture: !0, passive: !1 };
function fr(t) {
  t.stopImmediatePropagation();
}
function Wt(t) {
  t.preventDefault(), t.stopImmediatePropagation();
}
function Vc(t) {
  var n = t.document.documentElement, e = Pn(t).on("dragstart.drag", Wt, On);
  "onselectstart" in n ? e.on("selectstart.drag", Wt, On) : (n.__noselect = n.style.MozUserSelect, n.style.MozUserSelect = "none");
}
function Gc(t, n) {
  var e = t.document.documentElement, r = Pn(t).on("dragstart.drag", null);
  n && (r.on("click.drag", Wt, On), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in e ? r.on("selectstart.drag", null) : (e.style.MozUserSelect = e.__noselect, delete e.__noselect);
}
const te = (t) => () => t;
function Sr(t, {
  sourceEvent: n,
  subject: e,
  target: r,
  identifier: i,
  active: o,
  x: a,
  y: s,
  dx: l,
  dy: u,
  dispatch: c
}) {
  Object.defineProperties(this, {
    type: { value: t, enumerable: !0, configurable: !0 },
    sourceEvent: { value: n, enumerable: !0, configurable: !0 },
    subject: { value: e, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: i, enumerable: !0, configurable: !0 },
    active: { value: o, enumerable: !0, configurable: !0 },
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: u, enumerable: !0, configurable: !0 },
    _: { value: c }
  });
}
Sr.prototype.on = function() {
  var t = this._.on.apply(this._, arguments);
  return t === this._ ? this : t;
};
function Kc(t) {
  return !t.ctrlKey && !t.button;
}
function Wc() {
  return this.parentNode;
}
function Zc(t, n) {
  return n ?? { x: t.x, y: t.y };
}
function Jc() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Qc() {
  var t = Kc, n = Wc, e = Zc, r = Jc, i = {}, o = He("start", "drag", "end"), a = 0, s, l, u, c, h = 0;
  function f(d) {
    d.on("mousedown.drag", p).filter(r).on("touchstart.drag", v).on("touchmove.drag", m, Yc).on("touchend.drag touchcancel.drag", y).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(d, w) {
    if (!(c || !t.call(this, d, w))) {
      var M = x(this, n.call(this, d, w), d, w, "mouse");
      M && (Pn(d.view).on("mousemove.drag", g, On).on("mouseup.drag", _, On), Vc(d.view), fr(d), u = !1, s = d.clientX, l = d.clientY, M("start", d));
    }
  }
  function g(d) {
    if (Wt(d), !u) {
      var w = d.clientX - s, M = d.clientY - l;
      u = w * w + M * M > h;
    }
    i.mouse("drag", d);
  }
  function _(d) {
    Pn(d.view).on("mousemove.drag mouseup.drag", null), Gc(d.view, u), Wt(d), i.mouse("end", d);
  }
  function v(d, w) {
    if (t.call(this, d, w)) {
      var M = d.changedTouches, A = n.call(this, d, w), N = M.length, E, z;
      for (E = 0; E < N; ++E)
        (z = x(this, A, d, w, M[E].identifier, M[E])) && (fr(d), z("start", d, M[E]));
    }
  }
  function m(d) {
    var w = d.changedTouches, M = w.length, A, N;
    for (A = 0; A < M; ++A)
      (N = i[w[A].identifier]) && (Wt(d), N("drag", d, w[A]));
  }
  function y(d) {
    var w = d.changedTouches, M = w.length, A, N;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), A = 0; A < M; ++A)
      (N = i[w[A].identifier]) && (fr(d), N("end", d, w[A]));
  }
  function x(d, w, M, A, N, E) {
    var z = o.copy(), b = Zi(E || M, w), D, T, j;
    if ((j = e.call(d, new Sr("beforestart", {
      sourceEvent: M,
      target: f,
      identifier: N,
      active: a,
      x: b[0],
      y: b[1],
      dx: 0,
      dy: 0,
      dispatch: z
    }), A)) != null)
      return D = j.x - b[0] || 0, T = j.y - b[1] || 0, function ft(L, q, V) {
        var C = b, Et;
        switch (L) {
          case "start":
            i[N] = ft, Et = a++;
            break;
          case "end":
            delete i[N], --a;
          // falls through
          case "drag":
            b = Zi(V || q, w), Et = a;
            break;
        }
        z.call(
          L,
          d,
          new Sr(L, {
            sourceEvent: q,
            subject: j,
            target: f,
            identifier: N,
            active: Et,
            x: b[0] + D,
            y: b[1] + T,
            dx: b[0] - C[0],
            dy: b[1] - C[1],
            dispatch: z
          }),
          A
        );
      };
  }
  return f.filter = function(d) {
    return arguments.length ? (t = typeof d == "function" ? d : te(!!d), f) : t;
  }, f.container = function(d) {
    return arguments.length ? (n = typeof d == "function" ? d : te(d), f) : n;
  }, f.subject = function(d) {
    return arguments.length ? (e = typeof d == "function" ? d : te(d), f) : e;
  }, f.touchable = function(d) {
    return arguments.length ? (r = typeof d == "function" ? d : te(!!d), f) : r;
  }, f.on = function() {
    var d = o.on.apply(o, arguments);
    return d === o ? f : d;
  }, f.clickDistance = function(d) {
    return arguments.length ? (h = (d = +d) * d, f) : Math.sqrt(h);
  }, f;
}
function hi(t, n, e) {
  t.prototype = n.prototype = e, e.constructor = t;
}
function Wa(t, n) {
  var e = Object.create(t.prototype);
  for (var r in n) e[r] = n[r];
  return e;
}
function Vn() {
}
var zn = 0.7, Me = 1 / zn, Zt = "\\s*([+-]?\\d+)\\s*", Cn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", at = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", tf = /^#([0-9a-f]{3,8})$/, nf = new RegExp(`^rgb\\(${Zt},${Zt},${Zt}\\)$`), ef = new RegExp(`^rgb\\(${at},${at},${at}\\)$`), rf = new RegExp(`^rgba\\(${Zt},${Zt},${Zt},${Cn}\\)$`), of = new RegExp(`^rgba\\(${at},${at},${at},${Cn}\\)$`), af = new RegExp(`^hsl\\(${Cn},${at},${at}\\)$`), sf = new RegExp(`^hsla\\(${Cn},${at},${at},${Cn}\\)$`), Ji = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
hi(Vn, Dt, {
  copy(t) {
    return Object.assign(new this.constructor(), this, t);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Qi,
  // Deprecated! Use color.formatHex.
  formatHex: Qi,
  formatHex8: uf,
  formatHsl: lf,
  formatRgb: to,
  toString: to
});
function Qi() {
  return this.rgb().formatHex();
}
function uf() {
  return this.rgb().formatHex8();
}
function lf() {
  return Za(this).formatHsl();
}
function to() {
  return this.rgb().formatRgb();
}
function Dt(t) {
  var n, e;
  return t = (t + "").trim().toLowerCase(), (n = tf.exec(t)) ? (e = n[1].length, n = parseInt(n[1], 16), e === 6 ? no(n) : e === 3 ? new U(n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | n & 240, (n & 15) << 4 | n & 15, 1) : e === 8 ? ne(n >> 24 & 255, n >> 16 & 255, n >> 8 & 255, (n & 255) / 255) : e === 4 ? ne(n >> 12 & 15 | n >> 8 & 240, n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | n & 240, ((n & 15) << 4 | n & 15) / 255) : null) : (n = nf.exec(t)) ? new U(n[1], n[2], n[3], 1) : (n = ef.exec(t)) ? new U(n[1] * 255 / 100, n[2] * 255 / 100, n[3] * 255 / 100, 1) : (n = rf.exec(t)) ? ne(n[1], n[2], n[3], n[4]) : (n = of.exec(t)) ? ne(n[1] * 255 / 100, n[2] * 255 / 100, n[3] * 255 / 100, n[4]) : (n = af.exec(t)) ? io(n[1], n[2] / 100, n[3] / 100, 1) : (n = sf.exec(t)) ? io(n[1], n[2] / 100, n[3] / 100, n[4]) : Ji.hasOwnProperty(t) ? no(Ji[t]) : t === "transparent" ? new U(NaN, NaN, NaN, 0) : null;
}
function no(t) {
  return new U(t >> 16 & 255, t >> 8 & 255, t & 255, 1);
}
function ne(t, n, e, r) {
  return r <= 0 && (t = n = e = NaN), new U(t, n, e, r);
}
function cf(t) {
  return t instanceof Vn || (t = Dt(t)), t ? (t = t.rgb(), new U(t.r, t.g, t.b, t.opacity)) : new U();
}
function Er(t, n, e, r) {
  return arguments.length === 1 ? cf(t) : new U(t, n, e, r ?? 1);
}
function U(t, n, e, r) {
  this.r = +t, this.g = +n, this.b = +e, this.opacity = +r;
}
hi(U, Er, Wa(Vn, {
  brighter(t) {
    return t = t == null ? Me : Math.pow(Me, t), new U(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? zn : Math.pow(zn, t), new U(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new U(Rt(this.r), Rt(this.g), Rt(this.b), Ae(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: eo,
  // Deprecated! Use color.formatHex.
  formatHex: eo,
  formatHex8: ff,
  formatRgb: ro,
  toString: ro
}));
function eo() {
  return `#${Ot(this.r)}${Ot(this.g)}${Ot(this.b)}`;
}
function ff() {
  return `#${Ot(this.r)}${Ot(this.g)}${Ot(this.b)}${Ot((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ro() {
  const t = Ae(this.opacity);
  return `${t === 1 ? "rgb(" : "rgba("}${Rt(this.r)}, ${Rt(this.g)}, ${Rt(this.b)}${t === 1 ? ")" : `, ${t})`}`;
}
function Ae(t) {
  return isNaN(t) ? 1 : Math.max(0, Math.min(1, t));
}
function Rt(t) {
  return Math.max(0, Math.min(255, Math.round(t) || 0));
}
function Ot(t) {
  return t = Rt(t), (t < 16 ? "0" : "") + t.toString(16);
}
function io(t, n, e, r) {
  return r <= 0 ? t = n = e = NaN : e <= 0 || e >= 1 ? t = n = NaN : n <= 0 && (t = NaN), new tt(t, n, e, r);
}
function Za(t) {
  if (t instanceof tt) return new tt(t.h, t.s, t.l, t.opacity);
  if (t instanceof Vn || (t = Dt(t)), !t) return new tt();
  if (t instanceof tt) return t;
  t = t.rgb();
  var n = t.r / 255, e = t.g / 255, r = t.b / 255, i = Math.min(n, e, r), o = Math.max(n, e, r), a = NaN, s = o - i, l = (o + i) / 2;
  return s ? (n === o ? a = (e - r) / s + (e < r) * 6 : e === o ? a = (r - n) / s + 2 : a = (n - e) / s + 4, s /= l < 0.5 ? o + i : 2 - o - i, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new tt(a, s, l, t.opacity);
}
function hf(t, n, e, r) {
  return arguments.length === 1 ? Za(t) : new tt(t, n, e, r ?? 1);
}
function tt(t, n, e, r) {
  this.h = +t, this.s = +n, this.l = +e, this.opacity = +r;
}
hi(tt, hf, Wa(Vn, {
  brighter(t) {
    return t = t == null ? Me : Math.pow(Me, t), new tt(this.h, this.s, this.l * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? zn : Math.pow(zn, t), new tt(this.h, this.s, this.l * t, this.opacity);
  },
  rgb() {
    var t = this.h % 360 + (this.h < 0) * 360, n = isNaN(t) || isNaN(this.s) ? 0 : this.s, e = this.l, r = e + (e < 0.5 ? e : 1 - e) * n, i = 2 * e - r;
    return new U(
      hr(t >= 240 ? t - 240 : t + 120, i, r),
      hr(t, i, r),
      hr(t < 120 ? t + 240 : t - 120, i, r),
      this.opacity
    );
  },
  clamp() {
    return new tt(oo(this.h), ee(this.s), ee(this.l), Ae(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const t = Ae(this.opacity);
    return `${t === 1 ? "hsl(" : "hsla("}${oo(this.h)}, ${ee(this.s) * 100}%, ${ee(this.l) * 100}%${t === 1 ? ")" : `, ${t})`}`;
  }
}));
function oo(t) {
  return t = (t || 0) % 360, t < 0 ? t + 360 : t;
}
function ee(t) {
  return Math.max(0, Math.min(1, t || 0));
}
function hr(t, n, e) {
  return (t < 60 ? n + (e - n) * t / 60 : t < 180 ? e : t < 240 ? n + (e - n) * (240 - t) / 60 : n) * 255;
}
const pi = (t) => () => t;
function pf(t, n) {
  return function(e) {
    return t + e * n;
  };
}
function df(t, n, e) {
  return t = Math.pow(t, e), n = Math.pow(n, e) - t, e = 1 / e, function(r) {
    return Math.pow(t + r * n, e);
  };
}
function gf(t) {
  return (t = +t) == 1 ? Ja : function(n, e) {
    return e - n ? df(n, e, t) : pi(isNaN(n) ? e : n);
  };
}
function Ja(t, n) {
  var e = n - t;
  return e ? pf(t, e) : pi(isNaN(t) ? n : t);
}
const $e = (function t(n) {
  var e = gf(n);
  function r(i, o) {
    var a = e((i = Er(i)).r, (o = Er(o)).r), s = e(i.g, o.g), l = e(i.b, o.b), u = Ja(i.opacity, o.opacity);
    return function(c) {
      return i.r = a(c), i.g = s(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return r.gamma = t, r;
})(1);
function yf(t, n) {
  n || (n = []);
  var e = t ? Math.min(n.length, t.length) : 0, r = n.slice(), i;
  return function(o) {
    for (i = 0; i < e; ++i) r[i] = t[i] * (1 - o) + n[i] * o;
    return r;
  };
}
function _f(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function vf(t, n) {
  var e = n ? n.length : 0, r = t ? Math.min(e, t.length) : 0, i = new Array(r), o = new Array(e), a;
  for (a = 0; a < r; ++a) i[a] = di(t[a], n[a]);
  for (; a < e; ++a) o[a] = n[a];
  return function(s) {
    for (a = 0; a < r; ++a) o[a] = i[a](s);
    return o;
  };
}
function mf(t, n) {
  var e = /* @__PURE__ */ new Date();
  return t = +t, n = +n, function(r) {
    return e.setTime(t * (1 - r) + n * r), e;
  };
}
function J(t, n) {
  return t = +t, n = +n, function(e) {
    return t * (1 - e) + n * e;
  };
}
function wf(t, n) {
  var e = {}, r = {}, i;
  (t === null || typeof t != "object") && (t = {}), (n === null || typeof n != "object") && (n = {});
  for (i in n)
    i in t ? e[i] = di(t[i], n[i]) : r[i] = n[i];
  return function(o) {
    for (i in e) r[i] = e[i](o);
    return r;
  };
}
var Pr = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, pr = new RegExp(Pr.source, "g");
function bf(t) {
  return function() {
    return t;
  };
}
function xf(t) {
  return function(n) {
    return t(n) + "";
  };
}
function Qa(t, n) {
  var e = Pr.lastIndex = pr.lastIndex = 0, r, i, o, a = -1, s = [], l = [];
  for (t = t + "", n = n + ""; (r = Pr.exec(t)) && (i = pr.exec(n)); )
    (o = i.index) > e && (o = n.slice(e, o), s[a] ? s[a] += o : s[++a] = o), (r = r[0]) === (i = i[0]) ? s[a] ? s[a] += i : s[++a] = i : (s[++a] = null, l.push({ i: a, x: J(r, i) })), e = pr.lastIndex;
  return e < n.length && (o = n.slice(e), s[a] ? s[a] += o : s[++a] = o), s.length < 2 ? l[0] ? xf(l[0].x) : bf(n) : (n = l.length, function(u) {
    for (var c = 0, h; c < n; ++c) s[(h = l[c]).i] = h.x(u);
    return s.join("");
  });
}
function di(t, n) {
  var e = typeof n, r;
  return n == null || e === "boolean" ? pi(n) : (e === "number" ? J : e === "string" ? (r = Dt(n)) ? (n = r, $e) : Qa : n instanceof Dt ? $e : n instanceof Date ? mf : _f(n) ? yf : Array.isArray(n) ? vf : typeof n.valueOf != "function" && typeof n.toString != "function" || isNaN(n) ? wf : J)(t, n);
}
function Mf(t, n) {
  return t = +t, n = +n, function(e) {
    return Math.round(t * (1 - e) + n * e);
  };
}
var ao = 180 / Math.PI, Or = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function ts(t, n, e, r, i, o) {
  var a, s, l;
  return (a = Math.sqrt(t * t + n * n)) && (t /= a, n /= a), (l = t * e + n * r) && (e -= t * l, r -= n * l), (s = Math.sqrt(e * e + r * r)) && (e /= s, r /= s, l /= s), t * r < n * e && (t = -t, n = -n, l = -l, a = -a), {
    translateX: i,
    translateY: o,
    rotate: Math.atan2(n, t) * ao,
    skewX: Math.atan(l) * ao,
    scaleX: a,
    scaleY: s
  };
}
var re;
function Af(t) {
  const n = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(t + "");
  return n.isIdentity ? Or : ts(n.a, n.b, n.c, n.d, n.e, n.f);
}
function $f(t) {
  return t == null || (re || (re = document.createElementNS("http://www.w3.org/2000/svg", "g")), re.setAttribute("transform", t), !(t = re.transform.baseVal.consolidate())) ? Or : (t = t.matrix, ts(t.a, t.b, t.c, t.d, t.e, t.f));
}
function ns(t, n, e, r) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function o(u, c, h, f, p, g) {
    if (u !== h || c !== f) {
      var _ = p.push("translate(", null, n, null, e);
      g.push({ i: _ - 4, x: J(u, h) }, { i: _ - 2, x: J(c, f) });
    } else (h || f) && p.push("translate(" + h + n + f + e);
  }
  function a(u, c, h, f) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), f.push({ i: h.push(i(h) + "rotate(", null, r) - 2, x: J(u, c) })) : c && h.push(i(h) + "rotate(" + c + r);
  }
  function s(u, c, h, f) {
    u !== c ? f.push({ i: h.push(i(h) + "skewX(", null, r) - 2, x: J(u, c) }) : c && h.push(i(h) + "skewX(" + c + r);
  }
  function l(u, c, h, f, p, g) {
    if (u !== h || c !== f) {
      var _ = p.push(i(p) + "scale(", null, ",", null, ")");
      g.push({ i: _ - 4, x: J(u, h) }, { i: _ - 2, x: J(c, f) });
    } else (h !== 1 || f !== 1) && p.push(i(p) + "scale(" + h + "," + f + ")");
  }
  return function(u, c) {
    var h = [], f = [];
    return u = t(u), c = t(c), o(u.translateX, u.translateY, c.translateX, c.translateY, h, f), a(u.rotate, c.rotate, h, f), s(u.skewX, c.skewX, h, f), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, h, f), u = c = null, function(p) {
      for (var g = -1, _ = f.length, v; ++g < _; ) h[(v = f[g]).i] = v.x(p);
      return h.join("");
    };
  };
}
var Nf = ns(Af, "px, ", "px)", "deg)"), kf = ns($f, ", ", ")", ")"), nn = 0, bn = 0, _n = 0, es = 1e3, Ne, xn, ke = 0, Ft = 0, Ye = 0, In = typeof performance == "object" && performance.now ? performance : Date, rs = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(t) {
  setTimeout(t, 17);
};
function gi() {
  return Ft || (rs(Tf), Ft = In.now() + Ye);
}
function Tf() {
  Ft = 0;
}
function Te() {
  this._call = this._time = this._next = null;
}
Te.prototype = yi.prototype = {
  constructor: Te,
  restart: function(t, n, e) {
    if (typeof t != "function") throw new TypeError("callback is not a function");
    e = (e == null ? gi() : +e) + (n == null ? 0 : +n), !this._next && xn !== this && (xn ? xn._next = this : Ne = this, xn = this), this._call = t, this._time = e, zr();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, zr());
  }
};
function yi(t, n, e) {
  var r = new Te();
  return r.restart(t, n, e), r;
}
function Sf() {
  gi(), ++nn;
  for (var t = Ne, n; t; )
    (n = Ft - t._time) >= 0 && t._call.call(void 0, n), t = t._next;
  --nn;
}
function so() {
  Ft = (ke = In.now()) + Ye, nn = bn = 0;
  try {
    Sf();
  } finally {
    nn = 0, Pf(), Ft = 0;
  }
}
function Ef() {
  var t = In.now(), n = t - ke;
  n > es && (Ye -= n, ke = t);
}
function Pf() {
  for (var t, n = Ne, e, r = 1 / 0; n; )
    n._call ? (r > n._time && (r = n._time), t = n, n = n._next) : (e = n._next, n._next = null, n = t ? t._next = e : Ne = e);
  xn = t, zr(r);
}
function zr(t) {
  if (!nn) {
    bn && (bn = clearTimeout(bn));
    var n = t - Ft;
    n > 24 ? (t < 1 / 0 && (bn = setTimeout(so, t - In.now() - Ye)), _n && (_n = clearInterval(_n))) : (_n || (ke = In.now(), _n = setInterval(Ef, es)), nn = 1, rs(so));
  }
}
function uo(t, n, e) {
  var r = new Te();
  return n = n == null ? 0 : +n, r.restart((i) => {
    r.stop(), t(i + n);
  }, n, e), r;
}
var Of = He("start", "end", "cancel", "interrupt"), zf = [], is = 0, lo = 1, Cr = 2, ge = 3, co = 4, Ir = 5, ye = 6;
function Ve(t, n, e, r, i, o) {
  var a = t.__transition;
  if (!a) t.__transition = {};
  else if (e in a) return;
  Cf(t, e, {
    name: n,
    index: r,
    // For context during callback.
    group: i,
    // For context during callback.
    on: Of,
    tween: zf,
    time: o.time,
    delay: o.delay,
    duration: o.duration,
    ease: o.ease,
    timer: null,
    state: is
  });
}
function _i(t, n) {
  var e = rt(t, n);
  if (e.state > is) throw new Error("too late; already scheduled");
  return e;
}
function lt(t, n) {
  var e = rt(t, n);
  if (e.state > ge) throw new Error("too late; already running");
  return e;
}
function rt(t, n) {
  var e = t.__transition;
  if (!e || !(e = e[n])) throw new Error("transition not found");
  return e;
}
function Cf(t, n, e) {
  var r = t.__transition, i;
  r[n] = e, e.timer = yi(o, 0, e.time);
  function o(u) {
    e.state = lo, e.timer.restart(a, e.delay, e.time), e.delay <= u && a(u - e.delay);
  }
  function a(u) {
    var c, h, f, p;
    if (e.state !== lo) return l();
    for (c in r)
      if (p = r[c], p.name === e.name) {
        if (p.state === ge) return uo(a);
        p.state === co ? (p.state = ye, p.timer.stop(), p.on.call("interrupt", t, t.__data__, p.index, p.group), delete r[c]) : +c < n && (p.state = ye, p.timer.stop(), p.on.call("cancel", t, t.__data__, p.index, p.group), delete r[c]);
      }
    if (uo(function() {
      e.state === ge && (e.state = co, e.timer.restart(s, e.delay, e.time), s(u));
    }), e.state = Cr, e.on.call("start", t, t.__data__, e.index, e.group), e.state === Cr) {
      for (e.state = ge, i = new Array(f = e.tween.length), c = 0, h = -1; c < f; ++c)
        (p = e.tween[c].value.call(t, t.__data__, e.index, e.group)) && (i[++h] = p);
      i.length = h + 1;
    }
  }
  function s(u) {
    for (var c = u < e.duration ? e.ease.call(null, u / e.duration) : (e.timer.restart(l), e.state = Ir, 1), h = -1, f = i.length; ++h < f; )
      i[h].call(t, c);
    e.state === Ir && (e.on.call("end", t, t.__data__, e.index, e.group), l());
  }
  function l() {
    e.state = ye, e.timer.stop(), delete r[n];
    for (var u in r) return;
    delete t.__transition;
  }
}
function If(t, n) {
  var e = t.__transition, r, i, o = !0, a;
  if (e) {
    n = n == null ? null : n + "";
    for (a in e) {
      if ((r = e[a]).name !== n) {
        o = !1;
        continue;
      }
      i = r.state > Cr && r.state < Ir, r.state = ye, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", t, t.__data__, r.index, r.group), delete e[a];
    }
    o && delete t.__transition;
  }
}
function Rf(t) {
  return this.each(function() {
    If(this, t);
  });
}
function jf(t, n) {
  var e, r;
  return function() {
    var i = lt(this, t), o = i.tween;
    if (o !== e) {
      r = e = o;
      for (var a = 0, s = r.length; a < s; ++a)
        if (r[a].name === n) {
          r = r.slice(), r.splice(a, 1);
          break;
        }
    }
    i.tween = r;
  };
}
function Df(t, n, e) {
  var r, i;
  if (typeof e != "function") throw new Error();
  return function() {
    var o = lt(this, t), a = o.tween;
    if (a !== r) {
      i = (r = a).slice();
      for (var s = { name: n, value: e }, l = 0, u = i.length; l < u; ++l)
        if (i[l].name === n) {
          i[l] = s;
          break;
        }
      l === u && i.push(s);
    }
    o.tween = i;
  };
}
function Ff(t, n) {
  var e = this._id;
  if (t += "", arguments.length < 2) {
    for (var r = rt(this.node(), e).tween, i = 0, o = r.length, a; i < o; ++i)
      if ((a = r[i]).name === t)
        return a.value;
    return null;
  }
  return this.each((n == null ? jf : Df)(e, t, n));
}
function vi(t, n, e) {
  var r = t._id;
  return t.each(function() {
    var i = lt(this, r);
    (i.value || (i.value = {}))[n] = e.apply(this, arguments);
  }), function(i) {
    return rt(i, r).value[n];
  };
}
function os(t, n) {
  var e;
  return (typeof n == "number" ? J : n instanceof Dt ? $e : (e = Dt(n)) ? (n = e, $e) : Qa)(t, n);
}
function Lf(t) {
  return function() {
    this.removeAttribute(t);
  };
}
function qf(t) {
  return function() {
    this.removeAttributeNS(t.space, t.local);
  };
}
function Xf(t, n, e) {
  var r, i = e + "", o;
  return function() {
    var a = this.getAttribute(t);
    return a === i ? null : a === r ? o : o = n(r = a, e);
  };
}
function Bf(t, n, e) {
  var r, i = e + "", o;
  return function() {
    var a = this.getAttributeNS(t.space, t.local);
    return a === i ? null : a === r ? o : o = n(r = a, e);
  };
}
function Hf(t, n, e) {
  var r, i, o;
  return function() {
    var a, s = e(this), l;
    return s == null ? void this.removeAttribute(t) : (a = this.getAttribute(t), l = s + "", a === l ? null : a === r && l === i ? o : (i = l, o = n(r = a, s)));
  };
}
function Uf(t, n, e) {
  var r, i, o;
  return function() {
    var a, s = e(this), l;
    return s == null ? void this.removeAttributeNS(t.space, t.local) : (a = this.getAttributeNS(t.space, t.local), l = s + "", a === l ? null : a === r && l === i ? o : (i = l, o = n(r = a, s)));
  };
}
function Yf(t, n) {
  var e = Ue(t), r = e === "transform" ? kf : os;
  return this.attrTween(t, typeof n == "function" ? (e.local ? Uf : Hf)(e, r, vi(this, "attr." + t, n)) : n == null ? (e.local ? qf : Lf)(e) : (e.local ? Bf : Xf)(e, r, n));
}
function Vf(t, n) {
  return function(e) {
    this.setAttribute(t, n.call(this, e));
  };
}
function Gf(t, n) {
  return function(e) {
    this.setAttributeNS(t.space, t.local, n.call(this, e));
  };
}
function Kf(t, n) {
  var e, r;
  function i() {
    var o = n.apply(this, arguments);
    return o !== r && (e = (r = o) && Gf(t, o)), e;
  }
  return i._value = n, i;
}
function Wf(t, n) {
  var e, r;
  function i() {
    var o = n.apply(this, arguments);
    return o !== r && (e = (r = o) && Vf(t, o)), e;
  }
  return i._value = n, i;
}
function Zf(t, n) {
  var e = "attr." + t;
  if (arguments.length < 2) return (e = this.tween(e)) && e._value;
  if (n == null) return this.tween(e, null);
  if (typeof n != "function") throw new Error();
  var r = Ue(t);
  return this.tween(e, (r.local ? Kf : Wf)(r, n));
}
function Jf(t, n) {
  return function() {
    _i(this, t).delay = +n.apply(this, arguments);
  };
}
function Qf(t, n) {
  return n = +n, function() {
    _i(this, t).delay = n;
  };
}
function th(t) {
  var n = this._id;
  return arguments.length ? this.each((typeof t == "function" ? Jf : Qf)(n, t)) : rt(this.node(), n).delay;
}
function nh(t, n) {
  return function() {
    lt(this, t).duration = +n.apply(this, arguments);
  };
}
function eh(t, n) {
  return n = +n, function() {
    lt(this, t).duration = n;
  };
}
function rh(t) {
  var n = this._id;
  return arguments.length ? this.each((typeof t == "function" ? nh : eh)(n, t)) : rt(this.node(), n).duration;
}
function ih(t, n) {
  if (typeof n != "function") throw new Error();
  return function() {
    lt(this, t).ease = n;
  };
}
function oh(t) {
  var n = this._id;
  return arguments.length ? this.each(ih(n, t)) : rt(this.node(), n).ease;
}
function ah(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    if (typeof e != "function") throw new Error();
    lt(this, t).ease = e;
  };
}
function sh(t) {
  if (typeof t != "function") throw new Error();
  return this.each(ah(this._id, t));
}
function uh(t) {
  typeof t != "function" && (t = La(t));
  for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = n[i], a = o.length, s = r[i] = [], l, u = 0; u < a; ++u)
      (l = o[u]) && t.call(l, l.__data__, u, o) && s.push(l);
  return new _t(r, this._parents, this._name, this._id);
}
function lh(t) {
  if (t._id !== this._id) throw new Error();
  for (var n = this._groups, e = t._groups, r = n.length, i = e.length, o = Math.min(r, i), a = new Array(r), s = 0; s < o; ++s)
    for (var l = n[s], u = e[s], c = l.length, h = a[s] = new Array(c), f, p = 0; p < c; ++p)
      (f = l[p] || u[p]) && (h[p] = f);
  for (; s < r; ++s)
    a[s] = n[s];
  return new _t(a, this._parents, this._name, this._id);
}
function ch(t) {
  return (t + "").trim().split(/^|\s+/).every(function(n) {
    var e = n.indexOf(".");
    return e >= 0 && (n = n.slice(0, e)), !n || n === "start";
  });
}
function fh(t, n, e) {
  var r, i, o = ch(n) ? _i : lt;
  return function() {
    var a = o(this, t), s = a.on;
    s !== r && (i = (r = s).copy()).on(n, e), a.on = i;
  };
}
function hh(t, n) {
  var e = this._id;
  return arguments.length < 2 ? rt(this.node(), e).on.on(t) : this.each(fh(e, t, n));
}
function ph(t) {
  return function() {
    var n = this.parentNode;
    for (var e in this.__transition) if (+e !== t) return;
    n && n.removeChild(this);
  };
}
function dh() {
  return this.on("end.remove", ph(this._id));
}
function gh(t) {
  var n = this._name, e = this._id;
  typeof t != "function" && (t = ci(t));
  for (var r = this._groups, i = r.length, o = new Array(i), a = 0; a < i; ++a)
    for (var s = r[a], l = s.length, u = o[a] = new Array(l), c, h, f = 0; f < l; ++f)
      (c = s[f]) && (h = t.call(c, c.__data__, f, s)) && ("__data__" in c && (h.__data__ = c.__data__), u[f] = h, Ve(u[f], n, e, f, u, rt(c, e)));
  return new _t(o, this._parents, n, e);
}
function yh(t) {
  var n = this._name, e = this._id;
  typeof t != "function" && (t = Fa(t));
  for (var r = this._groups, i = r.length, o = [], a = [], s = 0; s < i; ++s)
    for (var l = r[s], u = l.length, c, h = 0; h < u; ++h)
      if (c = l[h]) {
        for (var f = t.call(c, c.__data__, h, l), p, g = rt(c, e), _ = 0, v = f.length; _ < v; ++_)
          (p = f[_]) && Ve(p, n, e, _, f, g);
        o.push(f), a.push(c);
      }
  return new _t(o, a, n, e);
}
var _h = Yn.prototype.constructor;
function vh() {
  return new _h(this._groups, this._parents);
}
function mh(t, n) {
  var e, r, i;
  return function() {
    var o = tn(this, t), a = (this.style.removeProperty(t), tn(this, t));
    return o === a ? null : o === e && a === r ? i : i = n(e = o, r = a);
  };
}
function as(t) {
  return function() {
    this.style.removeProperty(t);
  };
}
function wh(t, n, e) {
  var r, i = e + "", o;
  return function() {
    var a = tn(this, t);
    return a === i ? null : a === r ? o : o = n(r = a, e);
  };
}
function bh(t, n, e) {
  var r, i, o;
  return function() {
    var a = tn(this, t), s = e(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(t), tn(this, t))), a === l ? null : a === r && l === i ? o : (i = l, o = n(r = a, s));
  };
}
function xh(t, n) {
  var e, r, i, o = "style." + n, a = "end." + o, s;
  return function() {
    var l = lt(this, t), u = l.on, c = l.value[o] == null ? s || (s = as(n)) : void 0;
    (u !== e || i !== c) && (r = (e = u).copy()).on(a, i = c), l.on = r;
  };
}
function Mh(t, n, e) {
  var r = (t += "") == "transform" ? Nf : os;
  return n == null ? this.styleTween(t, mh(t, r)).on("end.style." + t, as(t)) : typeof n == "function" ? this.styleTween(t, bh(t, r, vi(this, "style." + t, n))).each(xh(this._id, t)) : this.styleTween(t, wh(t, r, n), e).on("end.style." + t, null);
}
function Ah(t, n, e) {
  return function(r) {
    this.style.setProperty(t, n.call(this, r), e);
  };
}
function $h(t, n, e) {
  var r, i;
  function o() {
    var a = n.apply(this, arguments);
    return a !== i && (r = (i = a) && Ah(t, a, e)), r;
  }
  return o._value = n, o;
}
function Nh(t, n, e) {
  var r = "style." + (t += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (n == null) return this.tween(r, null);
  if (typeof n != "function") throw new Error();
  return this.tween(r, $h(t, n, e ?? ""));
}
function kh(t) {
  return function() {
    this.textContent = t;
  };
}
function Th(t) {
  return function() {
    var n = t(this);
    this.textContent = n ?? "";
  };
}
function Sh(t) {
  return this.tween("text", typeof t == "function" ? Th(vi(this, "text", t)) : kh(t == null ? "" : t + ""));
}
function Eh(t) {
  return function(n) {
    this.textContent = t.call(this, n);
  };
}
function Ph(t) {
  var n, e;
  function r() {
    var i = t.apply(this, arguments);
    return i !== e && (n = (e = i) && Eh(i)), n;
  }
  return r._value = t, r;
}
function Oh(t) {
  var n = "text";
  if (arguments.length < 1) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  return this.tween(n, Ph(t));
}
function zh() {
  for (var t = this._name, n = this._id, e = ss(), r = this._groups, i = r.length, o = 0; o < i; ++o)
    for (var a = r[o], s = a.length, l, u = 0; u < s; ++u)
      if (l = a[u]) {
        var c = rt(l, n);
        Ve(l, t, e, u, a, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new _t(r, this._parents, t, e);
}
function Ch() {
  var t, n, e = this, r = e._id, i = e.size();
  return new Promise(function(o, a) {
    var s = { value: a }, l = { value: function() {
      --i === 0 && o();
    } };
    e.each(function() {
      var u = lt(this, r), c = u.on;
      c !== t && (n = (t = c).copy(), n._.cancel.push(s), n._.interrupt.push(s), n._.end.push(l)), u.on = n;
    }), i === 0 && o();
  });
}
var Ih = 0;
function _t(t, n, e, r) {
  this._groups = t, this._parents = n, this._name = e, this._id = r;
}
function ss() {
  return ++Ih;
}
var ht = Yn.prototype;
_t.prototype = {
  constructor: _t,
  select: gh,
  selectAll: yh,
  selectChild: ht.selectChild,
  selectChildren: ht.selectChildren,
  filter: uh,
  merge: lh,
  selection: vh,
  transition: zh,
  call: ht.call,
  nodes: ht.nodes,
  node: ht.node,
  size: ht.size,
  empty: ht.empty,
  each: ht.each,
  on: hh,
  attr: Yf,
  attrTween: Zf,
  style: Mh,
  styleTween: Nh,
  text: Sh,
  textTween: Oh,
  remove: dh,
  tween: Ff,
  delay: th,
  duration: rh,
  ease: oh,
  easeVarying: sh,
  end: Ch,
  [Symbol.iterator]: ht[Symbol.iterator]
};
function Rh(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}
var jh = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Rh
};
function Dh(t, n) {
  for (var e; !(e = t.__transition) || !(e = e[n]); )
    if (!(t = t.parentNode))
      throw new Error(`transition ${n} not found`);
  return e;
}
function Fh(t) {
  var n, e;
  t instanceof _t ? (n = t._id, t = t._name) : (n = ss(), (e = jh).time = gi(), t = t == null ? null : t + "");
  for (var r = this._groups, i = r.length, o = 0; o < i; ++o)
    for (var a = r[o], s = a.length, l, u = 0; u < s; ++u)
      (l = a[u]) && Ve(l, t, n, u, a, e || Dh(l, n));
  return new _t(r, this._parents, t, n);
}
Yn.prototype.interrupt = Rf;
Yn.prototype.transition = Fh;
function Lh(t) {
  const n = +this._x.call(null, t), e = +this._y.call(null, t);
  return us(this.cover(n, e), n, e, t);
}
function us(t, n, e, r) {
  if (isNaN(n) || isNaN(e)) return t;
  var i, o = t._root, a = { data: r }, s = t._x0, l = t._y0, u = t._x1, c = t._y1, h, f, p, g, _, v, m, y;
  if (!o) return t._root = a, t;
  for (; o.length; )
    if ((_ = n >= (h = (s + u) / 2)) ? s = h : u = h, (v = e >= (f = (l + c) / 2)) ? l = f : c = f, i = o, !(o = o[m = v << 1 | _])) return i[m] = a, t;
  if (p = +t._x.call(null, o.data), g = +t._y.call(null, o.data), n === p && e === g) return a.next = o, i ? i[m] = a : t._root = a, t;
  do
    i = i ? i[m] = new Array(4) : t._root = new Array(4), (_ = n >= (h = (s + u) / 2)) ? s = h : u = h, (v = e >= (f = (l + c) / 2)) ? l = f : c = f;
  while ((m = v << 1 | _) === (y = (g >= f) << 1 | p >= h));
  return i[y] = o, i[m] = a, t;
}
function qh(t) {
  var n, e, r = t.length, i, o, a = new Array(r), s = new Array(r), l = 1 / 0, u = 1 / 0, c = -1 / 0, h = -1 / 0;
  for (e = 0; e < r; ++e)
    isNaN(i = +this._x.call(null, n = t[e])) || isNaN(o = +this._y.call(null, n)) || (a[e] = i, s[e] = o, i < l && (l = i), i > c && (c = i), o < u && (u = o), o > h && (h = o));
  if (l > c || u > h) return this;
  for (this.cover(l, u).cover(c, h), e = 0; e < r; ++e)
    us(this, a[e], s[e], t[e]);
  return this;
}
function Xh(t, n) {
  if (isNaN(t = +t) || isNaN(n = +n)) return this;
  var e = this._x0, r = this._y0, i = this._x1, o = this._y1;
  if (isNaN(e))
    i = (e = Math.floor(t)) + 1, o = (r = Math.floor(n)) + 1;
  else {
    for (var a = i - e || 1, s = this._root, l, u; e > t || t >= i || r > n || n >= o; )
      switch (u = (n < r) << 1 | t < e, l = new Array(4), l[u] = s, s = l, a *= 2, u) {
        case 0:
          i = e + a, o = r + a;
          break;
        case 1:
          e = i - a, o = r + a;
          break;
        case 2:
          i = e + a, r = o - a;
          break;
        case 3:
          e = i - a, r = o - a;
          break;
      }
    this._root && this._root.length && (this._root = s);
  }
  return this._x0 = e, this._y0 = r, this._x1 = i, this._y1 = o, this;
}
function Bh() {
  var t = [];
  return this.visit(function(n) {
    if (!n.length) do
      t.push(n.data);
    while (n = n.next);
  }), t;
}
function Hh(t) {
  return arguments.length ? this.cover(+t[0][0], +t[0][1]).cover(+t[1][0], +t[1][1]) : isNaN(this._x0) ? void 0 : [[this._x0, this._y0], [this._x1, this._y1]];
}
function X(t, n, e, r, i) {
  this.node = t, this.x0 = n, this.y0 = e, this.x1 = r, this.y1 = i;
}
function Uh(t, n, e) {
  var r, i = this._x0, o = this._y0, a, s, l, u, c = this._x1, h = this._y1, f = [], p = this._root, g, _;
  for (p && f.push(new X(p, i, o, c, h)), e == null ? e = 1 / 0 : (i = t - e, o = n - e, c = t + e, h = n + e, e *= e); g = f.pop(); )
    if (!(!(p = g.node) || (a = g.x0) > c || (s = g.y0) > h || (l = g.x1) < i || (u = g.y1) < o))
      if (p.length) {
        var v = (a + l) / 2, m = (s + u) / 2;
        f.push(
          new X(p[3], v, m, l, u),
          new X(p[2], a, m, v, u),
          new X(p[1], v, s, l, m),
          new X(p[0], a, s, v, m)
        ), (_ = (n >= m) << 1 | t >= v) && (g = f[f.length - 1], f[f.length - 1] = f[f.length - 1 - _], f[f.length - 1 - _] = g);
      } else {
        var y = t - +this._x.call(null, p.data), x = n - +this._y.call(null, p.data), d = y * y + x * x;
        if (d < e) {
          var w = Math.sqrt(e = d);
          i = t - w, o = n - w, c = t + w, h = n + w, r = p.data;
        }
      }
  return r;
}
function Yh(t) {
  if (isNaN(c = +this._x.call(null, t)) || isNaN(h = +this._y.call(null, t))) return this;
  var n, e = this._root, r, i, o, a = this._x0, s = this._y0, l = this._x1, u = this._y1, c, h, f, p, g, _, v, m;
  if (!e) return this;
  if (e.length) for (; ; ) {
    if ((g = c >= (f = (a + l) / 2)) ? a = f : l = f, (_ = h >= (p = (s + u) / 2)) ? s = p : u = p, n = e, !(e = e[v = _ << 1 | g])) return this;
    if (!e.length) break;
    (n[v + 1 & 3] || n[v + 2 & 3] || n[v + 3 & 3]) && (r = n, m = v);
  }
  for (; e.data !== t; ) if (i = e, !(e = e.next)) return this;
  return (o = e.next) && delete e.next, i ? (o ? i.next = o : delete i.next, this) : n ? (o ? n[v] = o : delete n[v], (e = n[0] || n[1] || n[2] || n[3]) && e === (n[3] || n[2] || n[1] || n[0]) && !e.length && (r ? r[m] = e : this._root = e), this) : (this._root = o, this);
}
function Vh(t) {
  for (var n = 0, e = t.length; n < e; ++n) this.remove(t[n]);
  return this;
}
function Gh() {
  return this._root;
}
function Kh() {
  var t = 0;
  return this.visit(function(n) {
    if (!n.length) do
      ++t;
    while (n = n.next);
  }), t;
}
function Wh(t) {
  var n = [], e, r = this._root, i, o, a, s, l;
  for (r && n.push(new X(r, this._x0, this._y0, this._x1, this._y1)); e = n.pop(); )
    if (!t(r = e.node, o = e.x0, a = e.y0, s = e.x1, l = e.y1) && r.length) {
      var u = (o + s) / 2, c = (a + l) / 2;
      (i = r[3]) && n.push(new X(i, u, c, s, l)), (i = r[2]) && n.push(new X(i, o, c, u, l)), (i = r[1]) && n.push(new X(i, u, a, s, c)), (i = r[0]) && n.push(new X(i, o, a, u, c));
    }
  return this;
}
function Zh(t) {
  var n = [], e = [], r;
  for (this._root && n.push(new X(this._root, this._x0, this._y0, this._x1, this._y1)); r = n.pop(); ) {
    var i = r.node;
    if (i.length) {
      var o, a = r.x0, s = r.y0, l = r.x1, u = r.y1, c = (a + l) / 2, h = (s + u) / 2;
      (o = i[0]) && n.push(new X(o, a, s, c, h)), (o = i[1]) && n.push(new X(o, c, s, l, h)), (o = i[2]) && n.push(new X(o, a, h, c, u)), (o = i[3]) && n.push(new X(o, c, h, l, u));
    }
    e.push(r);
  }
  for (; r = e.pop(); )
    t(r.node, r.x0, r.y0, r.x1, r.y1);
  return this;
}
function Jh(t) {
  return t[0];
}
function Qh(t) {
  return arguments.length ? (this._x = t, this) : this._x;
}
function tp(t) {
  return t[1];
}
function np(t) {
  return arguments.length ? (this._y = t, this) : this._y;
}
function ls(t, n, e) {
  var r = new mi(n ?? Jh, e ?? tp, NaN, NaN, NaN, NaN);
  return t == null ? r : r.addAll(t);
}
function mi(t, n, e, r, i, o) {
  this._x = t, this._y = n, this._x0 = e, this._y0 = r, this._x1 = i, this._y1 = o, this._root = void 0;
}
function fo(t) {
  for (var n = { data: t.data }, e = n; t = t.next; ) e = e.next = { data: t.data };
  return n;
}
var B = ls.prototype = mi.prototype;
B.copy = function() {
  var t = new mi(this._x, this._y, this._x0, this._y0, this._x1, this._y1), n = this._root, e, r;
  if (!n) return t;
  if (!n.length) return t._root = fo(n), t;
  for (e = [{ source: n, target: t._root = new Array(4) }]; n = e.pop(); )
    for (var i = 0; i < 4; ++i)
      (r = n.source[i]) && (r.length ? e.push({ source: r, target: n.target[i] = new Array(4) }) : n.target[i] = fo(r));
  return t;
};
B.add = Lh;
B.addAll = qh;
B.cover = Xh;
B.data = Bh;
B.extent = Hh;
B.find = Uh;
B.remove = Yh;
B.removeAll = Vh;
B.root = Gh;
B.size = Kh;
B.visit = Wh;
B.visitAfter = Zh;
B.x = Qh;
B.y = np;
function G(t) {
  return function() {
    return t;
  };
}
function Vt(t) {
  return (t() - 0.5) * 1e-6;
}
function ep(t) {
  return t.index;
}
function ho(t, n) {
  var e = t.get(n);
  if (!e) throw new Error("node not found: " + n);
  return e;
}
function cs(t) {
  var n = ep, e = h, r, i = G(30), o, a, s, l, u, c = 1;
  t == null && (t = []);
  function h(v) {
    return 1 / Math.min(s[v.source.index], s[v.target.index]);
  }
  function f(v) {
    for (var m = 0, y = t.length; m < c; ++m)
      for (var x = 0, d, w, M, A, N, E, z; x < y; ++x)
        d = t[x], w = d.source, M = d.target, A = M.x + M.vx - w.x - w.vx || Vt(u), N = M.y + M.vy - w.y - w.vy || Vt(u), E = Math.sqrt(A * A + N * N), E = (E - o[x]) / E * v * r[x], A *= E, N *= E, M.vx -= A * (z = l[x]), M.vy -= N * z, w.vx += A * (z = 1 - z), w.vy += N * z;
  }
  function p() {
    if (a) {
      var v, m = a.length, y = t.length, x = new Map(a.map((w, M) => [n(w, M, a), w])), d;
      for (v = 0, s = new Array(m); v < y; ++v)
        d = t[v], d.index = v, typeof d.source != "object" && (d.source = ho(x, d.source)), typeof d.target != "object" && (d.target = ho(x, d.target)), s[d.source.index] = (s[d.source.index] || 0) + 1, s[d.target.index] = (s[d.target.index] || 0) + 1;
      for (v = 0, l = new Array(y); v < y; ++v)
        d = t[v], l[v] = s[d.source.index] / (s[d.source.index] + s[d.target.index]);
      r = new Array(y), g(), o = new Array(y), _();
    }
  }
  function g() {
    if (a)
      for (var v = 0, m = t.length; v < m; ++v)
        r[v] = +e(t[v], v, t);
  }
  function _() {
    if (a)
      for (var v = 0, m = t.length; v < m; ++v)
        o[v] = +i(t[v], v, t);
  }
  return f.initialize = function(v, m) {
    a = v, u = m, p();
  }, f.links = function(v) {
    return arguments.length ? (t = v, p(), f) : t;
  }, f.id = function(v) {
    return arguments.length ? (n = v, f) : n;
  }, f.iterations = function(v) {
    return arguments.length ? (c = +v, f) : c;
  }, f.strength = function(v) {
    return arguments.length ? (e = typeof v == "function" ? v : G(+v), g(), f) : e;
  }, f.distance = function(v) {
    return arguments.length ? (i = typeof v == "function" ? v : G(+v), _(), f) : i;
  }, f;
}
const rp = 1664525, ip = 1013904223, po = 4294967296;
function op() {
  let t = 1;
  return () => (t = (rp * t + ip) % po) / po;
}
function ap(t) {
  return t.x;
}
function sp(t) {
  return t.y;
}
var up = 10, lp = Math.PI * (3 - Math.sqrt(5));
function cp(t) {
  var n, e = 1, r = 1e-3, i = 1 - Math.pow(r, 1 / 300), o = 0, a = 0.6, s = /* @__PURE__ */ new Map(), l = yi(h), u = He("tick", "end"), c = op();
  t == null && (t = []);
  function h() {
    f(), u.call("tick", n), e < r && (l.stop(), u.call("end", n));
  }
  function f(_) {
    var v, m = t.length, y;
    _ === void 0 && (_ = 1);
    for (var x = 0; x < _; ++x)
      for (e += (o - e) * i, s.forEach(function(d) {
        d(e);
      }), v = 0; v < m; ++v)
        y = t[v], y.fx == null ? y.x += y.vx *= a : (y.x = y.fx, y.vx = 0), y.fy == null ? y.y += y.vy *= a : (y.y = y.fy, y.vy = 0);
    return n;
  }
  function p() {
    for (var _ = 0, v = t.length, m; _ < v; ++_) {
      if (m = t[_], m.index = _, m.fx != null && (m.x = m.fx), m.fy != null && (m.y = m.fy), isNaN(m.x) || isNaN(m.y)) {
        var y = up * Math.sqrt(0.5 + _), x = _ * lp;
        m.x = y * Math.cos(x), m.y = y * Math.sin(x);
      }
      (isNaN(m.vx) || isNaN(m.vy)) && (m.vx = m.vy = 0);
    }
  }
  function g(_) {
    return _.initialize && _.initialize(t, c), _;
  }
  return p(), n = {
    tick: f,
    restart: function() {
      return l.restart(h), n;
    },
    stop: function() {
      return l.stop(), n;
    },
    nodes: function(_) {
      return arguments.length ? (t = _, p(), s.forEach(g), n) : t;
    },
    alpha: function(_) {
      return arguments.length ? (e = +_, n) : e;
    },
    alphaMin: function(_) {
      return arguments.length ? (r = +_, n) : r;
    },
    alphaDecay: function(_) {
      return arguments.length ? (i = +_, n) : +i;
    },
    alphaTarget: function(_) {
      return arguments.length ? (o = +_, n) : o;
    },
    velocityDecay: function(_) {
      return arguments.length ? (a = 1 - _, n) : 1 - a;
    },
    randomSource: function(_) {
      return arguments.length ? (c = _, s.forEach(g), n) : c;
    },
    force: function(_, v) {
      return arguments.length > 1 ? (v == null ? s.delete(_) : s.set(_, g(v)), n) : s.get(_);
    },
    find: function(_, v, m) {
      var y = 0, x = t.length, d, w, M, A, N;
      for (m == null ? m = 1 / 0 : m *= m, y = 0; y < x; ++y)
        A = t[y], d = _ - A.x, w = v - A.y, M = d * d + w * w, M < m && (N = A, m = M);
      return N;
    },
    on: function(_, v) {
      return arguments.length > 1 ? (u.on(_, v), n) : u.on(_);
    }
  };
}
function fp() {
  var t, n, e, r, i = G(-30), o, a = 1, s = 1 / 0, l = 0.81;
  function u(p) {
    var g, _ = t.length, v = ls(t, ap, sp).visitAfter(h);
    for (r = p, g = 0; g < _; ++g) n = t[g], v.visit(f);
  }
  function c() {
    if (t) {
      var p, g = t.length, _;
      for (o = new Array(g), p = 0; p < g; ++p) _ = t[p], o[_.index] = +i(_, p, t);
    }
  }
  function h(p) {
    var g = 0, _, v, m = 0, y, x, d;
    if (p.length) {
      for (y = x = d = 0; d < 4; ++d)
        (_ = p[d]) && (v = Math.abs(_.value)) && (g += _.value, m += v, y += v * _.x, x += v * _.y);
      p.x = y / m, p.y = x / m;
    } else {
      _ = p, _.x = _.data.x, _.y = _.data.y;
      do
        g += o[_.data.index];
      while (_ = _.next);
    }
    p.value = g;
  }
  function f(p, g, _, v) {
    if (!p.value) return !0;
    var m = p.x - n.x, y = p.y - n.y, x = v - g, d = m * m + y * y;
    if (x * x / l < d)
      return d < s && (m === 0 && (m = Vt(e), d += m * m), y === 0 && (y = Vt(e), d += y * y), d < a && (d = Math.sqrt(a * d)), n.vx += m * p.value * r / d, n.vy += y * p.value * r / d), !0;
    if (p.length || d >= s) return;
    (p.data !== n || p.next) && (m === 0 && (m = Vt(e), d += m * m), y === 0 && (y = Vt(e), d += y * y), d < a && (d = Math.sqrt(a * d)));
    do
      p.data !== n && (x = o[p.data.index] * r / d, n.vx += m * x, n.vy += y * x);
    while (p = p.next);
  }
  return u.initialize = function(p, g) {
    t = p, e = g, c();
  }, u.strength = function(p) {
    return arguments.length ? (i = typeof p == "function" ? p : G(+p), c(), u) : i;
  }, u.distanceMin = function(p) {
    return arguments.length ? (a = p * p, u) : Math.sqrt(a);
  }, u.distanceMax = function(p) {
    return arguments.length ? (s = p * p, u) : Math.sqrt(s);
  }, u.theta = function(p) {
    return arguments.length ? (l = p * p, u) : Math.sqrt(l);
  }, u;
}
function hp(t) {
  var n = G(0.1), e, r, i;
  typeof t != "function" && (t = G(t == null ? 0 : +t));
  function o(s) {
    for (var l = 0, u = e.length, c; l < u; ++l)
      c = e[l], c.vx += (i[l] - c.x) * r[l] * s;
  }
  function a() {
    if (e) {
      var s, l = e.length;
      for (r = new Array(l), i = new Array(l), s = 0; s < l; ++s)
        r[s] = isNaN(i[s] = +t(e[s], s, e)) ? 0 : +n(e[s], s, e);
    }
  }
  return o.initialize = function(s) {
    e = s, a();
  }, o.strength = function(s) {
    return arguments.length ? (n = typeof s == "function" ? s : G(+s), a(), o) : n;
  }, o.x = function(s) {
    return arguments.length ? (t = typeof s == "function" ? s : G(+s), a(), o) : t;
  }, o;
}
function pp(t) {
  var n = G(0.1), e, r, i;
  typeof t != "function" && (t = G(t == null ? 0 : +t));
  function o(s) {
    for (var l = 0, u = e.length, c; l < u; ++l)
      c = e[l], c.vy += (i[l] - c.y) * r[l] * s;
  }
  function a() {
    if (e) {
      var s, l = e.length;
      for (r = new Array(l), i = new Array(l), s = 0; s < l; ++s)
        r[s] = isNaN(i[s] = +t(e[s], s, e)) ? 0 : +n(e[s], s, e);
    }
  }
  return o.initialize = function(s) {
    e = s, a();
  }, o.strength = function(s) {
    return arguments.length ? (n = typeof s == "function" ? s : G(+s), a(), o) : n;
  }, o.y = function(s) {
    return arguments.length ? (t = typeof s == "function" ? s : G(+s), a(), o) : t;
  }, o;
}
function dp(t) {
  return Math.abs(t = Math.round(t)) >= 1e21 ? t.toLocaleString("en").replace(/,/g, "") : t.toString(10);
}
function Se(t, n) {
  if ((e = (t = n ? t.toExponential(n - 1) : t.toExponential()).indexOf("e")) < 0) return null;
  var e, r = t.slice(0, e);
  return [
    r.length > 1 ? r[0] + r.slice(2) : r,
    +t.slice(e + 1)
  ];
}
function en(t) {
  return t = Se(Math.abs(t)), t ? t[1] : NaN;
}
function gp(t, n) {
  return function(e, r) {
    for (var i = e.length, o = [], a = 0, s = t[0], l = 0; i > 0 && s > 0 && (l + s + 1 > r && (s = Math.max(1, r - l)), o.push(e.substring(i -= s, i + s)), !((l += s + 1) > r)); )
      s = t[a = (a + 1) % t.length];
    return o.reverse().join(n);
  };
}
function yp(t) {
  return function(n) {
    return n.replace(/[0-9]/g, function(e) {
      return t[+e];
    });
  };
}
var _p = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Ee(t) {
  if (!(n = _p.exec(t))) throw new Error("invalid format: " + t);
  var n;
  return new wi({
    fill: n[1],
    align: n[2],
    sign: n[3],
    symbol: n[4],
    zero: n[5],
    width: n[6],
    comma: n[7],
    precision: n[8] && n[8].slice(1),
    trim: n[9],
    type: n[10]
  });
}
Ee.prototype = wi.prototype;
function wi(t) {
  this.fill = t.fill === void 0 ? " " : t.fill + "", this.align = t.align === void 0 ? ">" : t.align + "", this.sign = t.sign === void 0 ? "-" : t.sign + "", this.symbol = t.symbol === void 0 ? "" : t.symbol + "", this.zero = !!t.zero, this.width = t.width === void 0 ? void 0 : +t.width, this.comma = !!t.comma, this.precision = t.precision === void 0 ? void 0 : +t.precision, this.trim = !!t.trim, this.type = t.type === void 0 ? "" : t.type + "";
}
wi.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function vp(t) {
  t: for (var n = t.length, e = 1, r = -1, i; e < n; ++e)
    switch (t[e]) {
      case ".":
        r = i = e;
        break;
      case "0":
        r === 0 && (r = e), i = e;
        break;
      default:
        if (!+t[e]) break t;
        r > 0 && (r = 0);
        break;
    }
  return r > 0 ? t.slice(0, r) + t.slice(i + 1) : t;
}
var fs;
function mp(t, n) {
  var e = Se(t, n);
  if (!e) return t + "";
  var r = e[0], i = e[1], o = i - (fs = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, a = r.length;
  return o === a ? r : o > a ? r + new Array(o - a + 1).join("0") : o > 0 ? r.slice(0, o) + "." + r.slice(o) : "0." + new Array(1 - o).join("0") + Se(t, Math.max(0, n + o - 1))[0];
}
function go(t, n) {
  var e = Se(t, n);
  if (!e) return t + "";
  var r = e[0], i = e[1];
  return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0");
}
const yo = {
  "%": (t, n) => (t * 100).toFixed(n),
  b: (t) => Math.round(t).toString(2),
  c: (t) => t + "",
  d: dp,
  e: (t, n) => t.toExponential(n),
  f: (t, n) => t.toFixed(n),
  g: (t, n) => t.toPrecision(n),
  o: (t) => Math.round(t).toString(8),
  p: (t, n) => go(t * 100, n),
  r: go,
  s: mp,
  X: (t) => Math.round(t).toString(16).toUpperCase(),
  x: (t) => Math.round(t).toString(16)
};
function _o(t) {
  return t;
}
var vo = Array.prototype.map, mo = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function wp(t) {
  var n = t.grouping === void 0 || t.thousands === void 0 ? _o : gp(vo.call(t.grouping, Number), t.thousands + ""), e = t.currency === void 0 ? "" : t.currency[0] + "", r = t.currency === void 0 ? "" : t.currency[1] + "", i = t.decimal === void 0 ? "." : t.decimal + "", o = t.numerals === void 0 ? _o : yp(vo.call(t.numerals, String)), a = t.percent === void 0 ? "%" : t.percent + "", s = t.minus === void 0 ? "−" : t.minus + "", l = t.nan === void 0 ? "NaN" : t.nan + "";
  function u(h) {
    h = Ee(h);
    var f = h.fill, p = h.align, g = h.sign, _ = h.symbol, v = h.zero, m = h.width, y = h.comma, x = h.precision, d = h.trim, w = h.type;
    w === "n" ? (y = !0, w = "g") : yo[w] || (x === void 0 && (x = 12), d = !0, w = "g"), (v || f === "0" && p === "=") && (v = !0, f = "0", p = "=");
    var M = _ === "$" ? e : _ === "#" && /[boxX]/.test(w) ? "0" + w.toLowerCase() : "", A = _ === "$" ? r : /[%p]/.test(w) ? a : "", N = yo[w], E = /[defgprs%]/.test(w);
    x = x === void 0 ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, x)) : Math.max(0, Math.min(20, x));
    function z(b) {
      var D = M, T = A, j, ft, L;
      if (w === "c")
        T = N(b) + T, b = "";
      else {
        b = +b;
        var q = b < 0 || 1 / b < 0;
        if (b = isNaN(b) ? l : N(Math.abs(b), x), d && (b = vp(b)), q && +b == 0 && g !== "+" && (q = !1), D = (q ? g === "(" ? g : s : g === "-" || g === "(" ? "" : g) + D, T = (w === "s" ? mo[8 + fs / 3] : "") + T + (q && g === "(" ? ")" : ""), E) {
          for (j = -1, ft = b.length; ++j < ft; )
            if (L = b.charCodeAt(j), 48 > L || L > 57) {
              T = (L === 46 ? i + b.slice(j + 1) : b.slice(j)) + T, b = b.slice(0, j);
              break;
            }
        }
      }
      y && !v && (b = n(b, 1 / 0));
      var V = D.length + b.length + T.length, C = V < m ? new Array(m - V + 1).join(f) : "";
      switch (y && v && (b = n(C + b, C.length ? m - T.length : 1 / 0), C = ""), p) {
        case "<":
          b = D + b + T + C;
          break;
        case "=":
          b = D + C + b + T;
          break;
        case "^":
          b = C.slice(0, V = C.length >> 1) + D + b + T + C.slice(V);
          break;
        default:
          b = C + D + b + T;
          break;
      }
      return o(b);
    }
    return z.toString = function() {
      return h + "";
    }, z;
  }
  function c(h, f) {
    var p = u((h = Ee(h), h.type = "f", h)), g = Math.max(-8, Math.min(8, Math.floor(en(f) / 3))) * 3, _ = Math.pow(10, -g), v = mo[8 + g / 3];
    return function(m) {
      return p(_ * m) + v;
    };
  }
  return {
    format: u,
    formatPrefix: c
  };
}
var ie, Ge, hs;
bp({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function bp(t) {
  return ie = wp(t), Ge = ie.format, hs = ie.formatPrefix, ie;
}
function xp(t) {
  return Math.max(0, -en(Math.abs(t)));
}
function Mp(t, n) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(en(n) / 3))) * 3 - en(Math.abs(t)));
}
function Ap(t, n) {
  return t = Math.abs(t), n = Math.abs(n) - t, Math.max(0, en(n) - en(t)) + 1;
}
function $p(t, n) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(t);
      break;
    default:
      this.range(n).domain(t);
      break;
  }
  return this;
}
function Np(t) {
  return function() {
    return t;
  };
}
function kp(t) {
  return +t;
}
var wo = [0, 1];
function Gt(t) {
  return t;
}
function Rr(t, n) {
  return (n -= t = +t) ? function(e) {
    return (e - t) / n;
  } : Np(isNaN(n) ? NaN : 0.5);
}
function Tp(t, n) {
  var e;
  return t > n && (e = t, t = n, n = e), function(r) {
    return Math.max(t, Math.min(n, r));
  };
}
function Sp(t, n, e) {
  var r = t[0], i = t[1], o = n[0], a = n[1];
  return i < r ? (r = Rr(i, r), o = e(a, o)) : (r = Rr(r, i), o = e(o, a)), function(s) {
    return o(r(s));
  };
}
function Ep(t, n, e) {
  var r = Math.min(t.length, n.length) - 1, i = new Array(r), o = new Array(r), a = -1;
  for (t[r] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++a < r; )
    i[a] = Rr(t[a], t[a + 1]), o[a] = e(n[a], n[a + 1]);
  return function(s) {
    var l = rl(t, s, 1, r) - 1;
    return o[l](i[l](s));
  };
}
function Pp(t, n) {
  return n.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown());
}
function Op() {
  var t = wo, n = wo, e = di, r, i, o, a = Gt, s, l, u;
  function c() {
    var f = Math.min(t.length, n.length);
    return a !== Gt && (a = Tp(t[0], t[f - 1])), s = f > 2 ? Ep : Sp, l = u = null, h;
  }
  function h(f) {
    return f == null || isNaN(f = +f) ? o : (l || (l = s(t.map(r), n, e)))(r(a(f)));
  }
  return h.invert = function(f) {
    return a(i((u || (u = s(n, t.map(r), J)))(f)));
  }, h.domain = function(f) {
    return arguments.length ? (t = Array.from(f, kp), c()) : t.slice();
  }, h.range = function(f) {
    return arguments.length ? (n = Array.from(f), c()) : n.slice();
  }, h.rangeRound = function(f) {
    return n = Array.from(f), e = Mf, c();
  }, h.clamp = function(f) {
    return arguments.length ? (a = f ? !0 : Gt, c()) : a !== Gt;
  }, h.interpolate = function(f) {
    return arguments.length ? (e = f, c()) : e;
  }, h.unknown = function(f) {
    return arguments.length ? (o = f, h) : o;
  }, function(f, p) {
    return r = f, i = p, c();
  };
}
function zp() {
  return Op()(Gt, Gt);
}
function Cp(t, n, e, r) {
  var i = ul(t, n, e), o;
  switch (r = Ee(r ?? ",f"), r.type) {
    case "s": {
      var a = Math.max(Math.abs(t), Math.abs(n));
      return r.precision == null && !isNaN(o = Mp(i, a)) && (r.precision = o), hs(r, a);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      r.precision == null && !isNaN(o = Ap(i, Math.max(Math.abs(t), Math.abs(n)))) && (r.precision = o - (r.type === "e"));
      break;
    }
    case "f":
    case "%": {
      r.precision == null && !isNaN(o = xp(i)) && (r.precision = o - (r.type === "%") * 2);
      break;
    }
  }
  return Ge(r);
}
function Ip(t) {
  var n = t.domain;
  return t.ticks = function(e) {
    var r = n();
    return sl(r[0], r[r.length - 1], e ?? 10);
  }, t.tickFormat = function(e, r) {
    var i = n();
    return Cp(i[0], i[i.length - 1], e ?? 10, r);
  }, t.nice = function(e) {
    e == null && (e = 10);
    var r = n(), i = 0, o = r.length - 1, a = r[i], s = r[o], l, u, c = 10;
    for (s < a && (u = a, a = s, s = u, u = i, i = o, o = u); c-- > 0; ) {
      if (u = kr(a, s, e), u === l)
        return r[i] = a, r[o] = s, n(r);
      if (u > 0)
        a = Math.floor(a / u) * u, s = Math.ceil(s / u) * u;
      else if (u < 0)
        a = Math.ceil(a * u) / u, s = Math.floor(s * u) / u;
      else
        break;
      l = u;
    }
    return t;
  }, t;
}
function hn() {
  var t = zp();
  return t.copy = function() {
    return Pp(t, hn());
  }, $p.apply(t, arguments), Ip(t);
}
function Mn(t, n, e) {
  this.k = t, this.x = n, this.y = e;
}
Mn.prototype = {
  constructor: Mn,
  scale: function(t) {
    return t === 1 ? this : new Mn(this.k * t, this.x, this.y);
  },
  translate: function(t, n) {
    return t === 0 & n === 0 ? this : new Mn(this.k, this.x + this.k * t, this.y + this.k * n);
  },
  apply: function(t) {
    return [t[0] * this.k + this.x, t[1] * this.k + this.y];
  },
  applyX: function(t) {
    return t * this.k + this.x;
  },
  applyY: function(t) {
    return t * this.k + this.y;
  },
  invert: function(t) {
    return [(t[0] - this.x) / this.k, (t[1] - this.y) / this.k];
  },
  invertX: function(t) {
    return (t - this.x) / this.k;
  },
  invertY: function(t) {
    return (t - this.y) / this.k;
  },
  rescaleX: function(t) {
    return t.copy().domain(t.range().map(this.invertX, this).map(t.invert, t));
  },
  rescaleY: function(t) {
    return t.copy().domain(t.range().map(this.invertY, this).map(t.invert, t));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
Mn.prototype;
(function() {
  try {
    if (typeof document < "u") {
      var t = document.createElement("style");
      t.appendChild(document.createTextNode('.d3-widgets{--color-border: rgb(150, 150, 150);--color-background: #ccc;--color-text: #000;--color-symbol: #fff;--color-lit: #eee;--color-lit-symbol: #bbb;--color-selected: #000;--color-handle: #fff;font-size:var(--d3w-font-size, 16px);line-height:var(--d3w-line-height, 1.25);font-family:var(--d3w-font-family, system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);font-weight:var(--d3w-font-weight, 400)}@media (prefers-color-scheme: dark){.d3-widgets{--color-border: rgb(105, 105, 105);--color-background: #333;--color-text: #bcbcbc;--color-symbol: #000;--color-lit: #111;--color-lit-symbol: #444;--color-selected: #dbdbdb;--color-handle: #9f9f9f}}.d3-widgets.dark-mode{--color-border: rgb(105, 105, 105);--color-background: #333;--color-text: #bcbcbc;--color-symbol: #000;--color-lit: #111;--color-lit-symbol: #444;--color-selected: #dbdbdb;--color-handle: #9f9f9f}._widget_1279t_47{stroke:var(--color-border);stroke-width:1px;cursor:pointer;pointer-events:all;stroke-opacity:1;fill-opacity:1;fill:var(--color-background);font-size:1em}._widget_1279t_47 ._title_1279t_59{font-size:1.25em;fill:var(--color-text);stroke:none;text-anchor:middle}._widget_1279t_47 ._label_1279t_67{fill:var(--color-text);stroke:none}._widget_1279t_47 ._lit_1279t_72{fill:var(--color-lit)}._button_1279t_76>._symbol_1279t_76,._radio_1279t_77>._radiobutton_1279t_77>._symbol_1279t_76{fill:var(--color-symbol);fill-rule:nonzero;pointer-events:none}._widget_1279t_47 ._symbol_1279t_76._selected_1279t_83,._toggle_1279t_84._selected_1279t_83,._widget_1279t_47 ._symbol_1279t_76._selected_1279t_83._lit_1279t_72{fill:var(--color-selected)}._widget_1279t_47 ._symbol_1279t_76._lit_1279t_72{fill:var(--color-lit-symbol)}._slider_1279t_93>._track_1279t_93,._toggle_1279t_84>._track_1279t_93{pointer-events:none}._slider_1279t_93>._track_overlay_1279t_98,._toggle_1279t_84>._track_overlay_1279t_98{pointer-events:all;cursor:pointer;fill:transparent;stroke:transparent}._slider_1279t_93>._handle_1279t_106,._toggle_1279t_84>._handle_1279t_106{fill:var(--color-handle)}')), document.head.appendChild(t);
    }
  } catch (n) {
    console.error("vite-plugin-css-injected-by-js", n);
  }
})();
function _e(t, n) {
  return t == null || n == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function Rp(t, n) {
  return t == null || n == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function ps(t) {
  let n, e, r;
  t.length !== 2 ? (n = _e, e = (s, l) => _e(t(s), l), r = (s, l) => t(s) - l) : (n = t === _e || t === Rp ? t : jp, e = t, r = t);
  function i(s, l, u = 0, c = s.length) {
    if (u < c) {
      if (n(l, l) !== 0) return c;
      do {
        const h = u + c >>> 1;
        e(s[h], l) < 0 ? u = h + 1 : c = h;
      } while (u < c);
    }
    return u;
  }
  function o(s, l, u = 0, c = s.length) {
    if (u < c) {
      if (n(l, l) !== 0) return c;
      do {
        const h = u + c >>> 1;
        e(s[h], l) <= 0 ? u = h + 1 : c = h;
      } while (u < c);
    }
    return u;
  }
  function a(s, l, u = 0, c = s.length) {
    const h = i(s, l, u, c - 1);
    return h > u && r(s[h - 1], l) > -r(s[h], l) ? h - 1 : h;
  }
  return { left: i, center: a, right: o };
}
function jp() {
  return 0;
}
function Dp(t) {
  return t === null ? NaN : +t;
}
const Fp = ps(_e), Lp = Fp.right;
ps(Dp).center;
const qp = Math.sqrt(50), Xp = Math.sqrt(10), Bp = Math.sqrt(2);
function Pe(t, n, e) {
  const r = (n - t) / Math.max(0, e), i = Math.floor(Math.log10(r)), o = r / Math.pow(10, i), a = o >= qp ? 10 : o >= Xp ? 5 : o >= Bp ? 2 : 1;
  let s, l, u;
  return i < 0 ? (u = Math.pow(10, -i) / a, s = Math.round(t * u), l = Math.round(n * u), s / u < t && ++s, l / u > n && --l, u = -u) : (u = Math.pow(10, i) * a, s = Math.round(t / u), l = Math.round(n / u), s * u < t && ++s, l * u > n && --l), l < s && 0.5 <= e && e < 2 ? Pe(t, n, e * 2) : [s, l, u];
}
function Hp(t, n, e) {
  if (n = +n, t = +t, e = +e, !(e > 0)) return [];
  if (t === n) return [t];
  const r = n < t, [i, o, a] = r ? Pe(n, t, e) : Pe(t, n, e);
  if (!(o >= i)) return [];
  const s = o - i + 1, l = new Array(s);
  if (r)
    if (a < 0) for (let u = 0; u < s; ++u) l[u] = (o - u) / -a;
    else for (let u = 0; u < s; ++u) l[u] = (o - u) * a;
  else if (a < 0) for (let u = 0; u < s; ++u) l[u] = (i + u) / -a;
  else for (let u = 0; u < s; ++u) l[u] = (i + u) * a;
  return l;
}
function jr(t, n, e) {
  return n = +n, t = +t, e = +e, Pe(t, n, e)[2];
}
function Up(t, n, e) {
  n = +n, t = +t, e = +e;
  const r = n < t, i = r ? jr(n, t, e) : jr(t, n, e);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function oe(t, n) {
  let e;
  for (const r of t)
    r != null && (e < r || e === void 0 && r >= r) && (e = r);
  return e;
}
function Yp(t, n, e) {
  t = +t, n = +n, e = (i = arguments.length) < 2 ? (n = t, t = 0, 1) : i < 3 ? 1 : +e;
  for (var r = -1, i = Math.max(0, Math.ceil((n - t) / e)) | 0, o = new Array(i); ++r < i; )
    o[r] = t + r * e;
  return o;
}
var Vp = { value: () => {
} };
function bi() {
  for (var t = 0, n = arguments.length, e = {}, r; t < n; ++t) {
    if (!(r = arguments[t] + "") || r in e || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
    e[r] = [];
  }
  return new ve(e);
}
function ve(t) {
  this._ = t;
}
function Gp(t, n) {
  return t.trim().split(/^|\s+/).map(function(e) {
    var r = "", i = e.indexOf(".");
    if (i >= 0 && (r = e.slice(i + 1), e = e.slice(0, i)), e && !n.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    return { type: e, name: r };
  });
}
ve.prototype = bi.prototype = {
  constructor: ve,
  on: function(t, n) {
    var e = this._, r = Gp(t + "", e), i, o = -1, a = r.length;
    if (arguments.length < 2) {
      for (; ++o < a; ) if ((i = (t = r[o]).type) && (i = Kp(e[i], t.name))) return i;
      return;
    }
    if (n != null && typeof n != "function") throw new Error("invalid callback: " + n);
    for (; ++o < a; )
      if (i = (t = r[o]).type) e[i] = bo(e[i], t.name, n);
      else if (n == null) for (i in e) e[i] = bo(e[i], t.name, null);
    return this;
  },
  copy: function() {
    var t = {}, n = this._;
    for (var e in n) t[e] = n[e].slice();
    return new ve(t);
  },
  call: function(t, n) {
    if ((i = arguments.length - 2) > 0) for (var e = new Array(i), r = 0, i, o; r < i; ++r) e[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (o = this._[t], r = 0, i = o.length; r < i; ++r) o[r].value.apply(n, e);
  },
  apply: function(t, n, e) {
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (var r = this._[t], i = 0, o = r.length; i < o; ++i) r[i].value.apply(n, e);
  }
};
function Kp(t, n) {
  for (var e = 0, r = t.length, i; e < r; ++e)
    if ((i = t[e]).name === n)
      return i.value;
}
function bo(t, n, e) {
  for (var r = 0, i = t.length; r < i; ++r)
    if (t[r].name === n) {
      t[r] = Vp, t = t.slice(0, r).concat(t.slice(r + 1));
      break;
    }
  return e != null && t.push({ name: n, value: e }), t;
}
var Dr = "http://www.w3.org/1999/xhtml";
const xo = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Dr,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ke(t) {
  var n = t += "", e = n.indexOf(":");
  return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), xo.hasOwnProperty(n) ? { space: xo[n], local: t } : t;
}
function Wp(t) {
  return function() {
    var n = this.ownerDocument, e = this.namespaceURI;
    return e === Dr && n.documentElement.namespaceURI === Dr ? n.createElement(t) : n.createElementNS(e, t);
  };
}
function Zp(t) {
  return function() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  };
}
function ds(t) {
  var n = Ke(t);
  return (n.local ? Zp : Wp)(n);
}
function Jp() {
}
function xi(t) {
  return t == null ? Jp : function() {
    return this.querySelector(t);
  };
}
function Qp(t) {
  typeof t != "function" && (t = xi(t));
  for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = n[i], a = o.length, s = r[i] = new Array(a), l, u, c = 0; c < a; ++c)
      (l = o[c]) && (u = t.call(l, l.__data__, c, o)) && ("__data__" in l && (u.__data__ = l.__data__), s[c] = u);
  return new W(r, this._parents);
}
function td(t) {
  return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
}
function nd() {
  return [];
}
function gs(t) {
  return t == null ? nd : function() {
    return this.querySelectorAll(t);
  };
}
function ed(t) {
  return function() {
    return td(t.apply(this, arguments));
  };
}
function rd(t) {
  typeof t == "function" ? t = ed(t) : t = gs(t);
  for (var n = this._groups, e = n.length, r = [], i = [], o = 0; o < e; ++o)
    for (var a = n[o], s = a.length, l, u = 0; u < s; ++u)
      (l = a[u]) && (r.push(t.call(l, l.__data__, u, a)), i.push(l));
  return new W(r, i);
}
function ys(t) {
  return function() {
    return this.matches(t);
  };
}
function _s(t) {
  return function(n) {
    return n.matches(t);
  };
}
var id = Array.prototype.find;
function od(t) {
  return function() {
    return id.call(this.children, t);
  };
}
function ad() {
  return this.firstElementChild;
}
function sd(t) {
  return this.select(t == null ? ad : od(typeof t == "function" ? t : _s(t)));
}
var ud = Array.prototype.filter;
function ld() {
  return Array.from(this.children);
}
function cd(t) {
  return function() {
    return ud.call(this.children, t);
  };
}
function fd(t) {
  return this.selectAll(t == null ? ld : cd(typeof t == "function" ? t : _s(t)));
}
function hd(t) {
  typeof t != "function" && (t = ys(t));
  for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = n[i], a = o.length, s = r[i] = [], l, u = 0; u < a; ++u)
      (l = o[u]) && t.call(l, l.__data__, u, o) && s.push(l);
  return new W(r, this._parents);
}
function vs(t) {
  return new Array(t.length);
}
function pd() {
  return new W(this._enter || this._groups.map(vs), this._parents);
}
function Oe(t, n) {
  this.ownerDocument = t.ownerDocument, this.namespaceURI = t.namespaceURI, this._next = null, this._parent = t, this.__data__ = n;
}
Oe.prototype = {
  constructor: Oe,
  appendChild: function(t) {
    return this._parent.insertBefore(t, this._next);
  },
  insertBefore: function(t, n) {
    return this._parent.insertBefore(t, n);
  },
  querySelector: function(t) {
    return this._parent.querySelector(t);
  },
  querySelectorAll: function(t) {
    return this._parent.querySelectorAll(t);
  }
};
function dd(t) {
  return function() {
    return t;
  };
}
function gd(t, n, e, r, i, o) {
  for (var a = 0, s, l = n.length, u = o.length; a < u; ++a)
    (s = n[a]) ? (s.__data__ = o[a], r[a] = s) : e[a] = new Oe(t, o[a]);
  for (; a < l; ++a)
    (s = n[a]) && (i[a] = s);
}
function yd(t, n, e, r, i, o, a) {
  var s, l, u = /* @__PURE__ */ new Map(), c = n.length, h = o.length, f = new Array(c), p;
  for (s = 0; s < c; ++s)
    (l = n[s]) && (f[s] = p = a.call(l, l.__data__, s, n) + "", u.has(p) ? i[s] = l : u.set(p, l));
  for (s = 0; s < h; ++s)
    p = a.call(t, o[s], s, o) + "", (l = u.get(p)) ? (r[s] = l, l.__data__ = o[s], u.delete(p)) : e[s] = new Oe(t, o[s]);
  for (s = 0; s < c; ++s)
    (l = n[s]) && u.get(f[s]) === l && (i[s] = l);
}
function _d(t) {
  return t.__data__;
}
function vd(t, n) {
  if (!arguments.length) return Array.from(this, _d);
  var e = n ? yd : gd, r = this._parents, i = this._groups;
  typeof t != "function" && (t = dd(t));
  for (var o = i.length, a = new Array(o), s = new Array(o), l = new Array(o), u = 0; u < o; ++u) {
    var c = r[u], h = i[u], f = h.length, p = md(t.call(c, c && c.__data__, u, r)), g = p.length, _ = s[u] = new Array(g), v = a[u] = new Array(g), m = l[u] = new Array(f);
    e(c, h, _, v, m, p, n);
    for (var y = 0, x = 0, d, w; y < g; ++y)
      if (d = _[y]) {
        for (y >= x && (x = y + 1); !(w = v[x]) && ++x < g; ) ;
        d._next = w || null;
      }
  }
  return a = new W(a, r), a._enter = s, a._exit = l, a;
}
function md(t) {
  return typeof t == "object" && "length" in t ? t : Array.from(t);
}
function wd() {
  return new W(this._exit || this._groups.map(vs), this._parents);
}
function bd(t, n, e) {
  var r = this.enter(), i = this, o = this.exit();
  return typeof t == "function" ? (r = t(r), r && (r = r.selection())) : r = r.append(t + ""), n != null && (i = n(i), i && (i = i.selection())), e == null ? o.remove() : e(o), r && i ? r.merge(i).order() : i;
}
function xd(t) {
  for (var n = t.selection ? t.selection() : t, e = this._groups, r = n._groups, i = e.length, o = r.length, a = Math.min(i, o), s = new Array(i), l = 0; l < a; ++l)
    for (var u = e[l], c = r[l], h = u.length, f = s[l] = new Array(h), p, g = 0; g < h; ++g)
      (p = u[g] || c[g]) && (f[g] = p);
  for (; l < i; ++l)
    s[l] = e[l];
  return new W(s, this._parents);
}
function Md() {
  for (var t = this._groups, n = -1, e = t.length; ++n < e; )
    for (var r = t[n], i = r.length - 1, o = r[i], a; --i >= 0; )
      (a = r[i]) && (o && a.compareDocumentPosition(o) ^ 4 && o.parentNode.insertBefore(a, o), o = a);
  return this;
}
function Ad(t) {
  t || (t = $d);
  function n(h, f) {
    return h && f ? t(h.__data__, f.__data__) : !h - !f;
  }
  for (var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o) {
    for (var a = e[o], s = a.length, l = i[o] = new Array(s), u, c = 0; c < s; ++c)
      (u = a[c]) && (l[c] = u);
    l.sort(n);
  }
  return new W(i, this._parents).order();
}
function $d(t, n) {
  return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function Nd() {
  var t = arguments[0];
  return arguments[0] = this, t.apply(null, arguments), this;
}
function kd() {
  return Array.from(this);
}
function Td() {
  for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
    for (var r = t[n], i = 0, o = r.length; i < o; ++i) {
      var a = r[i];
      if (a) return a;
    }
  return null;
}
function Sd() {
  let t = 0;
  for (const n of this) ++t;
  return t;
}
function Ed() {
  return !this.node();
}
function Pd(t) {
  for (var n = this._groups, e = 0, r = n.length; e < r; ++e)
    for (var i = n[e], o = 0, a = i.length, s; o < a; ++o)
      (s = i[o]) && t.call(s, s.__data__, o, i);
  return this;
}
function Od(t) {
  return function() {
    this.removeAttribute(t);
  };
}
function zd(t) {
  return function() {
    this.removeAttributeNS(t.space, t.local);
  };
}
function Cd(t, n) {
  return function() {
    this.setAttribute(t, n);
  };
}
function Id(t, n) {
  return function() {
    this.setAttributeNS(t.space, t.local, n);
  };
}
function Rd(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    e == null ? this.removeAttribute(t) : this.setAttribute(t, e);
  };
}
function jd(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    e == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, e);
  };
}
function Dd(t, n) {
  var e = Ke(t);
  if (arguments.length < 2) {
    var r = this.node();
    return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
  }
  return this.each((n == null ? e.local ? zd : Od : typeof n == "function" ? e.local ? jd : Rd : e.local ? Id : Cd)(e, n));
}
function ms(t) {
  return t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView;
}
function Fd(t) {
  return function() {
    this.style.removeProperty(t);
  };
}
function Ld(t, n, e) {
  return function() {
    this.style.setProperty(t, n, e);
  };
}
function qd(t, n, e) {
  return function() {
    var r = n.apply(this, arguments);
    r == null ? this.style.removeProperty(t) : this.style.setProperty(t, r, e);
  };
}
function Xd(t, n, e) {
  return arguments.length > 1 ? this.each((n == null ? Fd : typeof n == "function" ? qd : Ld)(t, n, e ?? "")) : rn(this.node(), t);
}
function rn(t, n) {
  return t.style.getPropertyValue(n) || ms(t).getComputedStyle(t, null).getPropertyValue(n);
}
function Bd(t) {
  return function() {
    delete this[t];
  };
}
function Hd(t, n) {
  return function() {
    this[t] = n;
  };
}
function Ud(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    e == null ? delete this[t] : this[t] = e;
  };
}
function Yd(t, n) {
  return arguments.length > 1 ? this.each((n == null ? Bd : typeof n == "function" ? Ud : Hd)(t, n)) : this.node()[t];
}
function ws(t) {
  return t.trim().split(/^|\s+/);
}
function Mi(t) {
  return t.classList || new bs(t);
}
function bs(t) {
  this._node = t, this._names = ws(t.getAttribute("class") || "");
}
bs.prototype = {
  add: function(t) {
    var n = this._names.indexOf(t);
    n < 0 && (this._names.push(t), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(t) {
    var n = this._names.indexOf(t);
    n >= 0 && (this._names.splice(n, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(t) {
    return this._names.indexOf(t) >= 0;
  }
};
function xs(t, n) {
  for (var e = Mi(t), r = -1, i = n.length; ++r < i; ) e.add(n[r]);
}
function Ms(t, n) {
  for (var e = Mi(t), r = -1, i = n.length; ++r < i; ) e.remove(n[r]);
}
function Vd(t) {
  return function() {
    xs(this, t);
  };
}
function Gd(t) {
  return function() {
    Ms(this, t);
  };
}
function Kd(t, n) {
  return function() {
    (n.apply(this, arguments) ? xs : Ms)(this, t);
  };
}
function Wd(t, n) {
  var e = ws(t + "");
  if (arguments.length < 2) {
    for (var r = Mi(this.node()), i = -1, o = e.length; ++i < o; ) if (!r.contains(e[i])) return !1;
    return !0;
  }
  return this.each((typeof n == "function" ? Kd : n ? Vd : Gd)(e, n));
}
function Zd() {
  this.textContent = "";
}
function Jd(t) {
  return function() {
    this.textContent = t;
  };
}
function Qd(t) {
  return function() {
    var n = t.apply(this, arguments);
    this.textContent = n ?? "";
  };
}
function tg(t) {
  return arguments.length ? this.each(t == null ? Zd : (typeof t == "function" ? Qd : Jd)(t)) : this.node().textContent;
}
function ng() {
  this.innerHTML = "";
}
function eg(t) {
  return function() {
    this.innerHTML = t;
  };
}
function rg(t) {
  return function() {
    var n = t.apply(this, arguments);
    this.innerHTML = n ?? "";
  };
}
function ig(t) {
  return arguments.length ? this.each(t == null ? ng : (typeof t == "function" ? rg : eg)(t)) : this.node().innerHTML;
}
function og() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function ag() {
  return this.each(og);
}
function sg() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function ug() {
  return this.each(sg);
}
function lg(t) {
  var n = typeof t == "function" ? t : ds(t);
  return this.select(function() {
    return this.appendChild(n.apply(this, arguments));
  });
}
function cg() {
  return null;
}
function fg(t, n) {
  var e = typeof t == "function" ? t : ds(t), r = n == null ? cg : typeof n == "function" ? n : xi(n);
  return this.select(function() {
    return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function hg() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
function pg() {
  return this.each(hg);
}
function dg() {
  var t = this.cloneNode(!1), n = this.parentNode;
  return n ? n.insertBefore(t, this.nextSibling) : t;
}
function gg() {
  var t = this.cloneNode(!0), n = this.parentNode;
  return n ? n.insertBefore(t, this.nextSibling) : t;
}
function yg(t) {
  return this.select(t ? gg : dg);
}
function _g(t) {
  return arguments.length ? this.property("__data__", t) : this.node().__data__;
}
function vg(t) {
  return function(n) {
    t.call(this, n, this.__data__);
  };
}
function mg(t) {
  return t.trim().split(/^|\s+/).map(function(n) {
    var e = "", r = n.indexOf(".");
    return r >= 0 && (e = n.slice(r + 1), n = n.slice(0, r)), { type: n, name: e };
  });
}
function wg(t) {
  return function() {
    var n = this.__on;
    if (n) {
      for (var e = 0, r = -1, i = n.length, o; e < i; ++e)
        o = n[e], (!t.type || o.type === t.type) && o.name === t.name ? this.removeEventListener(o.type, o.listener, o.options) : n[++r] = o;
      ++r ? n.length = r : delete this.__on;
    }
  };
}
function bg(t, n, e) {
  return function() {
    var r = this.__on, i, o = vg(n);
    if (r) {
      for (var a = 0, s = r.length; a < s; ++a)
        if ((i = r[a]).type === t.type && i.name === t.name) {
          this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = o, i.options = e), i.value = n;
          return;
        }
    }
    this.addEventListener(t.type, o, e), i = { type: t.type, name: t.name, value: n, listener: o, options: e }, r ? r.push(i) : this.__on = [i];
  };
}
function xg(t, n, e) {
  var r = mg(t + ""), i, o = r.length, a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, u = s.length, c; l < u; ++l)
        for (i = 0, c = s[l]; i < o; ++i)
          if ((a = r[i]).type === c.type && a.name === c.name)
            return c.value;
    }
    return;
  }
  for (s = n ? bg : wg, i = 0; i < o; ++i) this.each(s(r[i], n, e));
  return this;
}
function As(t, n, e) {
  var r = ms(t), i = r.CustomEvent;
  typeof i == "function" ? i = new i(n, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(n, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(n, !1, !1)), t.dispatchEvent(i);
}
function Mg(t, n) {
  return function() {
    return As(this, t, n);
  };
}
function Ag(t, n) {
  return function() {
    return As(this, t, n.apply(this, arguments));
  };
}
function $g(t, n) {
  return this.each((typeof n == "function" ? Ag : Mg)(t, n));
}
function* Ng() {
  for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
    for (var r = t[n], i = 0, o = r.length, a; i < o; ++i)
      (a = r[i]) && (yield a);
}
var $s = [null];
function W(t, n) {
  this._groups = t, this._parents = n;
}
function Gn() {
  return new W([[document.documentElement]], $s);
}
function kg() {
  return this;
}
W.prototype = Gn.prototype = {
  constructor: W,
  select: Qp,
  selectAll: rd,
  selectChild: sd,
  selectChildren: fd,
  filter: hd,
  data: vd,
  enter: pd,
  exit: wd,
  join: bd,
  merge: xd,
  selection: kg,
  order: Md,
  sort: Ad,
  call: Nd,
  nodes: kd,
  node: Td,
  size: Sd,
  empty: Ed,
  each: Pd,
  attr: Dd,
  style: Xd,
  property: Yd,
  classed: Wd,
  text: tg,
  html: ig,
  raise: ag,
  lower: ug,
  append: lg,
  insert: fg,
  remove: pg,
  clone: yg,
  datum: _g,
  on: xg,
  dispatch: $g,
  [Symbol.iterator]: Ng
};
function F(t) {
  return typeof t == "string" ? new W([[document.querySelector(t)]], [document.documentElement]) : new W([[t]], $s);
}
function Tg(t) {
  let n;
  for (; n = t.sourceEvent; ) t = n;
  return t;
}
function Mo(t, n) {
  if (t = Tg(t), n === void 0 && (n = t.currentTarget), n) {
    var e = n.ownerSVGElement || n;
    if (e.createSVGPoint) {
      var r = e.createSVGPoint();
      return r.x = t.clientX, r.y = t.clientY, r = r.matrixTransform(n.getScreenCTM().inverse()), [r.x, r.y];
    }
    if (n.getBoundingClientRect) {
      var i = n.getBoundingClientRect();
      return [t.clientX - i.left - n.clientLeft, t.clientY - i.top - n.clientTop];
    }
  }
  return [t.pageX, t.pageY];
}
const Sg = { passive: !1 }, Rn = { capture: !0, passive: !1 };
function dr(t) {
  t.stopImmediatePropagation();
}
function Jt(t) {
  t.preventDefault(), t.stopImmediatePropagation();
}
function Eg(t) {
  var n = t.document.documentElement, e = F(t).on("dragstart.drag", Jt, Rn);
  "onselectstart" in n ? e.on("selectstart.drag", Jt, Rn) : (n.__noselect = n.style.MozUserSelect, n.style.MozUserSelect = "none");
}
function Pg(t, n) {
  var e = t.document.documentElement, r = F(t).on("dragstart.drag", null);
  n && (r.on("click.drag", Jt, Rn), setTimeout(function() {
    r.on("click.drag", null);
  }, 0)), "onselectstart" in e ? r.on("selectstart.drag", null) : (e.style.MozUserSelect = e.__noselect, delete e.__noselect);
}
const ae = (t) => () => t;
function Fr(t, {
  sourceEvent: n,
  subject: e,
  target: r,
  identifier: i,
  active: o,
  x: a,
  y: s,
  dx: l,
  dy: u,
  dispatch: c
}) {
  Object.defineProperties(this, {
    type: { value: t, enumerable: !0, configurable: !0 },
    sourceEvent: { value: n, enumerable: !0, configurable: !0 },
    subject: { value: e, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: i, enumerable: !0, configurable: !0 },
    active: { value: o, enumerable: !0, configurable: !0 },
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: u, enumerable: !0, configurable: !0 },
    _: { value: c }
  });
}
Fr.prototype.on = function() {
  var t = this._.on.apply(this._, arguments);
  return t === this._ ? this : t;
};
function Og(t) {
  return !t.ctrlKey && !t.button;
}
function zg() {
  return this.parentNode;
}
function Cg(t, n) {
  return n ?? { x: t.x, y: t.y };
}
function Ig() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Rg() {
  var t = Og, n = zg, e = Cg, r = Ig, i = {}, o = bi("start", "drag", "end"), a = 0, s, l, u, c, h = 0;
  function f(d) {
    d.on("mousedown.drag", p).filter(r).on("touchstart.drag", v).on("touchmove.drag", m, Sg).on("touchend.drag touchcancel.drag", y).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function p(d, w) {
    if (!(c || !t.call(this, d, w))) {
      var M = x(this, n.call(this, d, w), d, w, "mouse");
      M && (F(d.view).on("mousemove.drag", g, Rn).on("mouseup.drag", _, Rn), Eg(d.view), dr(d), u = !1, s = d.clientX, l = d.clientY, M("start", d));
    }
  }
  function g(d) {
    if (Jt(d), !u) {
      var w = d.clientX - s, M = d.clientY - l;
      u = w * w + M * M > h;
    }
    i.mouse("drag", d);
  }
  function _(d) {
    F(d.view).on("mousemove.drag mouseup.drag", null), Pg(d.view, u), Jt(d), i.mouse("end", d);
  }
  function v(d, w) {
    if (t.call(this, d, w)) {
      var M = d.changedTouches, A = n.call(this, d, w), N = M.length, E, z;
      for (E = 0; E < N; ++E)
        (z = x(this, A, d, w, M[E].identifier, M[E])) && (dr(d), z("start", d, M[E]));
    }
  }
  function m(d) {
    var w = d.changedTouches, M = w.length, A, N;
    for (A = 0; A < M; ++A)
      (N = i[w[A].identifier]) && (Jt(d), N("drag", d, w[A]));
  }
  function y(d) {
    var w = d.changedTouches, M = w.length, A, N;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), A = 0; A < M; ++A)
      (N = i[w[A].identifier]) && (dr(d), N("end", d, w[A]));
  }
  function x(d, w, M, A, N, E) {
    var z = o.copy(), b = Mo(E || M, w), D, T, j;
    if ((j = e.call(d, new Fr("beforestart", {
      sourceEvent: M,
      target: f,
      identifier: N,
      active: a,
      x: b[0],
      y: b[1],
      dx: 0,
      dy: 0,
      dispatch: z
    }), A)) != null)
      return D = j.x - b[0] || 0, T = j.y - b[1] || 0, function ft(L, q, V) {
        var C = b, Et;
        switch (L) {
          case "start":
            i[N] = ft, Et = a++;
            break;
          case "end":
            delete i[N], --a;
          // falls through
          case "drag":
            b = Mo(V || q, w), Et = a;
            break;
        }
        z.call(
          L,
          d,
          new Fr(L, {
            sourceEvent: q,
            subject: j,
            target: f,
            identifier: N,
            active: Et,
            x: b[0] + D,
            y: b[1] + T,
            dx: b[0] - C[0],
            dy: b[1] - C[1],
            dispatch: z
          }),
          A
        );
      };
  }
  return f.filter = function(d) {
    return arguments.length ? (t = typeof d == "function" ? d : ae(!!d), f) : t;
  }, f.container = function(d) {
    return arguments.length ? (n = typeof d == "function" ? d : ae(d), f) : n;
  }, f.subject = function(d) {
    return arguments.length ? (e = typeof d == "function" ? d : ae(d), f) : e;
  }, f.touchable = function(d) {
    return arguments.length ? (r = typeof d == "function" ? d : ae(!!d), f) : r;
  }, f.on = function() {
    var d = o.on.apply(o, arguments);
    return d === o ? f : d;
  }, f.clickDistance = function(d) {
    return arguments.length ? (h = (d = +d) * d, f) : Math.sqrt(h);
  }, f;
}
function Ai(t, n, e) {
  t.prototype = n.prototype = e, e.constructor = t;
}
function Ns(t, n) {
  var e = Object.create(t.prototype);
  for (var r in n) e[r] = n[r];
  return e;
}
function Kn() {
}
var jn = 0.7, ze = 1 / jn, Qt = "\\s*([+-]?\\d+)\\s*", Dn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", st = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", jg = /^#([0-9a-f]{3,8})$/, Dg = new RegExp(`^rgb\\(${Qt},${Qt},${Qt}\\)$`), Fg = new RegExp(`^rgb\\(${st},${st},${st}\\)$`), Lg = new RegExp(`^rgba\\(${Qt},${Qt},${Qt},${Dn}\\)$`), qg = new RegExp(`^rgba\\(${st},${st},${st},${Dn}\\)$`), Xg = new RegExp(`^hsl\\(${Dn},${st},${st}\\)$`), Bg = new RegExp(`^hsla\\(${Dn},${st},${st},${Dn}\\)$`), Ao = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Ai(Kn, Lt, {
  copy(t) {
    return Object.assign(new this.constructor(), this, t);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: $o,
  // Deprecated! Use color.formatHex.
  formatHex: $o,
  formatHex8: Hg,
  formatHsl: Ug,
  formatRgb: No,
  toString: No
});
function $o() {
  return this.rgb().formatHex();
}
function Hg() {
  return this.rgb().formatHex8();
}
function Ug() {
  return ks(this).formatHsl();
}
function No() {
  return this.rgb().formatRgb();
}
function Lt(t) {
  var n, e;
  return t = (t + "").trim().toLowerCase(), (n = jg.exec(t)) ? (e = n[1].length, n = parseInt(n[1], 16), e === 6 ? ko(n) : e === 3 ? new Y(n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | n & 240, (n & 15) << 4 | n & 15, 1) : e === 8 ? se(n >> 24 & 255, n >> 16 & 255, n >> 8 & 255, (n & 255) / 255) : e === 4 ? se(n >> 12 & 15 | n >> 8 & 240, n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | n & 240, ((n & 15) << 4 | n & 15) / 255) : null) : (n = Dg.exec(t)) ? new Y(n[1], n[2], n[3], 1) : (n = Fg.exec(t)) ? new Y(n[1] * 255 / 100, n[2] * 255 / 100, n[3] * 255 / 100, 1) : (n = Lg.exec(t)) ? se(n[1], n[2], n[3], n[4]) : (n = qg.exec(t)) ? se(n[1] * 255 / 100, n[2] * 255 / 100, n[3] * 255 / 100, n[4]) : (n = Xg.exec(t)) ? Eo(n[1], n[2] / 100, n[3] / 100, 1) : (n = Bg.exec(t)) ? Eo(n[1], n[2] / 100, n[3] / 100, n[4]) : Ao.hasOwnProperty(t) ? ko(Ao[t]) : t === "transparent" ? new Y(NaN, NaN, NaN, 0) : null;
}
function ko(t) {
  return new Y(t >> 16 & 255, t >> 8 & 255, t & 255, 1);
}
function se(t, n, e, r) {
  return r <= 0 && (t = n = e = NaN), new Y(t, n, e, r);
}
function Yg(t) {
  return t instanceof Kn || (t = Lt(t)), t ? (t = t.rgb(), new Y(t.r, t.g, t.b, t.opacity)) : new Y();
}
function Lr(t, n, e, r) {
  return arguments.length === 1 ? Yg(t) : new Y(t, n, e, r ?? 1);
}
function Y(t, n, e, r) {
  this.r = +t, this.g = +n, this.b = +e, this.opacity = +r;
}
Ai(Y, Lr, Ns(Kn, {
  brighter(t) {
    return t = t == null ? ze : Math.pow(ze, t), new Y(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? jn : Math.pow(jn, t), new Y(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Y(jt(this.r), jt(this.g), jt(this.b), Ce(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: To,
  // Deprecated! Use color.formatHex.
  formatHex: To,
  formatHex8: Vg,
  formatRgb: So,
  toString: So
}));
function To() {
  return `#${zt(this.r)}${zt(this.g)}${zt(this.b)}`;
}
function Vg() {
  return `#${zt(this.r)}${zt(this.g)}${zt(this.b)}${zt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function So() {
  const t = Ce(this.opacity);
  return `${t === 1 ? "rgb(" : "rgba("}${jt(this.r)}, ${jt(this.g)}, ${jt(this.b)}${t === 1 ? ")" : `, ${t})`}`;
}
function Ce(t) {
  return isNaN(t) ? 1 : Math.max(0, Math.min(1, t));
}
function jt(t) {
  return Math.max(0, Math.min(255, Math.round(t) || 0));
}
function zt(t) {
  return t = jt(t), (t < 16 ? "0" : "") + t.toString(16);
}
function Eo(t, n, e, r) {
  return r <= 0 ? t = n = e = NaN : e <= 0 || e >= 1 ? t = n = NaN : n <= 0 && (t = NaN), new nt(t, n, e, r);
}
function ks(t) {
  if (t instanceof nt) return new nt(t.h, t.s, t.l, t.opacity);
  if (t instanceof Kn || (t = Lt(t)), !t) return new nt();
  if (t instanceof nt) return t;
  t = t.rgb();
  var n = t.r / 255, e = t.g / 255, r = t.b / 255, i = Math.min(n, e, r), o = Math.max(n, e, r), a = NaN, s = o - i, l = (o + i) / 2;
  return s ? (n === o ? a = (e - r) / s + (e < r) * 6 : e === o ? a = (r - n) / s + 2 : a = (n - e) / s + 4, s /= l < 0.5 ? o + i : 2 - o - i, a *= 60) : s = l > 0 && l < 1 ? 0 : a, new nt(a, s, l, t.opacity);
}
function Gg(t, n, e, r) {
  return arguments.length === 1 ? ks(t) : new nt(t, n, e, r ?? 1);
}
function nt(t, n, e, r) {
  this.h = +t, this.s = +n, this.l = +e, this.opacity = +r;
}
Ai(nt, Gg, Ns(Kn, {
  brighter(t) {
    return t = t == null ? ze : Math.pow(ze, t), new nt(this.h, this.s, this.l * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? jn : Math.pow(jn, t), new nt(this.h, this.s, this.l * t, this.opacity);
  },
  rgb() {
    var t = this.h % 360 + (this.h < 0) * 360, n = isNaN(t) || isNaN(this.s) ? 0 : this.s, e = this.l, r = e + (e < 0.5 ? e : 1 - e) * n, i = 2 * e - r;
    return new Y(
      gr(t >= 240 ? t - 240 : t + 120, i, r),
      gr(t, i, r),
      gr(t < 120 ? t + 240 : t - 120, i, r),
      this.opacity
    );
  },
  clamp() {
    return new nt(Po(this.h), ue(this.s), ue(this.l), Ce(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const t = Ce(this.opacity);
    return `${t === 1 ? "hsl(" : "hsla("}${Po(this.h)}, ${ue(this.s) * 100}%, ${ue(this.l) * 100}%${t === 1 ? ")" : `, ${t})`}`;
  }
}));
function Po(t) {
  return t = (t || 0) % 360, t < 0 ? t + 360 : t;
}
function ue(t) {
  return Math.max(0, Math.min(1, t || 0));
}
function gr(t, n, e) {
  return (t < 60 ? n + (e - n) * t / 60 : t < 180 ? e : t < 240 ? n + (e - n) * (240 - t) / 60 : n) * 255;
}
const $i = (t) => () => t;
function Kg(t, n) {
  return function(e) {
    return t + e * n;
  };
}
function Wg(t, n, e) {
  return t = Math.pow(t, e), n = Math.pow(n, e) - t, e = 1 / e, function(r) {
    return Math.pow(t + r * n, e);
  };
}
function Zg(t) {
  return (t = +t) == 1 ? Ts : function(n, e) {
    return e - n ? Wg(n, e, t) : $i(isNaN(n) ? e : n);
  };
}
function Ts(t, n) {
  var e = n - t;
  return e ? Kg(t, e) : $i(isNaN(t) ? n : t);
}
const Ie = (function t(n) {
  var e = Zg(n);
  function r(i, o) {
    var a = e((i = Lr(i)).r, (o = Lr(o)).r), s = e(i.g, o.g), l = e(i.b, o.b), u = Ts(i.opacity, o.opacity);
    return function(c) {
      return i.r = a(c), i.g = s(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return r.gamma = t, r;
})(1);
function Jg(t, n) {
  n || (n = []);
  var e = t ? Math.min(n.length, t.length) : 0, r = n.slice(), i;
  return function(o) {
    for (i = 0; i < e; ++i) r[i] = t[i] * (1 - o) + n[i] * o;
    return r;
  };
}
function Qg(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function t0(t, n) {
  var e = n ? n.length : 0, r = t ? Math.min(e, t.length) : 0, i = new Array(r), o = new Array(e), a;
  for (a = 0; a < r; ++a) i[a] = Ni(t[a], n[a]);
  for (; a < e; ++a) o[a] = n[a];
  return function(s) {
    for (a = 0; a < r; ++a) o[a] = i[a](s);
    return o;
  };
}
function n0(t, n) {
  var e = /* @__PURE__ */ new Date();
  return t = +t, n = +n, function(r) {
    return e.setTime(t * (1 - r) + n * r), e;
  };
}
function Q(t, n) {
  return t = +t, n = +n, function(e) {
    return t * (1 - e) + n * e;
  };
}
function e0(t, n) {
  var e = {}, r = {}, i;
  (t === null || typeof t != "object") && (t = {}), (n === null || typeof n != "object") && (n = {});
  for (i in n)
    i in t ? e[i] = Ni(t[i], n[i]) : r[i] = n[i];
  return function(o) {
    for (i in e) r[i] = e[i](o);
    return r;
  };
}
var qr = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, yr = new RegExp(qr.source, "g");
function r0(t) {
  return function() {
    return t;
  };
}
function i0(t) {
  return function(n) {
    return t(n) + "";
  };
}
function Ss(t, n) {
  var e = qr.lastIndex = yr.lastIndex = 0, r, i, o, a = -1, s = [], l = [];
  for (t = t + "", n = n + ""; (r = qr.exec(t)) && (i = yr.exec(n)); )
    (o = i.index) > e && (o = n.slice(e, o), s[a] ? s[a] += o : s[++a] = o), (r = r[0]) === (i = i[0]) ? s[a] ? s[a] += i : s[++a] = i : (s[++a] = null, l.push({ i: a, x: Q(r, i) })), e = yr.lastIndex;
  return e < n.length && (o = n.slice(e), s[a] ? s[a] += o : s[++a] = o), s.length < 2 ? l[0] ? i0(l[0].x) : r0(n) : (n = l.length, function(u) {
    for (var c = 0, h; c < n; ++c) s[(h = l[c]).i] = h.x(u);
    return s.join("");
  });
}
function Ni(t, n) {
  var e = typeof n, r;
  return n == null || e === "boolean" ? $i(n) : (e === "number" ? Q : e === "string" ? (r = Lt(n)) ? (n = r, Ie) : Ss : n instanceof Lt ? Ie : n instanceof Date ? n0 : Qg(n) ? Jg : Array.isArray(n) ? t0 : typeof n.valueOf != "function" && typeof n.toString != "function" || isNaN(n) ? e0 : Q)(t, n);
}
function o0(t, n) {
  return t = +t, n = +n, function(e) {
    return Math.round(t * (1 - e) + n * e);
  };
}
var Oo = 180 / Math.PI, Es = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Ps(t, n, e, r, i, o) {
  var a, s, l;
  return (a = Math.sqrt(t * t + n * n)) && (t /= a, n /= a), (l = t * e + n * r) && (e -= t * l, r -= n * l), (s = Math.sqrt(e * e + r * r)) && (e /= s, r /= s, l /= s), t * r < n * e && (t = -t, n = -n, l = -l, a = -a), {
    translateX: i,
    translateY: o,
    rotate: Math.atan2(n, t) * Oo,
    skewX: Math.atan(l) * Oo,
    scaleX: a,
    scaleY: s
  };
}
var le;
function a0(t) {
  const n = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(t + "");
  return n.isIdentity ? Es : Ps(n.a, n.b, n.c, n.d, n.e, n.f);
}
function s0(t) {
  return t == null || (le || (le = document.createElementNS("http://www.w3.org/2000/svg", "g")), le.setAttribute("transform", t), !(t = le.transform.baseVal.consolidate())) ? Es : (t = t.matrix, Ps(t.a, t.b, t.c, t.d, t.e, t.f));
}
function Os(t, n, e, r) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function o(u, c, h, f, p, g) {
    if (u !== h || c !== f) {
      var _ = p.push("translate(", null, n, null, e);
      g.push({ i: _ - 4, x: Q(u, h) }, { i: _ - 2, x: Q(c, f) });
    } else (h || f) && p.push("translate(" + h + n + f + e);
  }
  function a(u, c, h, f) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), f.push({ i: h.push(i(h) + "rotate(", null, r) - 2, x: Q(u, c) })) : c && h.push(i(h) + "rotate(" + c + r);
  }
  function s(u, c, h, f) {
    u !== c ? f.push({ i: h.push(i(h) + "skewX(", null, r) - 2, x: Q(u, c) }) : c && h.push(i(h) + "skewX(" + c + r);
  }
  function l(u, c, h, f, p, g) {
    if (u !== h || c !== f) {
      var _ = p.push(i(p) + "scale(", null, ",", null, ")");
      g.push({ i: _ - 4, x: Q(u, h) }, { i: _ - 2, x: Q(c, f) });
    } else (h !== 1 || f !== 1) && p.push(i(p) + "scale(" + h + "," + f + ")");
  }
  return function(u, c) {
    var h = [], f = [];
    return u = t(u), c = t(c), o(u.translateX, u.translateY, c.translateX, c.translateY, h, f), a(u.rotate, c.rotate, h, f), s(u.skewX, c.skewX, h, f), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, h, f), u = c = null, function(p) {
      for (var g = -1, _ = f.length, v; ++g < _; ) h[(v = f[g]).i] = v.x(p);
      return h.join("");
    };
  };
}
var u0 = Os(a0, "px, ", "px)", "deg)"), l0 = Os(s0, ", ", ")", ")"), on = 0, An = 0, vn = 0, zs = 1e3, Re, $n, je = 0, qt = 0, We = 0, Fn = typeof performance == "object" && performance.now ? performance : Date, Cs = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(t) {
  setTimeout(t, 17);
};
function ki() {
  return qt || (Cs(c0), qt = Fn.now() + We);
}
function c0() {
  qt = 0;
}
function De() {
  this._call = this._time = this._next = null;
}
De.prototype = Is.prototype = {
  constructor: De,
  restart: function(t, n, e) {
    if (typeof t != "function") throw new TypeError("callback is not a function");
    e = (e == null ? ki() : +e) + (n == null ? 0 : +n), !this._next && $n !== this && ($n ? $n._next = this : Re = this, $n = this), this._call = t, this._time = e, Xr();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Xr());
  }
};
function Is(t, n, e) {
  var r = new De();
  return r.restart(t, n, e), r;
}
function f0() {
  ki(), ++on;
  for (var t = Re, n; t; )
    (n = qt - t._time) >= 0 && t._call.call(void 0, n), t = t._next;
  --on;
}
function zo() {
  qt = (je = Fn.now()) + We, on = An = 0;
  try {
    f0();
  } finally {
    on = 0, p0(), qt = 0;
  }
}
function h0() {
  var t = Fn.now(), n = t - je;
  n > zs && (We -= n, je = t);
}
function p0() {
  for (var t, n = Re, e, r = 1 / 0; n; )
    n._call ? (r > n._time && (r = n._time), t = n, n = n._next) : (e = n._next, n._next = null, n = t ? t._next = e : Re = e);
  $n = t, Xr(r);
}
function Xr(t) {
  if (!on) {
    An && (An = clearTimeout(An));
    var n = t - qt;
    n > 24 ? (t < 1 / 0 && (An = setTimeout(zo, t - Fn.now() - We)), vn && (vn = clearInterval(vn))) : (vn || (je = Fn.now(), vn = setInterval(h0, zs)), on = 1, Cs(zo));
  }
}
function Co(t, n, e) {
  var r = new De();
  return n = n == null ? 0 : +n, r.restart((i) => {
    r.stop(), t(i + n);
  }, n, e), r;
}
var d0 = bi("start", "end", "cancel", "interrupt"), g0 = [], Rs = 0, Io = 1, Br = 2, me = 3, Ro = 4, Hr = 5, we = 6;
function Ze(t, n, e, r, i, o) {
  var a = t.__transition;
  if (!a) t.__transition = {};
  else if (e in a) return;
  y0(t, e, {
    name: n,
    index: r,
    // For context during callback.
    group: i,
    // For context during callback.
    on: d0,
    tween: g0,
    time: o.time,
    delay: o.delay,
    duration: o.duration,
    ease: o.ease,
    timer: null,
    state: Rs
  });
}
function Ti(t, n) {
  var e = it(t, n);
  if (e.state > Rs) throw new Error("too late; already scheduled");
  return e;
}
function ct(t, n) {
  var e = it(t, n);
  if (e.state > me) throw new Error("too late; already running");
  return e;
}
function it(t, n) {
  var e = t.__transition;
  if (!e || !(e = e[n])) throw new Error("transition not found");
  return e;
}
function y0(t, n, e) {
  var r = t.__transition, i;
  r[n] = e, e.timer = Is(o, 0, e.time);
  function o(u) {
    e.state = Io, e.timer.restart(a, e.delay, e.time), e.delay <= u && a(u - e.delay);
  }
  function a(u) {
    var c, h, f, p;
    if (e.state !== Io) return l();
    for (c in r)
      if (p = r[c], p.name === e.name) {
        if (p.state === me) return Co(a);
        p.state === Ro ? (p.state = we, p.timer.stop(), p.on.call("interrupt", t, t.__data__, p.index, p.group), delete r[c]) : +c < n && (p.state = we, p.timer.stop(), p.on.call("cancel", t, t.__data__, p.index, p.group), delete r[c]);
      }
    if (Co(function() {
      e.state === me && (e.state = Ro, e.timer.restart(s, e.delay, e.time), s(u));
    }), e.state = Br, e.on.call("start", t, t.__data__, e.index, e.group), e.state === Br) {
      for (e.state = me, i = new Array(f = e.tween.length), c = 0, h = -1; c < f; ++c)
        (p = e.tween[c].value.call(t, t.__data__, e.index, e.group)) && (i[++h] = p);
      i.length = h + 1;
    }
  }
  function s(u) {
    for (var c = u < e.duration ? e.ease.call(null, u / e.duration) : (e.timer.restart(l), e.state = Hr, 1), h = -1, f = i.length; ++h < f; )
      i[h].call(t, c);
    e.state === Hr && (e.on.call("end", t, t.__data__, e.index, e.group), l());
  }
  function l() {
    e.state = we, e.timer.stop(), delete r[n];
    for (var u in r) return;
    delete t.__transition;
  }
}
function _0(t, n) {
  var e = t.__transition, r, i, o = !0, a;
  if (e) {
    n = n == null ? null : n + "";
    for (a in e) {
      if ((r = e[a]).name !== n) {
        o = !1;
        continue;
      }
      i = r.state > Br && r.state < Hr, r.state = we, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", t, t.__data__, r.index, r.group), delete e[a];
    }
    o && delete t.__transition;
  }
}
function v0(t) {
  return this.each(function() {
    _0(this, t);
  });
}
function m0(t, n) {
  var e, r;
  return function() {
    var i = ct(this, t), o = i.tween;
    if (o !== e) {
      r = e = o;
      for (var a = 0, s = r.length; a < s; ++a)
        if (r[a].name === n) {
          r = r.slice(), r.splice(a, 1);
          break;
        }
    }
    i.tween = r;
  };
}
function w0(t, n, e) {
  var r, i;
  if (typeof e != "function") throw new Error();
  return function() {
    var o = ct(this, t), a = o.tween;
    if (a !== r) {
      i = (r = a).slice();
      for (var s = { name: n, value: e }, l = 0, u = i.length; l < u; ++l)
        if (i[l].name === n) {
          i[l] = s;
          break;
        }
      l === u && i.push(s);
    }
    o.tween = i;
  };
}
function b0(t, n) {
  var e = this._id;
  if (t += "", arguments.length < 2) {
    for (var r = it(this.node(), e).tween, i = 0, o = r.length, a; i < o; ++i)
      if ((a = r[i]).name === t)
        return a.value;
    return null;
  }
  return this.each((n == null ? m0 : w0)(e, t, n));
}
function Si(t, n, e) {
  var r = t._id;
  return t.each(function() {
    var i = ct(this, r);
    (i.value || (i.value = {}))[n] = e.apply(this, arguments);
  }), function(i) {
    return it(i, r).value[n];
  };
}
function js(t, n) {
  var e;
  return (typeof n == "number" ? Q : n instanceof Lt ? Ie : (e = Lt(n)) ? (n = e, Ie) : Ss)(t, n);
}
function x0(t) {
  return function() {
    this.removeAttribute(t);
  };
}
function M0(t) {
  return function() {
    this.removeAttributeNS(t.space, t.local);
  };
}
function A0(t, n, e) {
  var r, i = e + "", o;
  return function() {
    var a = this.getAttribute(t);
    return a === i ? null : a === r ? o : o = n(r = a, e);
  };
}
function $0(t, n, e) {
  var r, i = e + "", o;
  return function() {
    var a = this.getAttributeNS(t.space, t.local);
    return a === i ? null : a === r ? o : o = n(r = a, e);
  };
}
function N0(t, n, e) {
  var r, i, o;
  return function() {
    var a, s = e(this), l;
    return s == null ? void this.removeAttribute(t) : (a = this.getAttribute(t), l = s + "", a === l ? null : a === r && l === i ? o : (i = l, o = n(r = a, s)));
  };
}
function k0(t, n, e) {
  var r, i, o;
  return function() {
    var a, s = e(this), l;
    return s == null ? void this.removeAttributeNS(t.space, t.local) : (a = this.getAttributeNS(t.space, t.local), l = s + "", a === l ? null : a === r && l === i ? o : (i = l, o = n(r = a, s)));
  };
}
function T0(t, n) {
  var e = Ke(t), r = e === "transform" ? l0 : js;
  return this.attrTween(t, typeof n == "function" ? (e.local ? k0 : N0)(e, r, Si(this, "attr." + t, n)) : n == null ? (e.local ? M0 : x0)(e) : (e.local ? $0 : A0)(e, r, n));
}
function S0(t, n) {
  return function(e) {
    this.setAttribute(t, n.call(this, e));
  };
}
function E0(t, n) {
  return function(e) {
    this.setAttributeNS(t.space, t.local, n.call(this, e));
  };
}
function P0(t, n) {
  var e, r;
  function i() {
    var o = n.apply(this, arguments);
    return o !== r && (e = (r = o) && E0(t, o)), e;
  }
  return i._value = n, i;
}
function O0(t, n) {
  var e, r;
  function i() {
    var o = n.apply(this, arguments);
    return o !== r && (e = (r = o) && S0(t, o)), e;
  }
  return i._value = n, i;
}
function z0(t, n) {
  var e = "attr." + t;
  if (arguments.length < 2) return (e = this.tween(e)) && e._value;
  if (n == null) return this.tween(e, null);
  if (typeof n != "function") throw new Error();
  var r = Ke(t);
  return this.tween(e, (r.local ? P0 : O0)(r, n));
}
function C0(t, n) {
  return function() {
    Ti(this, t).delay = +n.apply(this, arguments);
  };
}
function I0(t, n) {
  return n = +n, function() {
    Ti(this, t).delay = n;
  };
}
function R0(t) {
  var n = this._id;
  return arguments.length ? this.each((typeof t == "function" ? C0 : I0)(n, t)) : it(this.node(), n).delay;
}
function j0(t, n) {
  return function() {
    ct(this, t).duration = +n.apply(this, arguments);
  };
}
function D0(t, n) {
  return n = +n, function() {
    ct(this, t).duration = n;
  };
}
function F0(t) {
  var n = this._id;
  return arguments.length ? this.each((typeof t == "function" ? j0 : D0)(n, t)) : it(this.node(), n).duration;
}
function L0(t, n) {
  if (typeof n != "function") throw new Error();
  return function() {
    ct(this, t).ease = n;
  };
}
function q0(t) {
  var n = this._id;
  return arguments.length ? this.each(L0(n, t)) : it(this.node(), n).ease;
}
function X0(t, n) {
  return function() {
    var e = n.apply(this, arguments);
    if (typeof e != "function") throw new Error();
    ct(this, t).ease = e;
  };
}
function B0(t) {
  if (typeof t != "function") throw new Error();
  return this.each(X0(this._id, t));
}
function H0(t) {
  typeof t != "function" && (t = ys(t));
  for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = n[i], a = o.length, s = r[i] = [], l, u = 0; u < a; ++u)
      (l = o[u]) && t.call(l, l.__data__, u, o) && s.push(l);
  return new vt(r, this._parents, this._name, this._id);
}
function U0(t) {
  if (t._id !== this._id) throw new Error();
  for (var n = this._groups, e = t._groups, r = n.length, i = e.length, o = Math.min(r, i), a = new Array(r), s = 0; s < o; ++s)
    for (var l = n[s], u = e[s], c = l.length, h = a[s] = new Array(c), f, p = 0; p < c; ++p)
      (f = l[p] || u[p]) && (h[p] = f);
  for (; s < r; ++s)
    a[s] = n[s];
  return new vt(a, this._parents, this._name, this._id);
}
function Y0(t) {
  return (t + "").trim().split(/^|\s+/).every(function(n) {
    var e = n.indexOf(".");
    return e >= 0 && (n = n.slice(0, e)), !n || n === "start";
  });
}
function V0(t, n, e) {
  var r, i, o = Y0(n) ? Ti : ct;
  return function() {
    var a = o(this, t), s = a.on;
    s !== r && (i = (r = s).copy()).on(n, e), a.on = i;
  };
}
function G0(t, n) {
  var e = this._id;
  return arguments.length < 2 ? it(this.node(), e).on.on(t) : this.each(V0(e, t, n));
}
function K0(t) {
  return function() {
    var n = this.parentNode;
    for (var e in this.__transition) if (+e !== t) return;
    n && n.removeChild(this);
  };
}
function W0() {
  return this.on("end.remove", K0(this._id));
}
function Z0(t) {
  var n = this._name, e = this._id;
  typeof t != "function" && (t = xi(t));
  for (var r = this._groups, i = r.length, o = new Array(i), a = 0; a < i; ++a)
    for (var s = r[a], l = s.length, u = o[a] = new Array(l), c, h, f = 0; f < l; ++f)
      (c = s[f]) && (h = t.call(c, c.__data__, f, s)) && ("__data__" in c && (h.__data__ = c.__data__), u[f] = h, Ze(u[f], n, e, f, u, it(c, e)));
  return new vt(o, this._parents, n, e);
}
function J0(t) {
  var n = this._name, e = this._id;
  typeof t != "function" && (t = gs(t));
  for (var r = this._groups, i = r.length, o = [], a = [], s = 0; s < i; ++s)
    for (var l = r[s], u = l.length, c, h = 0; h < u; ++h)
      if (c = l[h]) {
        for (var f = t.call(c, c.__data__, h, l), p, g = it(c, e), _ = 0, v = f.length; _ < v; ++_)
          (p = f[_]) && Ze(p, n, e, _, f, g);
        o.push(f), a.push(c);
      }
  return new vt(o, a, n, e);
}
var Q0 = Gn.prototype.constructor;
function ty() {
  return new Q0(this._groups, this._parents);
}
function ny(t, n) {
  var e, r, i;
  return function() {
    var o = rn(this, t), a = (this.style.removeProperty(t), rn(this, t));
    return o === a ? null : o === e && a === r ? i : i = n(e = o, r = a);
  };
}
function Ds(t) {
  return function() {
    this.style.removeProperty(t);
  };
}
function ey(t, n, e) {
  var r, i = e + "", o;
  return function() {
    var a = rn(this, t);
    return a === i ? null : a === r ? o : o = n(r = a, e);
  };
}
function ry(t, n, e) {
  var r, i, o;
  return function() {
    var a = rn(this, t), s = e(this), l = s + "";
    return s == null && (l = s = (this.style.removeProperty(t), rn(this, t))), a === l ? null : a === r && l === i ? o : (i = l, o = n(r = a, s));
  };
}
function iy(t, n) {
  var e, r, i, o = "style." + n, a = "end." + o, s;
  return function() {
    var l = ct(this, t), u = l.on, c = l.value[o] == null ? s || (s = Ds(n)) : void 0;
    (u !== e || i !== c) && (r = (e = u).copy()).on(a, i = c), l.on = r;
  };
}
function oy(t, n, e) {
  var r = (t += "") == "transform" ? u0 : js;
  return n == null ? this.styleTween(t, ny(t, r)).on("end.style." + t, Ds(t)) : typeof n == "function" ? this.styleTween(t, ry(t, r, Si(this, "style." + t, n))).each(iy(this._id, t)) : this.styleTween(t, ey(t, r, n), e).on("end.style." + t, null);
}
function ay(t, n, e) {
  return function(r) {
    this.style.setProperty(t, n.call(this, r), e);
  };
}
function sy(t, n, e) {
  var r, i;
  function o() {
    var a = n.apply(this, arguments);
    return a !== i && (r = (i = a) && ay(t, a, e)), r;
  }
  return o._value = n, o;
}
function uy(t, n, e) {
  var r = "style." + (t += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (n == null) return this.tween(r, null);
  if (typeof n != "function") throw new Error();
  return this.tween(r, sy(t, n, e ?? ""));
}
function ly(t) {
  return function() {
    this.textContent = t;
  };
}
function cy(t) {
  return function() {
    var n = t(this);
    this.textContent = n ?? "";
  };
}
function fy(t) {
  return this.tween("text", typeof t == "function" ? cy(Si(this, "text", t)) : ly(t == null ? "" : t + ""));
}
function hy(t) {
  return function(n) {
    this.textContent = t.call(this, n);
  };
}
function py(t) {
  var n, e;
  function r() {
    var i = t.apply(this, arguments);
    return i !== e && (n = (e = i) && hy(i)), n;
  }
  return r._value = t, r;
}
function dy(t) {
  var n = "text";
  if (arguments.length < 1) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  return this.tween(n, py(t));
}
function gy() {
  for (var t = this._name, n = this._id, e = Fs(), r = this._groups, i = r.length, o = 0; o < i; ++o)
    for (var a = r[o], s = a.length, l, u = 0; u < s; ++u)
      if (l = a[u]) {
        var c = it(l, n);
        Ze(l, t, e, u, a, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new vt(r, this._parents, t, e);
}
function yy() {
  var t, n, e = this, r = e._id, i = e.size();
  return new Promise(function(o, a) {
    var s = { value: a }, l = { value: function() {
      --i === 0 && o();
    } };
    e.each(function() {
      var u = ct(this, r), c = u.on;
      c !== t && (n = (t = c).copy(), n._.cancel.push(s), n._.interrupt.push(s), n._.end.push(l)), u.on = n;
    }), i === 0 && o();
  });
}
var _y = 0;
function vt(t, n, e, r) {
  this._groups = t, this._parents = n, this._name = e, this._id = r;
}
function Fs() {
  return ++_y;
}
var pt = Gn.prototype;
vt.prototype = {
  constructor: vt,
  select: Z0,
  selectAll: J0,
  selectChild: pt.selectChild,
  selectChildren: pt.selectChildren,
  filter: H0,
  merge: U0,
  selection: ty,
  transition: gy,
  call: pt.call,
  nodes: pt.nodes,
  node: pt.node,
  size: pt.size,
  empty: pt.empty,
  each: pt.each,
  on: G0,
  attr: T0,
  attrTween: z0,
  style: oy,
  styleTween: uy,
  text: fy,
  textTween: dy,
  remove: W0,
  tween: b0,
  delay: R0,
  duration: F0,
  ease: q0,
  easeVarying: B0,
  end: yy,
  [Symbol.iterator]: pt[Symbol.iterator]
};
function vy(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}
var my = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: vy
};
function wy(t, n) {
  for (var e; !(e = t.__transition) || !(e = e[n]); )
    if (!(t = t.parentNode))
      throw new Error(`transition ${n} not found`);
  return e;
}
function by(t) {
  var n, e;
  t instanceof vt ? (n = t._id, t = t._name) : (n = Fs(), (e = my).time = ki(), t = t == null ? null : t + "");
  for (var r = this._groups, i = r.length, o = 0; o < i; ++o)
    for (var a = r[o], s = a.length, l, u = 0; u < s; ++u)
      (l = a[u]) && Ze(l, t, n, u, a, e || wy(l, n));
  return new vt(r, this._parents, t, n);
}
Gn.prototype.interrupt = v0;
Gn.prototype.transition = by;
const Ur = Math.PI, Yr = 2 * Ur, Pt = 1e-6, xy = Yr - Pt;
function Ls(t) {
  this._ += t[0];
  for (let n = 1, e = t.length; n < e; ++n)
    this._ += arguments[n] + t[n];
}
function My(t) {
  let n = Math.floor(t);
  if (!(n >= 0)) throw new Error(`invalid digits: ${t}`);
  if (n > 15) return Ls;
  const e = 10 ** n;
  return function(r) {
    this._ += r[0];
    for (let i = 1, o = r.length; i < o; ++i)
      this._ += Math.round(arguments[i] * e) / e + r[i];
  };
}
class qs {
  constructor(n) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = n == null ? Ls : My(n);
  }
  moveTo(n, e) {
    this._append`M${this._x0 = this._x1 = +n},${this._y0 = this._y1 = +e}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(n, e) {
    this._append`L${this._x1 = +n},${this._y1 = +e}`;
  }
  quadraticCurveTo(n, e, r, i) {
    this._append`Q${+n},${+e},${this._x1 = +r},${this._y1 = +i}`;
  }
  bezierCurveTo(n, e, r, i, o, a) {
    this._append`C${+n},${+e},${+r},${+i},${this._x1 = +o},${this._y1 = +a}`;
  }
  arcTo(n, e, r, i, o) {
    if (n = +n, e = +e, r = +r, i = +i, o = +o, o < 0) throw new Error(`negative radius: ${o}`);
    let a = this._x1, s = this._y1, l = r - n, u = i - e, c = a - n, h = s - e, f = c * c + h * h;
    if (this._x1 === null)
      this._append`M${this._x1 = n},${this._y1 = e}`;
    else if (f > Pt) if (!(Math.abs(h * l - u * c) > Pt) || !o)
      this._append`L${this._x1 = n},${this._y1 = e}`;
    else {
      let p = r - a, g = i - s, _ = l * l + u * u, v = p * p + g * g, m = Math.sqrt(_), y = Math.sqrt(f), x = o * Math.tan((Ur - Math.acos((_ + f - v) / (2 * m * y))) / 2), d = x / y, w = x / m;
      Math.abs(d - 1) > Pt && this._append`L${n + d * c},${e + d * h}`, this._append`A${o},${o},0,0,${+(h * p > c * g)},${this._x1 = n + w * l},${this._y1 = e + w * u}`;
    }
  }
  arc(n, e, r, i, o, a) {
    if (n = +n, e = +e, r = +r, a = !!a, r < 0) throw new Error(`negative radius: ${r}`);
    let s = r * Math.cos(i), l = r * Math.sin(i), u = n + s, c = e + l, h = 1 ^ a, f = a ? i - o : o - i;
    this._x1 === null ? this._append`M${u},${c}` : (Math.abs(this._x1 - u) > Pt || Math.abs(this._y1 - c) > Pt) && this._append`L${u},${c}`, r && (f < 0 && (f = f % Yr + Yr), f > xy ? this._append`A${r},${r},0,1,${h},${n - s},${e - l}A${r},${r},0,1,${h},${this._x1 = u},${this._y1 = c}` : f > Pt && this._append`A${r},${r},0,${+(f >= Ur)},${h},${this._x1 = n + r * Math.cos(o)},${this._y1 = e + r * Math.sin(o)}`);
  }
  rect(n, e, r, i) {
    this._append`M${this._x0 = this._x1 = +n},${this._y0 = this._y1 = +e}h${r = +r}v${+i}h${-r}Z`;
  }
  toString() {
    return this._;
  }
}
function ot() {
  return new qs();
}
ot.prototype = qs.prototype;
function Ay(t) {
  return Math.abs(t = Math.round(t)) >= 1e21 ? t.toLocaleString("en").replace(/,/g, "") : t.toString(10);
}
function Fe(t, n) {
  if ((e = (t = n ? t.toExponential(n - 1) : t.toExponential()).indexOf("e")) < 0) return null;
  var e, r = t.slice(0, e);
  return [
    r.length > 1 ? r[0] + r.slice(2) : r,
    +t.slice(e + 1)
  ];
}
function an(t) {
  return t = Fe(Math.abs(t)), t ? t[1] : NaN;
}
function $y(t, n) {
  return function(e, r) {
    for (var i = e.length, o = [], a = 0, s = t[0], l = 0; i > 0 && s > 0 && (l + s + 1 > r && (s = Math.max(1, r - l)), o.push(e.substring(i -= s, i + s)), !((l += s + 1) > r)); )
      s = t[a = (a + 1) % t.length];
    return o.reverse().join(n);
  };
}
function Ny(t) {
  return function(n) {
    return n.replace(/[0-9]/g, function(e) {
      return t[+e];
    });
  };
}
var ky = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Le(t) {
  if (!(n = ky.exec(t))) throw new Error("invalid format: " + t);
  var n;
  return new Ei({
    fill: n[1],
    align: n[2],
    sign: n[3],
    symbol: n[4],
    zero: n[5],
    width: n[6],
    comma: n[7],
    precision: n[8] && n[8].slice(1),
    trim: n[9],
    type: n[10]
  });
}
Le.prototype = Ei.prototype;
function Ei(t) {
  this.fill = t.fill === void 0 ? " " : t.fill + "", this.align = t.align === void 0 ? ">" : t.align + "", this.sign = t.sign === void 0 ? "-" : t.sign + "", this.symbol = t.symbol === void 0 ? "" : t.symbol + "", this.zero = !!t.zero, this.width = t.width === void 0 ? void 0 : +t.width, this.comma = !!t.comma, this.precision = t.precision === void 0 ? void 0 : +t.precision, this.trim = !!t.trim, this.type = t.type === void 0 ? "" : t.type + "";
}
Ei.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Ty(t) {
  t: for (var n = t.length, e = 1, r = -1, i; e < n; ++e)
    switch (t[e]) {
      case ".":
        r = i = e;
        break;
      case "0":
        r === 0 && (r = e), i = e;
        break;
      default:
        if (!+t[e]) break t;
        r > 0 && (r = 0);
        break;
    }
  return r > 0 ? t.slice(0, r) + t.slice(i + 1) : t;
}
var Xs;
function Sy(t, n) {
  var e = Fe(t, n);
  if (!e) return t + "";
  var r = e[0], i = e[1], o = i - (Xs = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, a = r.length;
  return o === a ? r : o > a ? r + new Array(o - a + 1).join("0") : o > 0 ? r.slice(0, o) + "." + r.slice(o) : "0." + new Array(1 - o).join("0") + Fe(t, Math.max(0, n + o - 1))[0];
}
function jo(t, n) {
  var e = Fe(t, n);
  if (!e) return t + "";
  var r = e[0], i = e[1];
  return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0");
}
const Do = {
  "%": (t, n) => (t * 100).toFixed(n),
  b: (t) => Math.round(t).toString(2),
  c: (t) => t + "",
  d: Ay,
  e: (t, n) => t.toExponential(n),
  f: (t, n) => t.toFixed(n),
  g: (t, n) => t.toPrecision(n),
  o: (t) => Math.round(t).toString(8),
  p: (t, n) => jo(t * 100, n),
  r: jo,
  s: Sy,
  X: (t) => Math.round(t).toString(16).toUpperCase(),
  x: (t) => Math.round(t).toString(16)
};
function Fo(t) {
  return t;
}
var Lo = Array.prototype.map, qo = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function Ey(t) {
  var n = t.grouping === void 0 || t.thousands === void 0 ? Fo : $y(Lo.call(t.grouping, Number), t.thousands + ""), e = t.currency === void 0 ? "" : t.currency[0] + "", r = t.currency === void 0 ? "" : t.currency[1] + "", i = t.decimal === void 0 ? "." : t.decimal + "", o = t.numerals === void 0 ? Fo : Ny(Lo.call(t.numerals, String)), a = t.percent === void 0 ? "%" : t.percent + "", s = t.minus === void 0 ? "−" : t.minus + "", l = t.nan === void 0 ? "NaN" : t.nan + "";
  function u(h) {
    h = Le(h);
    var f = h.fill, p = h.align, g = h.sign, _ = h.symbol, v = h.zero, m = h.width, y = h.comma, x = h.precision, d = h.trim, w = h.type;
    w === "n" ? (y = !0, w = "g") : Do[w] || (x === void 0 && (x = 12), d = !0, w = "g"), (v || f === "0" && p === "=") && (v = !0, f = "0", p = "=");
    var M = _ === "$" ? e : _ === "#" && /[boxX]/.test(w) ? "0" + w.toLowerCase() : "", A = _ === "$" ? r : /[%p]/.test(w) ? a : "", N = Do[w], E = /[defgprs%]/.test(w);
    x = x === void 0 ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, x)) : Math.max(0, Math.min(20, x));
    function z(b) {
      var D = M, T = A, j, ft, L;
      if (w === "c")
        T = N(b) + T, b = "";
      else {
        b = +b;
        var q = b < 0 || 1 / b < 0;
        if (b = isNaN(b) ? l : N(Math.abs(b), x), d && (b = Ty(b)), q && +b == 0 && g !== "+" && (q = !1), D = (q ? g === "(" ? g : s : g === "-" || g === "(" ? "" : g) + D, T = (w === "s" ? qo[8 + Xs / 3] : "") + T + (q && g === "(" ? ")" : ""), E) {
          for (j = -1, ft = b.length; ++j < ft; )
            if (L = b.charCodeAt(j), 48 > L || L > 57) {
              T = (L === 46 ? i + b.slice(j + 1) : b.slice(j)) + T, b = b.slice(0, j);
              break;
            }
        }
      }
      y && !v && (b = n(b, 1 / 0));
      var V = D.length + b.length + T.length, C = V < m ? new Array(m - V + 1).join(f) : "";
      switch (y && v && (b = n(C + b, C.length ? m - T.length : 1 / 0), C = ""), p) {
        case "<":
          b = D + b + T + C;
          break;
        case "=":
          b = D + C + b + T;
          break;
        case "^":
          b = C.slice(0, V = C.length >> 1) + D + b + T + C.slice(V);
          break;
        default:
          b = C + D + b + T;
          break;
      }
      return o(b);
    }
    return z.toString = function() {
      return h + "";
    }, z;
  }
  function c(h, f) {
    var p = u((h = Le(h), h.type = "f", h)), g = Math.max(-8, Math.min(8, Math.floor(an(f) / 3))) * 3, _ = Math.pow(10, -g), v = qo[8 + g / 3];
    return function(m) {
      return p(_ * m) + v;
    };
  }
  return {
    format: u,
    formatPrefix: c
  };
}
var ce, Je, Bs;
Py({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function Py(t) {
  return ce = Ey(t), Je = ce.format, Bs = ce.formatPrefix, ce;
}
function Oy(t) {
  return Math.max(0, -an(Math.abs(t)));
}
function zy(t, n) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(an(n) / 3))) * 3 - an(Math.abs(t)));
}
function Cy(t, n) {
  return t = Math.abs(t), n = Math.abs(n) - t, Math.max(0, an(n) - an(t)) + 1;
}
function Iy(t, n) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(t);
      break;
    default:
      this.range(n).domain(t);
      break;
  }
  return this;
}
function Ry(t) {
  return function() {
    return t;
  };
}
function jy(t) {
  return +t;
}
var Xo = [0, 1];
function Kt(t) {
  return t;
}
function Vr(t, n) {
  return (n -= t = +t) ? function(e) {
    return (e - t) / n;
  } : Ry(isNaN(n) ? NaN : 0.5);
}
function Dy(t, n) {
  var e;
  return t > n && (e = t, t = n, n = e), function(r) {
    return Math.max(t, Math.min(n, r));
  };
}
function Fy(t, n, e) {
  var r = t[0], i = t[1], o = n[0], a = n[1];
  return i < r ? (r = Vr(i, r), o = e(a, o)) : (r = Vr(r, i), o = e(o, a)), function(s) {
    return o(r(s));
  };
}
function Ly(t, n, e) {
  var r = Math.min(t.length, n.length) - 1, i = new Array(r), o = new Array(r), a = -1;
  for (t[r] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++a < r; )
    i[a] = Vr(t[a], t[a + 1]), o[a] = e(n[a], n[a + 1]);
  return function(s) {
    var l = Lp(t, s, 1, r) - 1;
    return o[l](i[l](s));
  };
}
function qy(t, n) {
  return n.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown());
}
function Xy() {
  var t = Xo, n = Xo, e = Ni, r, i, o, a = Kt, s, l, u;
  function c() {
    var f = Math.min(t.length, n.length);
    return a !== Kt && (a = Dy(t[0], t[f - 1])), s = f > 2 ? Ly : Fy, l = u = null, h;
  }
  function h(f) {
    return f == null || isNaN(f = +f) ? o : (l || (l = s(t.map(r), n, e)))(r(a(f)));
  }
  return h.invert = function(f) {
    return a(i((u || (u = s(n, t.map(r), Q)))(f)));
  }, h.domain = function(f) {
    return arguments.length ? (t = Array.from(f, jy), c()) : t.slice();
  }, h.range = function(f) {
    return arguments.length ? (n = Array.from(f), c()) : n.slice();
  }, h.rangeRound = function(f) {
    return n = Array.from(f), e = o0, c();
  }, h.clamp = function(f) {
    return arguments.length ? (a = f ? !0 : Kt, c()) : a !== Kt;
  }, h.interpolate = function(f) {
    return arguments.length ? (e = f, c()) : e;
  }, h.unknown = function(f) {
    return arguments.length ? (o = f, h) : o;
  }, function(f, p) {
    return r = f, i = p, c();
  };
}
function By() {
  return Xy()(Kt, Kt);
}
function Hy(t, n, e, r) {
  var i = Up(t, n, e), o;
  switch (r = Le(r ?? ",f"), r.type) {
    case "s": {
      var a = Math.max(Math.abs(t), Math.abs(n));
      return r.precision == null && !isNaN(o = zy(i, a)) && (r.precision = o), Bs(r, a);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      r.precision == null && !isNaN(o = Cy(i, Math.max(Math.abs(t), Math.abs(n)))) && (r.precision = o - (r.type === "e"));
      break;
    }
    case "f":
    case "%": {
      r.precision == null && !isNaN(o = Oy(i)) && (r.precision = o - (r.type === "%") * 2);
      break;
    }
  }
  return Je(r);
}
function Uy(t) {
  var n = t.domain;
  return t.ticks = function(e) {
    var r = n();
    return Hp(r[0], r[r.length - 1], e ?? 10);
  }, t.tickFormat = function(e, r) {
    var i = n();
    return Hy(i[0], i[i.length - 1], e ?? 10, r);
  }, t.nice = function(e) {
    e == null && (e = 10);
    var r = n(), i = 0, o = r.length - 1, a = r[i], s = r[o], l, u, c = 10;
    for (s < a && (u = a, a = s, s = u, u = i, i = o, o = u); c-- > 0; ) {
      if (u = jr(a, s, e), u === l)
        return r[i] = a, r[o] = s, n(r);
      if (u > 0)
        a = Math.floor(a / u) * u, s = Math.ceil(s / u) * u;
      else if (u < 0)
        a = Math.ceil(a * u) / u, s = Math.floor(s * u) / u;
      else
        break;
      l = u;
    }
    return t;
  }, t;
}
function sn() {
  var t = By();
  return t.copy = function() {
    return qy(t, sn());
  }, Iy.apply(t, arguments), Uy(t);
}
function Nn(t, n, e) {
  this.k = t, this.x = n, this.y = e;
}
Nn.prototype = {
  constructor: Nn,
  scale: function(t) {
    return t === 1 ? this : new Nn(this.k * t, this.x, this.y);
  },
  translate: function(t, n) {
    return t === 0 & n === 0 ? this : new Nn(this.k, this.x + this.k * t, this.y + this.k * n);
  },
  apply: function(t) {
    return [t[0] * this.k + this.x, t[1] * this.k + this.y];
  },
  applyX: function(t) {
    return t * this.k + this.x;
  },
  applyY: function(t) {
    return t * this.k + this.y;
  },
  invert: function(t) {
    return [(t[0] - this.x) / this.k, (t[1] - this.y) / this.k];
  },
  invertX: function(t) {
    return (t - this.x) / this.k;
  },
  invertY: function(t) {
    return (t - this.y) / this.k;
  },
  rescaleX: function(t) {
    return t.copy().domain(t.range().map(this.invertX, this).map(t.invert, t));
  },
  rescaleY: function(t) {
    return t.copy().domain(t.range().map(this.invertY, this).map(t.invert, t));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
Nn.prototype;
var Hs = typeof global == "object" && global && global.Object === Object && global, Yy = typeof self == "object" && self && self.Object === Object && self, wt = Hs || Yy || Function("return this")(), ut = wt.Symbol, Us = Object.prototype, Vy = Us.hasOwnProperty, Gy = Us.toString, mn = ut ? ut.toStringTag : void 0;
function Ky(t) {
  var n = Vy.call(t, mn), e = t[mn];
  try {
    t[mn] = void 0;
    var r = !0;
  } catch {
  }
  var i = Gy.call(t);
  return r && (n ? t[mn] = e : delete t[mn]), i;
}
var Wy = Object.prototype, Zy = Wy.toString;
function Jy(t) {
  return Zy.call(t);
}
var Qy = "[object Null]", t_ = "[object Undefined]", Bo = ut ? ut.toStringTag : void 0;
function pn(t) {
  return t == null ? t === void 0 ? t_ : Qy : Bo && Bo in Object(t) ? Ky(t) : Jy(t);
}
function un(t) {
  return t != null && typeof t == "object";
}
var n_ = "[object Symbol]";
function Qe(t) {
  return typeof t == "symbol" || un(t) && pn(t) == n_;
}
function Ys(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length, i = Array(r); ++e < r; )
    i[e] = n(t[e], e, t);
  return i;
}
var et = Array.isArray, Ho = ut ? ut.prototype : void 0, Uo = Ho ? Ho.toString : void 0;
function Vs(t) {
  if (typeof t == "string")
    return t;
  if (et(t))
    return Ys(t, Vs) + "";
  if (Qe(t))
    return Uo ? Uo.call(t) : "";
  var n = t + "";
  return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
}
var e_ = /\s/;
function r_(t) {
  for (var n = t.length; n-- && e_.test(t.charAt(n)); )
    ;
  return n;
}
var i_ = /^\s+/;
function o_(t) {
  return t && t.slice(0, r_(t) + 1).replace(i_, "");
}
function ln(t) {
  var n = typeof t;
  return t != null && (n == "object" || n == "function");
}
var Yo = NaN, a_ = /^[-+]0x[0-9a-f]+$/i, s_ = /^0b[01]+$/i, u_ = /^0o[0-7]+$/i, l_ = parseInt;
function c_(t) {
  if (typeof t == "number")
    return t;
  if (Qe(t))
    return Yo;
  if (ln(t)) {
    var n = typeof t.valueOf == "function" ? t.valueOf() : t;
    t = ln(n) ? n + "" : n;
  }
  if (typeof t != "string")
    return t === 0 ? t : +t;
  t = o_(t);
  var e = s_.test(t);
  return e || u_.test(t) ? l_(t.slice(2), e ? 2 : 8) : a_.test(t) ? Yo : +t;
}
var f_ = 1 / 0, h_ = 17976931348623157e292;
function _r(t) {
  if (!t)
    return t === 0 ? t : 0;
  if (t = c_(t), t === f_ || t === -1 / 0) {
    var n = t < 0 ? -1 : 1;
    return n * h_;
  }
  return t === t ? t : 0;
}
function p_(t) {
  return t;
}
var d_ = "[object AsyncFunction]", g_ = "[object Function]", y_ = "[object GeneratorFunction]", __ = "[object Proxy]";
function Gs(t) {
  if (!ln(t))
    return !1;
  var n = pn(t);
  return n == g_ || n == y_ || n == d_ || n == __;
}
var vr = wt["__core-js_shared__"], Vo = (function() {
  var t = /[^.]+$/.exec(vr && vr.keys && vr.keys.IE_PROTO || "");
  return t ? "Symbol(src)_1." + t : "";
})();
function v_(t) {
  return !!Vo && Vo in t;
}
var m_ = Function.prototype, w_ = m_.toString;
function Ht(t) {
  if (t != null) {
    try {
      return w_.call(t);
    } catch {
    }
    try {
      return t + "";
    } catch {
    }
  }
  return "";
}
var b_ = /[\\^$.*+?()[\]{}|]/g, x_ = /^\[object .+?Constructor\]$/, M_ = Function.prototype, A_ = Object.prototype, $_ = M_.toString, N_ = A_.hasOwnProperty, k_ = RegExp(
  "^" + $_.call(N_).replace(b_, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function T_(t) {
  if (!ln(t) || v_(t))
    return !1;
  var n = Gs(t) ? k_ : x_;
  return n.test(Ht(t));
}
function S_(t, n) {
  return t == null ? void 0 : t[n];
}
function dn(t, n) {
  var e = S_(t, n);
  return T_(e) ? e : void 0;
}
var Gr = dn(wt, "WeakMap"), E_ = 9007199254740991, P_ = /^(?:0|[1-9]\d*)$/;
function Pi(t, n) {
  var e = typeof t;
  return n = n ?? E_, !!n && (e == "number" || e != "symbol" && P_.test(t)) && t > -1 && t % 1 == 0 && t < n;
}
function Oi(t, n) {
  return t === n || t !== t && n !== n;
}
var O_ = 9007199254740991;
function zi(t) {
  return typeof t == "number" && t > -1 && t % 1 == 0 && t <= O_;
}
function tr(t) {
  return t != null && zi(t.length) && !Gs(t);
}
function z_(t, n, e) {
  if (!ln(e))
    return !1;
  var r = typeof n;
  return (r == "number" ? tr(e) && Pi(n, e.length) : r == "string" && n in e) ? Oi(e[n], t) : !1;
}
var C_ = Object.prototype;
function I_(t) {
  var n = t && t.constructor, e = typeof n == "function" && n.prototype || C_;
  return t === e;
}
function R_(t, n) {
  for (var e = -1, r = Array(t); ++e < t; )
    r[e] = n(e);
  return r;
}
var j_ = "[object Arguments]";
function Go(t) {
  return un(t) && pn(t) == j_;
}
var Ks = Object.prototype, D_ = Ks.hasOwnProperty, F_ = Ks.propertyIsEnumerable, Ci = Go(/* @__PURE__ */ (function() {
  return arguments;
})()) ? Go : function(t) {
  return un(t) && D_.call(t, "callee") && !F_.call(t, "callee");
};
function L_() {
  return !1;
}
var Ws = typeof exports == "object" && exports && !exports.nodeType && exports, Ko = Ws && typeof module == "object" && module && !module.nodeType && module, q_ = Ko && Ko.exports === Ws, Wo = q_ ? wt.Buffer : void 0, X_ = Wo ? Wo.isBuffer : void 0, Kr = X_ || L_, B_ = "[object Arguments]", H_ = "[object Array]", U_ = "[object Boolean]", Y_ = "[object Date]", V_ = "[object Error]", G_ = "[object Function]", K_ = "[object Map]", W_ = "[object Number]", Z_ = "[object Object]", J_ = "[object RegExp]", Q_ = "[object Set]", tv = "[object String]", nv = "[object WeakMap]", ev = "[object ArrayBuffer]", rv = "[object DataView]", iv = "[object Float32Array]", ov = "[object Float64Array]", av = "[object Int8Array]", sv = "[object Int16Array]", uv = "[object Int32Array]", lv = "[object Uint8Array]", cv = "[object Uint8ClampedArray]", fv = "[object Uint16Array]", hv = "[object Uint32Array]", I = {};
I[iv] = I[ov] = I[av] = I[sv] = I[uv] = I[lv] = I[cv] = I[fv] = I[hv] = !0;
I[B_] = I[H_] = I[ev] = I[U_] = I[rv] = I[Y_] = I[V_] = I[G_] = I[K_] = I[W_] = I[Z_] = I[J_] = I[Q_] = I[tv] = I[nv] = !1;
function pv(t) {
  return un(t) && zi(t.length) && !!I[pn(t)];
}
function dv(t) {
  return function(n) {
    return t(n);
  };
}
var Zs = typeof exports == "object" && exports && !exports.nodeType && exports, kn = Zs && typeof module == "object" && module && !module.nodeType && module, gv = kn && kn.exports === Zs, mr = gv && Hs.process, Zo = (function() {
  try {
    var t = kn && kn.require && kn.require("util").types;
    return t || mr && mr.binding && mr.binding("util");
  } catch {
  }
})(), Jo = Zo && Zo.isTypedArray, Js = Jo ? dv(Jo) : pv, yv = Object.prototype, _v = yv.hasOwnProperty;
function vv(t, n) {
  var e = et(t), r = !e && Ci(t), i = !e && !r && Kr(t), o = !e && !r && !i && Js(t), a = e || r || i || o, s = a ? R_(t.length, String) : [], l = s.length;
  for (var u in t)
    _v.call(t, u) && !(a && // Safari 9 has enumerable `arguments.length` in strict mode.
    (u == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    i && (u == "offset" || u == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    o && (u == "buffer" || u == "byteLength" || u == "byteOffset") || // Skip index properties.
    Pi(u, l))) && s.push(u);
  return s;
}
function mv(t, n) {
  return function(e) {
    return t(n(e));
  };
}
var wv = mv(Object.keys, Object), bv = Object.prototype, xv = bv.hasOwnProperty;
function Mv(t) {
  if (!I_(t))
    return wv(t);
  var n = [];
  for (var e in Object(t))
    xv.call(t, e) && e != "constructor" && n.push(e);
  return n;
}
function Ii(t) {
  return tr(t) ? vv(t) : Mv(t);
}
var Av = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, $v = /^\w*$/;
function Ri(t, n) {
  if (et(t))
    return !1;
  var e = typeof t;
  return e == "number" || e == "symbol" || e == "boolean" || t == null || Qe(t) ? !0 : $v.test(t) || !Av.test(t) || n != null && t in Object(n);
}
var Ln = dn(Object, "create");
function Nv() {
  this.__data__ = Ln ? Ln(null) : {}, this.size = 0;
}
function kv(t) {
  var n = this.has(t) && delete this.__data__[t];
  return this.size -= n ? 1 : 0, n;
}
var Tv = "__lodash_hash_undefined__", Sv = Object.prototype, Ev = Sv.hasOwnProperty;
function Pv(t) {
  var n = this.__data__;
  if (Ln) {
    var e = n[t];
    return e === Tv ? void 0 : e;
  }
  return Ev.call(n, t) ? n[t] : void 0;
}
var Ov = Object.prototype, zv = Ov.hasOwnProperty;
function Cv(t) {
  var n = this.__data__;
  return Ln ? n[t] !== void 0 : zv.call(n, t);
}
var Iv = "__lodash_hash_undefined__";
function Rv(t, n) {
  var e = this.__data__;
  return this.size += this.has(t) ? 0 : 1, e[t] = Ln && n === void 0 ? Iv : n, this;
}
function Xt(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.clear(); ++n < e; ) {
    var r = t[n];
    this.set(r[0], r[1]);
  }
}
Xt.prototype.clear = Nv;
Xt.prototype.delete = kv;
Xt.prototype.get = Pv;
Xt.prototype.has = Cv;
Xt.prototype.set = Rv;
function jv() {
  this.__data__ = [], this.size = 0;
}
function nr(t, n) {
  for (var e = t.length; e--; )
    if (Oi(t[e][0], n))
      return e;
  return -1;
}
var Dv = Array.prototype, Fv = Dv.splice;
function Lv(t) {
  var n = this.__data__, e = nr(n, t);
  if (e < 0)
    return !1;
  var r = n.length - 1;
  return e == r ? n.pop() : Fv.call(n, e, 1), --this.size, !0;
}
function qv(t) {
  var n = this.__data__, e = nr(n, t);
  return e < 0 ? void 0 : n[e][1];
}
function Xv(t) {
  return nr(this.__data__, t) > -1;
}
function Bv(t, n) {
  var e = this.__data__, r = nr(e, t);
  return r < 0 ? (++this.size, e.push([t, n])) : e[r][1] = n, this;
}
function bt(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.clear(); ++n < e; ) {
    var r = t[n];
    this.set(r[0], r[1]);
  }
}
bt.prototype.clear = jv;
bt.prototype.delete = Lv;
bt.prototype.get = qv;
bt.prototype.has = Xv;
bt.prototype.set = Bv;
var qn = dn(wt, "Map");
function Hv() {
  this.size = 0, this.__data__ = {
    hash: new Xt(),
    map: new (qn || bt)(),
    string: new Xt()
  };
}
function Uv(t) {
  var n = typeof t;
  return n == "string" || n == "number" || n == "symbol" || n == "boolean" ? t !== "__proto__" : t === null;
}
function er(t, n) {
  var e = t.__data__;
  return Uv(n) ? e[typeof n == "string" ? "string" : "hash"] : e.map;
}
function Yv(t) {
  var n = er(this, t).delete(t);
  return this.size -= n ? 1 : 0, n;
}
function Vv(t) {
  return er(this, t).get(t);
}
function Gv(t) {
  return er(this, t).has(t);
}
function Kv(t, n) {
  var e = er(this, t), r = e.size;
  return e.set(t, n), this.size += e.size == r ? 0 : 1, this;
}
function xt(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.clear(); ++n < e; ) {
    var r = t[n];
    this.set(r[0], r[1]);
  }
}
xt.prototype.clear = Hv;
xt.prototype.delete = Yv;
xt.prototype.get = Vv;
xt.prototype.has = Gv;
xt.prototype.set = Kv;
var Wv = "Expected a function";
function ji(t, n) {
  if (typeof t != "function" || n != null && typeof n != "function")
    throw new TypeError(Wv);
  var e = function() {
    var r = arguments, i = n ? n.apply(this, r) : r[0], o = e.cache;
    if (o.has(i))
      return o.get(i);
    var a = t.apply(this, r);
    return e.cache = o.set(i, a) || o, a;
  };
  return e.cache = new (ji.Cache || xt)(), e;
}
ji.Cache = xt;
var Zv = 500;
function Jv(t) {
  var n = ji(t, function(r) {
    return e.size === Zv && e.clear(), r;
  }), e = n.cache;
  return n;
}
var Qv = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t1 = /\\(\\)?/g, n1 = Jv(function(t) {
  var n = [];
  return t.charCodeAt(0) === 46 && n.push(""), t.replace(Qv, function(e, r, i, o) {
    n.push(i ? o.replace(t1, "$1") : r || e);
  }), n;
});
function e1(t) {
  return t == null ? "" : Vs(t);
}
function Qs(t, n) {
  return et(t) ? t : Ri(t, n) ? [t] : n1(e1(t));
}
function rr(t) {
  if (typeof t == "string" || Qe(t))
    return t;
  var n = t + "";
  return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
}
function tu(t, n) {
  n = Qs(n, t);
  for (var e = 0, r = n.length; t != null && e < r; )
    t = t[rr(n[e++])];
  return e && e == r ? t : void 0;
}
function r1(t, n, e) {
  var r = t == null ? void 0 : tu(t, n);
  return r === void 0 ? e : r;
}
function nu(t, n) {
  for (var e = -1, r = n.length, i = t.length; ++e < r; )
    t[i + e] = n[e];
  return t;
}
var Qo = ut ? ut.isConcatSpreadable : void 0;
function i1(t) {
  return et(t) || Ci(t) || !!(Qo && t && t[Qo]);
}
function o1(t, n, e, r, i) {
  var o = -1, a = t.length;
  for (e || (e = i1), i || (i = []); ++o < a; ) {
    var s = t[o];
    e(s) ? nu(i, s) : i[i.length] = s;
  }
  return i;
}
function a1(t) {
  var n = t == null ? 0 : t.length;
  return n ? o1(t) : [];
}
function s1() {
  this.__data__ = new bt(), this.size = 0;
}
function u1(t) {
  var n = this.__data__, e = n.delete(t);
  return this.size = n.size, e;
}
function l1(t) {
  return this.__data__.get(t);
}
function c1(t) {
  return this.__data__.has(t);
}
var f1 = 200;
function h1(t, n) {
  var e = this.__data__;
  if (e instanceof bt) {
    var r = e.__data__;
    if (!qn || r.length < f1 - 1)
      return r.push([t, n]), this.size = ++e.size, this;
    e = this.__data__ = new xt(r);
  }
  return e.set(t, n), this.size = e.size, this;
}
function gt(t) {
  var n = this.__data__ = new bt(t);
  this.size = n.size;
}
gt.prototype.clear = s1;
gt.prototype.delete = u1;
gt.prototype.get = l1;
gt.prototype.has = c1;
gt.prototype.set = h1;
function p1(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length, i = 0, o = []; ++e < r; ) {
    var a = t[e];
    n(a, e, t) && (o[i++] = a);
  }
  return o;
}
function d1() {
  return [];
}
var g1 = Object.prototype, y1 = g1.propertyIsEnumerable, ta = Object.getOwnPropertySymbols, _1 = ta ? function(t) {
  return t == null ? [] : (t = Object(t), p1(ta(t), function(n) {
    return y1.call(t, n);
  }));
} : d1;
function v1(t, n, e) {
  var r = n(t);
  return et(t) ? r : nu(r, e(t));
}
function na(t) {
  return v1(t, Ii, _1);
}
var Wr = dn(wt, "DataView"), Zr = dn(wt, "Promise"), Jr = dn(wt, "Set"), ea = "[object Map]", m1 = "[object Object]", ra = "[object Promise]", ia = "[object Set]", oa = "[object WeakMap]", aa = "[object DataView]", w1 = Ht(Wr), b1 = Ht(qn), x1 = Ht(Zr), M1 = Ht(Jr), A1 = Ht(Gr), Nt = pn;
(Wr && Nt(new Wr(new ArrayBuffer(1))) != aa || qn && Nt(new qn()) != ea || Zr && Nt(Zr.resolve()) != ra || Jr && Nt(new Jr()) != ia || Gr && Nt(new Gr()) != oa) && (Nt = function(t) {
  var n = pn(t), e = n == m1 ? t.constructor : void 0, r = e ? Ht(e) : "";
  if (r)
    switch (r) {
      case w1:
        return aa;
      case b1:
        return ea;
      case x1:
        return ra;
      case M1:
        return ia;
      case A1:
        return oa;
    }
  return n;
});
var sa = wt.Uint8Array, $1 = "__lodash_hash_undefined__";
function N1(t) {
  return this.__data__.set(t, $1), this;
}
function k1(t) {
  return this.__data__.has(t);
}
function qe(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.__data__ = new xt(); ++n < e; )
    this.add(t[n]);
}
qe.prototype.add = qe.prototype.push = N1;
qe.prototype.has = k1;
function T1(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length; ++e < r; )
    if (n(t[e], e, t))
      return !0;
  return !1;
}
function S1(t, n) {
  return t.has(n);
}
var E1 = 1, P1 = 2;
function eu(t, n, e, r, i, o) {
  var a = e & E1, s = t.length, l = n.length;
  if (s != l && !(a && l > s))
    return !1;
  var u = o.get(t), c = o.get(n);
  if (u && c)
    return u == n && c == t;
  var h = -1, f = !0, p = e & P1 ? new qe() : void 0;
  for (o.set(t, n), o.set(n, t); ++h < s; ) {
    var g = t[h], _ = n[h];
    if (r)
      var v = a ? r(_, g, h, n, t, o) : r(g, _, h, t, n, o);
    if (v !== void 0) {
      if (v)
        continue;
      f = !1;
      break;
    }
    if (p) {
      if (!T1(n, function(m, y) {
        if (!S1(p, y) && (g === m || i(g, m, e, r, o)))
          return p.push(y);
      })) {
        f = !1;
        break;
      }
    } else if (!(g === _ || i(g, _, e, r, o))) {
      f = !1;
      break;
    }
  }
  return o.delete(t), o.delete(n), f;
}
function O1(t) {
  var n = -1, e = Array(t.size);
  return t.forEach(function(r, i) {
    e[++n] = [i, r];
  }), e;
}
function z1(t) {
  var n = -1, e = Array(t.size);
  return t.forEach(function(r) {
    e[++n] = r;
  }), e;
}
var C1 = 1, I1 = 2, R1 = "[object Boolean]", j1 = "[object Date]", D1 = "[object Error]", F1 = "[object Map]", L1 = "[object Number]", q1 = "[object RegExp]", X1 = "[object Set]", B1 = "[object String]", H1 = "[object Symbol]", U1 = "[object ArrayBuffer]", Y1 = "[object DataView]", ua = ut ? ut.prototype : void 0, wr = ua ? ua.valueOf : void 0;
function V1(t, n, e, r, i, o, a) {
  switch (e) {
    case Y1:
      if (t.byteLength != n.byteLength || t.byteOffset != n.byteOffset)
        return !1;
      t = t.buffer, n = n.buffer;
    case U1:
      return !(t.byteLength != n.byteLength || !o(new sa(t), new sa(n)));
    case R1:
    case j1:
    case L1:
      return Oi(+t, +n);
    case D1:
      return t.name == n.name && t.message == n.message;
    case q1:
    case B1:
      return t == n + "";
    case F1:
      var s = O1;
    case X1:
      var l = r & C1;
      if (s || (s = z1), t.size != n.size && !l)
        return !1;
      var u = a.get(t);
      if (u)
        return u == n;
      r |= I1, a.set(t, n);
      var c = eu(s(t), s(n), r, i, o, a);
      return a.delete(t), c;
    case H1:
      if (wr)
        return wr.call(t) == wr.call(n);
  }
  return !1;
}
var G1 = 1, K1 = Object.prototype, W1 = K1.hasOwnProperty;
function Z1(t, n, e, r, i, o) {
  var a = e & G1, s = na(t), l = s.length, u = na(n), c = u.length;
  if (l != c && !a)
    return !1;
  for (var h = l; h--; ) {
    var f = s[h];
    if (!(a ? f in n : W1.call(n, f)))
      return !1;
  }
  var p = o.get(t), g = o.get(n);
  if (p && g)
    return p == n && g == t;
  var _ = !0;
  o.set(t, n), o.set(n, t);
  for (var v = a; ++h < l; ) {
    f = s[h];
    var m = t[f], y = n[f];
    if (r)
      var x = a ? r(y, m, f, n, t, o) : r(m, y, f, t, n, o);
    if (!(x === void 0 ? m === y || i(m, y, e, r, o) : x)) {
      _ = !1;
      break;
    }
    v || (v = f == "constructor");
  }
  if (_ && !v) {
    var d = t.constructor, w = n.constructor;
    d != w && "constructor" in t && "constructor" in n && !(typeof d == "function" && d instanceof d && typeof w == "function" && w instanceof w) && (_ = !1);
  }
  return o.delete(t), o.delete(n), _;
}
var J1 = 1, la = "[object Arguments]", ca = "[object Array]", fe = "[object Object]", Q1 = Object.prototype, fa = Q1.hasOwnProperty;
function tm(t, n, e, r, i, o) {
  var a = et(t), s = et(n), l = a ? ca : Nt(t), u = s ? ca : Nt(n);
  l = l == la ? fe : l, u = u == la ? fe : u;
  var c = l == fe, h = u == fe, f = l == u;
  if (f && Kr(t)) {
    if (!Kr(n))
      return !1;
    a = !0, c = !1;
  }
  if (f && !c)
    return o || (o = new gt()), a || Js(t) ? eu(t, n, e, r, i, o) : V1(t, n, l, e, r, i, o);
  if (!(e & J1)) {
    var p = c && fa.call(t, "__wrapped__"), g = h && fa.call(n, "__wrapped__");
    if (p || g) {
      var _ = p ? t.value() : t, v = g ? n.value() : n;
      return o || (o = new gt()), i(_, v, e, r, o);
    }
  }
  return f ? (o || (o = new gt()), Z1(t, n, e, r, i, o)) : !1;
}
function Di(t, n, e, r, i) {
  return t === n ? !0 : t == null || n == null || !un(t) && !un(n) ? t !== t && n !== n : tm(t, n, e, r, Di, i);
}
var nm = 1, em = 2;
function rm(t, n, e, r) {
  var i = e.length, o = i;
  if (t == null)
    return !o;
  for (t = Object(t); i--; ) {
    var a = e[i];
    if (a[2] ? a[1] !== t[a[0]] : !(a[0] in t))
      return !1;
  }
  for (; ++i < o; ) {
    a = e[i];
    var s = a[0], l = t[s], u = a[1];
    if (a[2]) {
      if (l === void 0 && !(s in t))
        return !1;
    } else {
      var c = new gt(), h;
      if (!(h === void 0 ? Di(u, l, nm | em, r, c) : h))
        return !1;
    }
  }
  return !0;
}
function ru(t) {
  return t === t && !ln(t);
}
function im(t) {
  for (var n = Ii(t), e = n.length; e--; ) {
    var r = n[e], i = t[r];
    n[e] = [r, i, ru(i)];
  }
  return n;
}
function iu(t, n) {
  return function(e) {
    return e == null ? !1 : e[t] === n && (n !== void 0 || t in Object(e));
  };
}
function om(t) {
  var n = im(t);
  return n.length == 1 && n[0][2] ? iu(n[0][0], n[0][1]) : function(e) {
    return e === t || rm(e, t, n);
  };
}
function am(t, n) {
  return t != null && n in Object(t);
}
function sm(t, n, e) {
  n = Qs(n, t);
  for (var r = -1, i = n.length, o = !1; ++r < i; ) {
    var a = rr(n[r]);
    if (!(o = t != null && e(t, a)))
      break;
    t = t[a];
  }
  return o || ++r != i ? o : (i = t == null ? 0 : t.length, !!i && zi(i) && Pi(a, i) && (et(t) || Ci(t)));
}
function um(t, n) {
  return t != null && sm(t, n, am);
}
var lm = 1, cm = 2;
function fm(t, n) {
  return Ri(t) && ru(n) ? iu(rr(t), n) : function(e) {
    var r = r1(e, t);
    return r === void 0 && r === n ? um(e, t) : Di(n, r, lm | cm);
  };
}
function hm(t) {
  return function(n) {
    return n == null ? void 0 : n[t];
  };
}
function pm(t) {
  return function(n) {
    return tu(n, t);
  };
}
function dm(t) {
  return Ri(t) ? hm(rr(t)) : pm(t);
}
function gm(t) {
  return typeof t == "function" ? t : t == null ? p_ : typeof t == "object" ? et(t) ? fm(t[0], t[1]) : om(t) : dm(t);
}
function ym(t) {
  return function(n, e, r) {
    for (var i = -1, o = Object(n), a = r(n), s = a.length; s--; ) {
      var l = a[++i];
      if (e(o[l], l, o) === !1)
        break;
    }
    return n;
  };
}
var _m = ym();
function vm(t, n) {
  return t && _m(t, n, Ii);
}
function mm(t, n) {
  return function(e, r) {
    if (e == null)
      return e;
    if (!tr(e))
      return t(e, r);
    for (var i = e.length, o = -1, a = Object(e); ++o < i && r(a[o], o, a) !== !1; )
      ;
    return e;
  };
}
var wm = mm(vm);
function bm(t, n) {
  var e = -1, r = tr(t) ? Array(t.length) : [];
  return wm(t, function(i, o, a) {
    r[++e] = n(i, o, a);
  }), r;
}
function ha(t, n) {
  var e = et(t) ? Ys : bm;
  return e(t, gm(n));
}
var xm = Math.ceil, Mm = Math.max;
function Am(t, n, e, r) {
  for (var i = -1, o = Mm(xm((n - t) / (e || 1)), 0), a = Array(o); o--; )
    a[++i] = t, t += e;
  return a;
}
function $m(t) {
  return function(n, e, r) {
    return r && typeof r != "number" && z_(n, e, r) && (e = r = void 0), n = _r(n), e === void 0 ? (e = n, n = 0) : e = _r(e), r = r === void 0 ? n < e ? 1 : -1 : _r(r), Am(n, e, r);
  };
}
var Nm = $m();
const km = (t, n, e = 12, r = 12) => {
  const i = sn().domain([0, e]).range([0, t]), o = sn().domain([0, r]).range([0, n]);
  return {
    points: function() {
      return Nm((e + 1) * (r + 1)).map(function(a) {
        return { m: a % (e + 1), n: Math.floor(a / (e + 1)), x: i(a % (e + 1)), y: o(Math.floor(a / (e + 1))) };
      });
    },
    position: function(a, s) {
      typeof a == "number" && (a = [a]), typeof s == "number" && (s = [s]);
      const l = a1(ha(s, function(u) {
        return ha(
          a,
          function(c) {
            return { x: i(c), y: o(u) };
          }
        );
      }));
      return l.length == 1 ? l[0] : l;
    }
  };
}, Tm = "_widget_1279t_47", Sm = "_label_1279t_67", Em = "_lit_1279t_72", Pm = "_button_1279t_76", Om = "_symbol_1279t_76", zm = "_radio_1279t_77", Cm = "_radiobutton_1279t_77", Im = "_selected_1279t_83", Rm = "_toggle_1279t_84", jm = "_slider_1279t_93", Dm = "_track_1279t_93", Fm = "_track_overlay_1279t_98", Lm = "_handle_1279t_106", $ = {
  widget: Tm,
  label: Sm,
  lit: Em,
  button: Pm,
  symbol: Om,
  radio: zm,
  radiobutton: Cm,
  selected: Im,
  toggle: Rm,
  slider: jm,
  track: Dm,
  track_overlay: Fm,
  handle: Lm
}, Fi = () => {
  const t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz01234567890", n = t.length;
  let e = "";
  for (let r = 0; r < 10; ++r)
    e += t[Math.floor(Math.random() * n)];
  return e;
}, Li = (t, n, e) => {
  var r, i, o, a;
  switch (e) {
    case "top":
      r = 0, i = -n / 2 - 5, o = "middle", a = "bottom";
      break;
    case "bottom":
      r = 0, i = n / 2 + 5, o = "middle", a = "hanging";
      break;
    case "left":
      r = -t / 2 - 5, i = 0, o = "end", a = "middle";
      break;
    case "right":
      r = t / 2 + 5, i = 0, o = "start", a = "middle";
      break;
    default:
      r = 0, i = n / 2 + 5, o = "middle", a = "hanging";
  }
  return { x: r, y: i, anchor: o, valign: a };
}, qm = (t = 1) => {
  const n = ot();
  return n.moveTo(t * 1, t * 0), n.lineTo(t * -0.5, t * (Math.sqrt(3) / 2)), n.lineTo(t * -0.5, t * (-Math.sqrt(3) / 2)), n.closePath(), n.toString();
}, Xm = (t = 1) => {
  const n = ot(), e = 0.7;
  return n.moveTo(e * t * (1 + 0.75), e * t * 0), n.lineTo(e * t * (-0.5 + 0.75), e * t * (Math.sqrt(3) / 2)), n.lineTo(e * t * (-0.5 + 0.75), e * t * (-Math.sqrt(3) / 2)), n.closePath(), n.moveTo(e * t * (1 - 0.75), e * t * 0), n.lineTo(e * t * (-0.5 - 0.75), e * t * (Math.sqrt(3) / 2)), n.lineTo(e * t * (-0.5 - 0.75), e * t * (-Math.sqrt(3) / 2)), n.closePath(), n.toString();
}, Bm = (t = 1) => {
  const n = ot();
  return n.moveTo(-t * 1, t * 0), n.lineTo(t * 0.5, t * (Math.sqrt(3) / 2)), n.lineTo(t * 0.5, t * (-Math.sqrt(3) / 2)), n.closePath(), n.toString();
}, Hm = (t = 1) => {
  const n = 0.3333333333333333, e = 0.9;
  var r = ot();
  return r.moveTo(t * e, t * e), r.lineTo(t * e, t * -0.9), r.lineTo(t * (e * n), t * -0.9), r.lineTo(t * (e * n), t * e), r.closePath(), r.moveTo(-t * e, t * e), r.lineTo(-t * e, t * -0.9), r.lineTo(-t * (e * n), t * -0.9), r.lineTo(-t * (e * n), t * e), r.closePath(), r.toString();
}, Um = (t = 1) => {
  const n = ot(), e = Math.PI / 2.5, r = e / 2, i = 2 * Math.PI - e / 2, o = 0.5, a = 0.6, s = 0.6, l = [t * (1 - o / 2) * Math.cos(i), t * (1 - o / 2) * Math.sin(i)], u = [t * s * Math.cos(i + Math.PI / 2), t * s * Math.sin(i + Math.PI / 2)];
  return n.moveTo(t * Math.cos(i), t * Math.sin(i)), n.arc(0, 0, t, i, r, !0), n.lineTo(t * (1 - o) * Math.cos(r), t * (1 - o) * Math.sin(r)), n.arc(0, 0, t * (1 - o), r, i, !1), n.lineTo(t * (1 - a - o / 2) * Math.cos(i), t * (1 - a - o / 2) * Math.sin(i)), n.lineTo(l[0] + u[0], l[1] + u[1]), n.lineTo(t * (1 + a - o / 2) * Math.cos(i), t * (1 + a - o / 2) * Math.sin(i)), n.closePath(), n.toString();
}, Ym = (t = 1) => {
  const n = ot(), e = Math.PI / 10, r = t / 2, i = Math.PI - e, o = e, a = -e, s = Math.PI + e;
  return n.arc(0, 0, r, s, a), n.lineTo(t, r * Math.sin(s)), n.lineTo(t, -t), n.lineTo(-t, -t), n.lineTo(-t, r * Math.sin(s)), n.closePath(), n.arc(0, 0, r, o, i), n.lineTo(-t, r * Math.sin(i)), n.lineTo(-t, t), n.lineTo(t, t), n.lineTo(t, r * Math.sin(i)), n.closePath(), n.toString();
}, Vm = (t = 1) => {
  const n = ot(), e = Math.PI / 2.5, r = e / 2 + Math.PI, i = 2 * Math.PI - e / 2 + Math.PI, o = 0.5, a = 0.6, s = -0.6;
  n.moveTo(t * Math.cos(r), t * Math.sin(r)), n.arc(0, 0, t, r, i, !1), n.lineTo(t * (1 - o) * Math.cos(i), t * (1 - o) * Math.sin(i)), n.arc(0, 0, t * (1 - o), i, r, !0), n.lineTo(t * (1 - a - o / 2) * Math.cos(r), t * (1 - a - o / 2) * Math.sin(r));
  var l = [t * (1 - o / 2) * Math.cos(r), t * (1 - o / 2) * Math.sin(r)], u = [t * s * Math.cos(r + Math.PI / 2), t * s * Math.sin(r + Math.PI / 2)];
  return n.lineTo(l[0] + u[0], l[1] + u[1]), n.lineTo(t * (1 + a - o / 2) * Math.cos(r), t * (1 + a - o / 2) * Math.sin(r)), n.closePath(), n.toString();
}, Gm = (t = 1) => {
  var n = ot(), e = 0.9;
  return n.moveTo(t * e, t * e), n.lineTo(t * -0.9, t * e), n.lineTo(t * -0.9, t * -0.9), n.lineTo(t * e, t * -0.9), n.closePath(), n.toString();
}, Km = (t = 1) => {
  const n = ot(), e = 0, r = 2 * Math.PI;
  return n.moveTo(t * Math.cos(e), t * Math.sin(e)), n.arc(0, 0, t, e, r, !0), n.closePath(), n.toString();
}, Qr = (t) => {
  switch (t) {
    case "play":
      return qm;
    case "forward":
      return Xm;
    case "back":
      return Bm;
    case "pause":
      return Hm;
    case "reload":
      return Um;
    case "capture":
      return Ym;
    case "rewind":
      return Vm;
    case "stop":
      return Gm;
    case "push":
      return Km;
  }
}, qi = () => {
  const t = "button";
  var n = Fi(), e = 50, r = 0.3, i = "round", o = { x: 0, y: 0 }, a = null, s = "bottom", l = null, u = function(f) {
  }, c = ["play"], h = 0;
  return {
    type: t,
    id: function(f) {
      return typeof f > "u" ? n : (n = f, this);
    },
    size: function(f) {
      return typeof f > "u" ? e : (e = f, this);
    },
    symbolsize: function(f) {
      return typeof f > "u" ? r : (r = f, this);
    },
    shape: function(f) {
      return typeof f > "u" ? i : (i = f, this);
    },
    position: function(f) {
      return typeof f > "u" ? o : (o = f, this);
    },
    x: function(f) {
      return typeof f > "u" ? o.x : (o.x = f, this);
    },
    y: function(f) {
      return typeof f > "u" ? o.y : (o.y = f, this);
    },
    label: function(f) {
      return typeof f > "u" ? a : (a = f, this);
    },
    labelposition: function(f) {
      return typeof f > "u" ? s : (s = f, this);
    },
    fontsize: function(f) {
      return typeof f > "u" ? l : (l = f, this);
    },
    update: function(f) {
      if (typeof f == "function")
        return u = f, this;
      u(f);
    },
    actions: function(f) {
      return typeof f > "u" ? c : (c = f, this);
    },
    value: function(f) {
      return typeof f > "u" ? h : (h = f, this);
    },
    click: function() {
      h = (h + 1) % c.length, u(), F(this.parentNode).select("." + $.symbol).attr("d", Qr(c[h])(r * e));
    },
    press: function(f) {
      h = (h + 1) % c.length, u(), f.select("#button_" + n).select("." + $.symbol).attr("d", Qr(c[h])(r * e));
    }
  };
}, Wm = () => {
  const t = "slider", n = Je(".3f");
  var e = Fi(), r = 100, i = 8, o = 10, a = !1, s = { x: 0, y: 0 }, l = "top-left", u = 4, c = null, h = function(y) {
  }, f = function(y) {
  }, p = [0, 1], g = 0, _ = null, v = sn().domain(p).range([0, r]).clamp(!0);
  const m = function(y, x, d = p) {
    const w = y.select("#slider_" + e);
    v.domain(d), g = x, w.selectAll("." + $.handle).transition().attr("cx", v(x)), a && w.select("." + $.label).text(_ + " = " + n(g)), h(), f();
  };
  return {
    type: t,
    scale: v,
    id: function(y) {
      return typeof y > "u" ? e : (e = y, this);
    },
    label: function(y) {
      return typeof y > "u" ? _ : (_ = y, this);
    },
    size: function(y) {
      return typeof y > "u" ? r : (r = y, this);
    },
    girth: function(y) {
      return typeof y > "u" ? i : (i = y, this);
    },
    knob: function(y) {
      return typeof y > "u" ? o : (o = y, this);
    },
    show: function(y) {
      return typeof y > "u" ? a : (a = y, this);
    },
    position: function(y) {
      return typeof y > "u" ? s : (s = y, this);
    },
    x: function(y) {
      return typeof y > "u" ? s.x : (s.x = y, this);
    },
    y: function(y) {
      return typeof y > "u" ? s.y : (s.y = y, this);
    },
    labelposition: function(y) {
      return typeof y > "u" ? l : (l = y, this);
    },
    labelpadding: function(y) {
      return typeof y > "u" ? u : (u = y, this);
    },
    fontsize: function(y) {
      return typeof y > "u" ? c : (c = y, this);
    },
    update: function(y) {
      if (typeof y == "function")
        return h = y, this;
      h(y);
    },
    update_end: function(y) {
      if (typeof y == "function")
        return f = y, this;
      f(y);
    },
    range: function(y) {
      return typeof y > "u" ? p : (p = y, this);
    },
    value: function(y) {
      return typeof y > "u" ? g : (g = y, this);
    },
    reset: m,
    click: m
  };
}, Zm = () => {
  const t = "radio";
  var n = Fi(), e = 100, r = 20, i = 0.3, o = "round", a = "vertical", s = { x: 0, y: 0 }, l = "right", u = null, c = null, h = function(g) {
  }, f = [], p = 0;
  return {
    type: t,
    id: function(g) {
      return typeof g > "u" ? n : (n = g, this);
    },
    name: function(g) {
      return typeof g > "u" ? u : (u = g, this);
    },
    size: function(g) {
      return typeof g > "u" ? e : (e = g, this);
    },
    buttonsize: function(g) {
      return typeof g > "u" ? r : (r = g, this);
    },
    buttonpadding: function(g) {
      return typeof g > "u" ? i : (i = g, this);
    },
    orientation: function(g) {
      return typeof g > "u" ? a : (a = g, this);
    },
    shape: function(g) {
      return typeof g > "u" ? o : (o = g, this);
    },
    position: function(g) {
      return typeof g > "u" ? s : (s = g, this);
    },
    x: function(g) {
      return typeof g > "u" ? s.x : (s.x = g, this);
    },
    y: function(g) {
      return typeof g > "u" ? s.y : (s.y = g, this);
    },
    labelposition: function(g) {
      return typeof g > "u" ? l : (l = g, this);
    },
    fontsize: function(g) {
      return typeof g > "u" ? c : (c = g, this);
    },
    update: function(g) {
      if (typeof g == "function")
        return h = g, this;
      h(g);
    },
    choices: function(g) {
      return typeof g > "u" ? f : (f = g, this);
    },
    value: function(g) {
      return typeof g > "u" ? p : (p = g, this);
    },
    click: function(g, _) {
      p = _, F(this.parentNode).selectAll("." + $.symbol).classed($.selected, (v) => v == p), h();
    },
    reset: function(g, _) {
      p = _, g.select("#radio_" + n).selectAll("." + $.symbol).classed($.selected, (v) => v == p), h();
    }
  };
}, Jm = (t, n) => {
  const e = "button_" + t.id(), r = t.label(), i = t.labelposition(), o = document.createElementNS("http://www.w3.org/2000/svg", "g"), a = F(o).attr("class", $.widget + " " + $.button).attr("id", e).attr("transform", "translate(" + t.x() + "," + t.y() + ")");
  var s;
  if (t.shape() == "rect" ? s = a.append("rect").attr("width", t.size()).attr("height", t.size()).attr("transform", "translate(" + -t.size() / 2 + "," + -t.size() / 2 + ")").attr("rx", 5).attr("ry", 5) : s = a.append("circle").attr("r", t.size() / 2), s.attr("class", $.background).on("click", t.click).on("mouseover", function() {
    F(this).classed($.lit, !0), F(this.parentNode).select("." + $.symbol).classed($.lit, !0);
  }).on("mouseout", function() {
    F(this).classed($.lit, !1), F(this.parentNode).select("." + $.symbol).classed($.lit, !1);
  }), a.append("path").attr("d", Qr(t.actions()[t.value()])(t.symbolsize() * t.size())).attr("class", $.symbol), r) {
    const l = Li(t.size(), t.size(), i);
    a.append("text").text(r).attr("class", $.label).style("text-anchor", l.anchor).style("font-size", t.fontsize()).style("alignment-baseline", l.valign).attr("transform", "translate(" + l.x + "," + l.y + ")");
  }
  return o;
}, ou = (t, n) => {
  const e = ot();
  return e.moveTo(0, n / 2), e.arc(0, 0, n / 2, Math.PI / 2, 3 * Math.PI / 2, !1), e.lineTo(t, -n / 2), e.arc(t, 0, n / 2, 3 * Math.PI / 2, 2 * Math.PI + Math.PI / 2, !1), e.closePath(), e.toString();
}, Qm = (t, n) => {
  const e = Je(".3f"), r = "slider_" + t.id();
  t.labelposition();
  const i = t.range, o = t.size();
  t.label();
  const a = t.scale;
  var s;
  const l = document.createElementNS("http://www.w3.org/2000/svg", "g");
  s = F(l).attr("class", $.widget + " " + $.slider).attr("id", r).attr("transform", "translate(" + t.x() + "," + t.y() + ")"), a.domain(i()).range([0, o]).clamp(!0);
  const u = t.knob() > t.girth() ? t.knob() : t.girth() / 2, c = (m) => {
    const y = m && m.sourceEvent ? m.sourceEvent : m;
    return y ? y.clientX != null ? y.clientX : y.touches && y.touches.length ? y.touches[0].clientX : y.changedTouches && y.changedTouches.length ? y.changedTouches[0].clientX : null : null;
  }, h = (m, y) => {
    const x = c(m);
    if (x == null) return null;
    const d = y.getBoundingClientRect(), w = x - d.left, M = y.width && y.width.baseVal ? y.width.baseVal.value : d.width, A = d.width ? M / d.width : 1;
    return w * A - u;
  };
  s.append("path").attr("d", ou(t.size(), t.girth())).attr("class", $.track), s.append("circle").attr("class", $.handle).attr("r", t.knob()).attr("cx", a(t.value())), s.append("rect").attr("width", t.size() + 2 * u).attr("height", 2 * u).attr("transform", "translate(" + -u + "," + -u + ")").attr("class", $.track_overlay).on("click", function(m) {
    const y = h(m, this);
    if (y == null) return;
    const x = Math.max(0, Math.min(t.size(), y));
    t.value(a.invert(x)), t.update(), t.update_end(), s.selectAll("." + $.handle).attr("cx", a(t.value())), t.show() && s.select("." + $.label).text(t.label() + " = " + e(t.value()));
  }).call(
    Rg().on("drag", function(m) {
      const y = h(m, this);
      if (y == null) return;
      const x = Math.max(0, Math.min(t.size(), y));
      t.value(a.invert(x)), t.update(), s.selectAll("." + $.handle).attr("cx", a(t.value())), t.show() && s.select("." + $.label).text(t.label() + " = " + e(t.value()));
    }).on("end", function(m) {
      t.update_end();
    })
  );
  var f, p, g, _ = "bottom";
  const v = (typeof t.labelpadding == "function" ? t.labelpadding() : 4) || 0;
  return t.fontsize ? p = t.labelposition().match(/bottom/i) != null ? oe([t.girth() / 2, t.knob()]) + t.fontsize() / 2 + v : -oe([t.girth() / 2, t.knob()]) - t.fontsize() / 2 - v : p = t.labelposition().match(/bottom/i) != null ? oe([t.girth() / 2, t.knob()]) + 7 + v : -oe([t.girth() / 2, t.knob()]) - 7 - v, f = t.labelposition().match(/right/i) != null ? t.size() : t.labelposition().match(/center/i) != null ? t.size() / 2 : 0, g = t.labelposition().match(/right/i) != null ? "end" : t.labelposition().match(/center/i) != null ? "middle" : "start", _ = t.labelposition().match(/bottom/i) != null ? "hanging" : "top", s.append("text").text(t.show() ? t.label() + " = " + e(t.value()) : t.label()).attr("class", $.label).style("text-anchor", g).style("alignment-baseline", _).style("font-size", t.fontsize()).style("opacity", 1).attr("transform", "translate(" + f + "," + p + ")"), l;
}, tw = (t, n) => {
  const e = "toggle_" + t.id(), r = t.size(), i = t.label(), o = t.labelposition(), a = document.createElementNS("http://www.w3.org/2000/svg", "g"), s = F(a).attr("class", $.widget + " " + $.toggle).attr("id", e).attr("transform", "translate(" + (t.x() - r) + "," + t.y() + ")").classed($.selected, t.value() == 1);
  if (s.append("path").attr("d", ou(2 * t.size(), 2 * t.size())).attr("class", $.track), s.append("circle").attr("class", $.handle).attr("r", r).attr("cx", t.value() ? 2 * r : 0), s.append("rect").attr("width", 4 * t.size()).attr("height", 2 * t.size()).attr("class", $.track_overlay).attr("transform", "translate(" + -t.size() + "," + -t.size() + ")").on("click", t.click), i) {
    const l = Li(4 * t.size(), 2 * t.size(), o);
    s.append("text").text(i).attr("class", $.label).style("text-anchor", l.anchor).style("font-size", t.fontsize()).style("alignment-baseline", l.valign).attr("transform", "translate(" + (l.x + r) + "," + l.y + ")");
  }
  return a;
}, nw = (t, n) => {
  const e = "radio_" + t.id(), r = t.labelposition(), i = t.buttonsize(), o = t.buttonsize() * (1 - t.buttonpadding()), a = t.choices().length, s = Yp(a), l = sn().domain([0, a - 1]).range([0, t.size()]), u = sn().domain([0, a - 1]).range([0, t.size()]), c = document.createElementNS("http://www.w3.org/2000/svg", "g"), h = F(c).attr("class", $.widget + " " + $.radio).attr("id", e).attr("transform", "translate(" + t.x() + "," + t.y() + ")").selectAll("." + $.radiobutton).data(s).enter().append("g").attr("class", $.radiobutton).attr("id", (_) => "b" + _).attr("transform", (_) => t.orientation() == "vertical" ? "translate(0," + u(_) + ")" : "translate(" + l(_) + ",0)");
  var f, p;
  t.shape() == "rect" ? (f = h.append("rect").attr("width", i).attr("height", i).attr("rx", 2).attr("ry", 2).attr("transform", "translate(" + -i / 2 + "," + -i / 2 + ")"), p = h.append("rect").attr("width", o).attr("height", o).attr("rx", 2).attr("ry", 2).attr("transform", "translate(" + -o / 2 + "," + -o / 2 + ")")) : (f = h.append("circle").attr("r", i / 2), p = h.append("circle").attr("r", o / 2)), f.attr("class", $.background).on("mouseover", function() {
    F(this).classed($.lit, !0), F(this.parentNode).select("." + $.symbol).classed($.lit, !0);
  }).on("mouseout", function() {
    F(this).classed($.lit, !1), F(this.parentNode).select("." + $.symbol).classed($.lit, !1);
  }), p.attr("class", $.symbol), p.filter((_) => _ == t.value()).classed($.selected, !0), h.on("click", t.click);
  const g = Li(t.buttonsize(), t.buttonsize(), r);
  return h.append("text").attr("class", $.label).text(function(_, v) {
    return t.choices()[v];
  }).attr("alignment-baseline", g.valign).attr("transform", "translate(" + g.x + "," + g.y + ")").style("font-size", t.fontsize()).attr("text-anchor", g.anchor), c;
}, br = (t, n) => {
  switch (t.type) {
    case "button":
      return Jm(t);
    case "slider":
      return Qm(t);
    case "radio":
      return nw(t);
    case "toggle":
      return tw(t);
  }
}, ew = "_displayPanel_16jlp_1", rw = "_controlPanel_16jlp_8", iw = "_button_label_16jlp_25", ow = "_legend_label_16jlp_29", aw = "_inactive_16jlp_33", sw = "_edge_16jlp_41", uw = "_man_16jlp_46", lw = "_vacc_16jlp_52", cw = "_vaccination_label_16jlp_56", fw = "_herd_16jlp_60", hw = "_giant_16jlp_64", k = {
  displayPanel: ew,
  controlPanel: rw,
  button_label: iw,
  legend_label: ow,
  inactive: aw,
  edge: sw,
  man: uw,
  vacc: lw,
  vaccination_label: cw,
  herd: fw,
  giant: hw
}, pw = (t, n) => {
  const e = km(
    n.controls_size.width,
    n.controls_size.height,
    n.controls_grid.nx,
    n.controls_grid.ny
  ), r = Pn("#" + t).classed(t + " " + n.container_class, !0), i = t + "_display", o = t + "_controls", a = r.append("div").attr("id", i).attr("class", k.displayPanel).classed(n.display_class, !0).classed(n.debug_lattice, n.debug).append(n.display_type).attr("width", n.display_type == "canvas" ? n.display_size.width : null).attr("height", n.display_type == "canvas" ? n.display_size.height : null).attr("viewBox", n.display_type == "canvas" ? null : "0 0 " + n.display_size.width + " " + n.display_size.height).style("width", "100%"), s = r.append("div").attr("id", o).attr("class", "d3-widgets " + k.controlPanel).classed(n.controls_class, !0).classed(n.debug_lattice, n.debug).append("svg").attr("viewBox", "0 0 " + n.controls_size.width + " " + n.controls_size.height).style("width", "100%").style("height", "100%");
  return n.debug && s.selectAll(null).data(e.points).enter().append("circle").attr("r", 2).attr("transform", (l) => "translate(" + l.x + "," + l.y + ")").style("fill", "black"), { display: a, controls: s, grid: e };
};
var au = typeof global == "object" && global && global.Object === Object && global, dw = typeof self == "object" && self && self.Object === Object && self, Mt = au || dw || Function("return this")(), Tt = Mt.Symbol, su = Object.prototype, gw = su.hasOwnProperty, yw = su.toString, wn = Tt ? Tt.toStringTag : void 0;
function _w(t) {
  var n = gw.call(t, wn), e = t[wn];
  try {
    t[wn] = void 0;
    var r = !0;
  } catch {
  }
  var i = yw.call(t);
  return r && (n ? t[wn] = e : delete t[wn]), i;
}
var vw = Object.prototype, mw = vw.toString;
function ww(t) {
  return mw.call(t);
}
var bw = "[object Null]", xw = "[object Undefined]", pa = Tt ? Tt.toStringTag : void 0;
function gn(t) {
  return t == null ? t === void 0 ? xw : bw : pa && pa in Object(t) ? _w(t) : ww(t);
}
function cn(t) {
  return t != null && typeof t == "object";
}
var Mw = "[object Symbol]";
function ir(t) {
  return typeof t == "symbol" || cn(t) && gn(t) == Mw;
}
function Wn(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length, i = Array(r); ++e < r; )
    i[e] = n(t[e], e, t);
  return i;
}
var Z = Array.isArray, da = Tt ? Tt.prototype : void 0, ga = da ? da.toString : void 0;
function uu(t) {
  if (typeof t == "string")
    return t;
  if (Z(t))
    return Wn(t, uu) + "";
  if (ir(t))
    return ga ? ga.call(t) : "";
  var n = t + "";
  return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
}
var Aw = /\s/;
function $w(t) {
  for (var n = t.length; n-- && Aw.test(t.charAt(n)); )
    ;
  return n;
}
var Nw = /^\s+/;
function kw(t) {
  return t && t.slice(0, $w(t) + 1).replace(Nw, "");
}
function mt(t) {
  var n = typeof t;
  return t != null && (n == "object" || n == "function");
}
var ya = NaN, Tw = /^[-+]0x[0-9a-f]+$/i, Sw = /^0b[01]+$/i, Ew = /^0o[0-7]+$/i, Pw = parseInt;
function Ow(t) {
  if (typeof t == "number")
    return t;
  if (ir(t))
    return ya;
  if (mt(t)) {
    var n = typeof t.valueOf == "function" ? t.valueOf() : t;
    t = mt(n) ? n + "" : n;
  }
  if (typeof t != "string")
    return t === 0 ? t : +t;
  t = kw(t);
  var e = Sw.test(t);
  return e || Ew.test(t) ? Pw(t.slice(2), e ? 2 : 8) : Tw.test(t) ? ya : +t;
}
var _a = 1 / 0, zw = 17976931348623157e292;
function xr(t) {
  if (!t)
    return t === 0 ? t : 0;
  if (t = Ow(t), t === _a || t === -_a) {
    var n = t < 0 ? -1 : 1;
    return n * zw;
  }
  return t === t ? t : 0;
}
function lu(t) {
  return t;
}
var Cw = "[object AsyncFunction]", Iw = "[object Function]", Rw = "[object GeneratorFunction]", jw = "[object Proxy]";
function cu(t) {
  if (!mt(t))
    return !1;
  var n = gn(t);
  return n == Iw || n == Rw || n == Cw || n == jw;
}
var Mr = Mt["__core-js_shared__"], va = (function() {
  var t = /[^.]+$/.exec(Mr && Mr.keys && Mr.keys.IE_PROTO || "");
  return t ? "Symbol(src)_1." + t : "";
})();
function Dw(t) {
  return !!va && va in t;
}
var Fw = Function.prototype, Lw = Fw.toString;
function Ut(t) {
  if (t != null) {
    try {
      return Lw.call(t);
    } catch {
    }
    try {
      return t + "";
    } catch {
    }
  }
  return "";
}
var qw = /[\\^$.*+?()[\]{}|]/g, Xw = /^\[object .+?Constructor\]$/, Bw = Function.prototype, Hw = Object.prototype, Uw = Bw.toString, Yw = Hw.hasOwnProperty, Vw = RegExp(
  "^" + Uw.call(Yw).replace(qw, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function Gw(t) {
  if (!mt(t) || Dw(t))
    return !1;
  var n = cu(t) ? Vw : Xw;
  return n.test(Ut(t));
}
function Kw(t, n) {
  return t == null ? void 0 : t[n];
}
function Yt(t, n) {
  var e = Kw(t, n);
  return Gw(e) ? e : void 0;
}
var ti = Yt(Mt, "WeakMap");
function Ww(t, n) {
  var e = -1, r = t.length;
  for (n || (n = Array(r)); ++e < r; )
    n[e] = t[e];
  return n;
}
var ma = (function() {
  try {
    var t = Yt(Object, "defineProperty");
    return t({}, "", {}), t;
  } catch {
  }
})();
function Zw(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length; ++e < r && n(t[e], e, t) !== !1; )
    ;
  return t;
}
var Jw = 9007199254740991, Qw = /^(?:0|[1-9]\d*)$/;
function or(t, n) {
  var e = typeof t;
  return n = n ?? Jw, !!n && (e == "number" || e != "symbol" && Qw.test(t)) && t > -1 && t % 1 == 0 && t < n;
}
function tb(t, n, e) {
  n == "__proto__" && ma ? ma(t, n, {
    configurable: !0,
    enumerable: !0,
    value: e,
    writable: !0
  }) : t[n] = e;
}
function ar(t, n) {
  return t === n || t !== t && n !== n;
}
var nb = Object.prototype, eb = nb.hasOwnProperty;
function rb(t, n, e) {
  var r = t[n];
  (!(eb.call(t, n) && ar(r, e)) || e === void 0 && !(n in t)) && tb(t, n, e);
}
var ib = 9007199254740991;
function Xi(t) {
  return typeof t == "number" && t > -1 && t % 1 == 0 && t <= ib;
}
function Zn(t) {
  return t != null && Xi(t.length) && !cu(t);
}
function ob(t, n, e) {
  if (!mt(e))
    return !1;
  var r = typeof n;
  return (r == "number" ? Zn(e) && or(n, e.length) : r == "string" && n in e) ? ar(e[n], t) : !1;
}
var ab = Object.prototype;
function fu(t) {
  var n = t && t.constructor, e = typeof n == "function" && n.prototype || ab;
  return t === e;
}
function sb(t, n) {
  for (var e = -1, r = Array(t); ++e < t; )
    r[e] = n(e);
  return r;
}
var ub = "[object Arguments]";
function wa(t) {
  return cn(t) && gn(t) == ub;
}
var hu = Object.prototype, lb = hu.hasOwnProperty, cb = hu.propertyIsEnumerable, pu = wa(/* @__PURE__ */ (function() {
  return arguments;
})()) ? wa : function(t) {
  return cn(t) && lb.call(t, "callee") && !cb.call(t, "callee");
};
function fb() {
  return !1;
}
var du = typeof exports == "object" && exports && !exports.nodeType && exports, ba = du && typeof module == "object" && module && !module.nodeType && module, hb = ba && ba.exports === du, xa = hb ? Mt.Buffer : void 0, pb = xa ? xa.isBuffer : void 0, ni = pb || fb, db = "[object Arguments]", gb = "[object Array]", yb = "[object Boolean]", _b = "[object Date]", vb = "[object Error]", mb = "[object Function]", wb = "[object Map]", bb = "[object Number]", xb = "[object Object]", Mb = "[object RegExp]", Ab = "[object Set]", $b = "[object String]", Nb = "[object WeakMap]", kb = "[object ArrayBuffer]", Tb = "[object DataView]", Sb = "[object Float32Array]", Eb = "[object Float64Array]", Pb = "[object Int8Array]", Ob = "[object Int16Array]", zb = "[object Int32Array]", Cb = "[object Uint8Array]", Ib = "[object Uint8ClampedArray]", Rb = "[object Uint16Array]", jb = "[object Uint32Array]", R = {};
R[Sb] = R[Eb] = R[Pb] = R[Ob] = R[zb] = R[Cb] = R[Ib] = R[Rb] = R[jb] = !0;
R[db] = R[gb] = R[kb] = R[yb] = R[Tb] = R[_b] = R[vb] = R[mb] = R[wb] = R[bb] = R[xb] = R[Mb] = R[Ab] = R[$b] = R[Nb] = !1;
function Db(t) {
  return cn(t) && Xi(t.length) && !!R[gn(t)];
}
function Fb(t) {
  return function(n) {
    return t(n);
  };
}
var gu = typeof exports == "object" && exports && !exports.nodeType && exports, Tn = gu && typeof module == "object" && module && !module.nodeType && module, Lb = Tn && Tn.exports === gu, Ar = Lb && au.process, Ma = (function() {
  try {
    var t = Tn && Tn.require && Tn.require("util").types;
    return t || Ar && Ar.binding && Ar.binding("util");
  } catch {
  }
})(), Aa = Ma && Ma.isTypedArray, yu = Aa ? Fb(Aa) : Db, qb = Object.prototype, Xb = qb.hasOwnProperty;
function _u(t, n) {
  var e = Z(t), r = !e && pu(t), i = !e && !r && ni(t), o = !e && !r && !i && yu(t), a = e || r || i || o, s = a ? sb(t.length, String) : [], l = s.length;
  for (var u in t)
    (n || Xb.call(t, u)) && !(a && // Safari 9 has enumerable `arguments.length` in strict mode.
    (u == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    i && (u == "offset" || u == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    o && (u == "buffer" || u == "byteLength" || u == "byteOffset") || // Skip index properties.
    or(u, l))) && s.push(u);
  return s;
}
function vu(t, n) {
  return function(e) {
    return t(n(e));
  };
}
var Bb = vu(Object.keys, Object), Hb = Object.prototype, Ub = Hb.hasOwnProperty;
function Yb(t) {
  if (!fu(t))
    return Bb(t);
  var n = [];
  for (var e in Object(t))
    Ub.call(t, e) && e != "constructor" && n.push(e);
  return n;
}
function Jn(t) {
  return Zn(t) ? _u(t) : Yb(t);
}
function Vb(t) {
  var n = [];
  if (t != null)
    for (var e in Object(t))
      n.push(e);
  return n;
}
var Gb = Object.prototype, Kb = Gb.hasOwnProperty;
function Wb(t) {
  if (!mt(t))
    return Vb(t);
  var n = fu(t), e = [];
  for (var r in t)
    r == "constructor" && (n || !Kb.call(t, r)) || e.push(r);
  return e;
}
function Zb(t) {
  return Zn(t) ? _u(t, !0) : Wb(t);
}
var Jb = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Qb = /^\w*$/;
function Bi(t, n) {
  if (Z(t))
    return !1;
  var e = typeof t;
  return e == "number" || e == "symbol" || e == "boolean" || t == null || ir(t) ? !0 : Qb.test(t) || !Jb.test(t) || n != null && t in Object(n);
}
var Xn = Yt(Object, "create");
function tx() {
  this.__data__ = Xn ? Xn(null) : {}, this.size = 0;
}
function nx(t) {
  var n = this.has(t) && delete this.__data__[t];
  return this.size -= n ? 1 : 0, n;
}
var ex = "__lodash_hash_undefined__", rx = Object.prototype, ix = rx.hasOwnProperty;
function ox(t) {
  var n = this.__data__;
  if (Xn) {
    var e = n[t];
    return e === ex ? void 0 : e;
  }
  return ix.call(n, t) ? n[t] : void 0;
}
var ax = Object.prototype, sx = ax.hasOwnProperty;
function ux(t) {
  var n = this.__data__;
  return Xn ? n[t] !== void 0 : sx.call(n, t);
}
var lx = "__lodash_hash_undefined__";
function cx(t, n) {
  var e = this.__data__;
  return this.size += this.has(t) ? 0 : 1, e[t] = Xn && n === void 0 ? lx : n, this;
}
function Bt(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.clear(); ++n < e; ) {
    var r = t[n];
    this.set(r[0], r[1]);
  }
}
Bt.prototype.clear = tx;
Bt.prototype.delete = nx;
Bt.prototype.get = ox;
Bt.prototype.has = ux;
Bt.prototype.set = cx;
function fx() {
  this.__data__ = [], this.size = 0;
}
function sr(t, n) {
  for (var e = t.length; e--; )
    if (ar(t[e][0], n))
      return e;
  return -1;
}
var hx = Array.prototype, px = hx.splice;
function dx(t) {
  var n = this.__data__, e = sr(n, t);
  if (e < 0)
    return !1;
  var r = n.length - 1;
  return e == r ? n.pop() : px.call(n, e, 1), --this.size, !0;
}
function gx(t) {
  var n = this.__data__, e = sr(n, t);
  return e < 0 ? void 0 : n[e][1];
}
function yx(t) {
  return sr(this.__data__, t) > -1;
}
function _x(t, n) {
  var e = this.__data__, r = sr(e, t);
  return r < 0 ? (++this.size, e.push([t, n])) : e[r][1] = n, this;
}
function At(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.clear(); ++n < e; ) {
    var r = t[n];
    this.set(r[0], r[1]);
  }
}
At.prototype.clear = fx;
At.prototype.delete = dx;
At.prototype.get = gx;
At.prototype.has = yx;
At.prototype.set = _x;
var Bn = Yt(Mt, "Map");
function vx() {
  this.size = 0, this.__data__ = {
    hash: new Bt(),
    map: new (Bn || At)(),
    string: new Bt()
  };
}
function mx(t) {
  var n = typeof t;
  return n == "string" || n == "number" || n == "symbol" || n == "boolean" ? t !== "__proto__" : t === null;
}
function ur(t, n) {
  var e = t.__data__;
  return mx(n) ? e[typeof n == "string" ? "string" : "hash"] : e.map;
}
function wx(t) {
  var n = ur(this, t).delete(t);
  return this.size -= n ? 1 : 0, n;
}
function bx(t) {
  return ur(this, t).get(t);
}
function xx(t) {
  return ur(this, t).has(t);
}
function Mx(t, n) {
  var e = ur(this, t), r = e.size;
  return e.set(t, n), this.size += e.size == r ? 0 : 1, this;
}
function $t(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.clear(); ++n < e; ) {
    var r = t[n];
    this.set(r[0], r[1]);
  }
}
$t.prototype.clear = vx;
$t.prototype.delete = wx;
$t.prototype.get = bx;
$t.prototype.has = xx;
$t.prototype.set = Mx;
var Ax = "Expected a function";
function Hi(t, n) {
  if (typeof t != "function" || n != null && typeof n != "function")
    throw new TypeError(Ax);
  var e = function() {
    var r = arguments, i = n ? n.apply(this, r) : r[0], o = e.cache;
    if (o.has(i))
      return o.get(i);
    var a = t.apply(this, r);
    return e.cache = o.set(i, a) || o, a;
  };
  return e.cache = new (Hi.Cache || $t)(), e;
}
Hi.Cache = $t;
var $x = 500;
function Nx(t) {
  var n = Hi(t, function(r) {
    return e.size === $x && e.clear(), r;
  }), e = n.cache;
  return n;
}
var kx = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Tx = /\\(\\)?/g, Sx = Nx(function(t) {
  var n = [];
  return t.charCodeAt(0) === 46 && n.push(""), t.replace(kx, function(e, r, i, o) {
    n.push(i ? o.replace(Tx, "$1") : r || e);
  }), n;
});
function lr(t) {
  return t == null ? "" : uu(t);
}
function cr(t, n) {
  return Z(t) ? t : Bi(t, n) ? [t] : Sx(lr(t));
}
function Qn(t) {
  if (typeof t == "string" || ir(t))
    return t;
  var n = t + "";
  return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
}
function Ui(t, n) {
  n = cr(n, t);
  for (var e = 0, r = n.length; t != null && e < r; )
    t = t[Qn(n[e++])];
  return e && e == r ? t : void 0;
}
function Ex(t, n, e) {
  var r = t == null ? void 0 : Ui(t, n);
  return r === void 0 ? e : r;
}
function mu(t, n) {
  for (var e = -1, r = n.length, i = t.length; ++e < r; )
    t[i + e] = n[e];
  return t;
}
var Px = vu(Object.getPrototypeOf, Object);
function Ox(t, n, e) {
  var r = -1, i = t.length;
  n < 0 && (n = -n > i ? 0 : i + n), e = e > i ? i : e, e < 0 && (e += i), i = n > e ? 0 : e - n >>> 0, n >>>= 0;
  for (var o = Array(i); ++r < i; )
    o[r] = t[r + n];
  return o;
}
function zx(t, n, e) {
  var r = t.length;
  return e = e === void 0 ? r : e, !n && e >= r ? t : Ox(t, n, e);
}
var Cx = "\\ud800-\\udfff", Ix = "\\u0300-\\u036f", Rx = "\\ufe20-\\ufe2f", jx = "\\u20d0-\\u20ff", Dx = Ix + Rx + jx, Fx = "\\ufe0e\\ufe0f", Lx = "\\u200d", qx = RegExp("[" + Lx + Cx + Dx + Fx + "]");
function wu(t) {
  return qx.test(t);
}
function Xx(t) {
  return t.split("");
}
var bu = "\\ud800-\\udfff", Bx = "\\u0300-\\u036f", Hx = "\\ufe20-\\ufe2f", Ux = "\\u20d0-\\u20ff", Yx = Bx + Hx + Ux, Vx = "\\ufe0e\\ufe0f", Gx = "[" + bu + "]", ei = "[" + Yx + "]", ri = "\\ud83c[\\udffb-\\udfff]", Kx = "(?:" + ei + "|" + ri + ")", xu = "[^" + bu + "]", Mu = "(?:\\ud83c[\\udde6-\\uddff]){2}", Au = "[\\ud800-\\udbff][\\udc00-\\udfff]", Wx = "\\u200d", $u = Kx + "?", Nu = "[" + Vx + "]?", Zx = "(?:" + Wx + "(?:" + [xu, Mu, Au].join("|") + ")" + Nu + $u + ")*", Jx = Nu + $u + Zx, Qx = "(?:" + [xu + ei + "?", ei, Mu, Au, Gx].join("|") + ")", t2 = RegExp(ri + "(?=" + ri + ")|" + Qx + Jx, "g");
function n2(t) {
  return t.match(t2) || [];
}
function e2(t) {
  return wu(t) ? n2(t) : Xx(t);
}
function r2(t) {
  return function(n) {
    n = lr(n);
    var e = wu(n) ? e2(n) : void 0, r = e ? e[0] : n.charAt(0), i = e ? zx(e, 1).join("") : n.slice(1);
    return r[t]() + i;
  };
}
var i2 = r2("toUpperCase");
function o2(t) {
  return i2(lr(t).toLowerCase());
}
function a2() {
  this.__data__ = new At(), this.size = 0;
}
function s2(t) {
  var n = this.__data__, e = n.delete(t);
  return this.size = n.size, e;
}
function u2(t) {
  return this.__data__.get(t);
}
function l2(t) {
  return this.__data__.has(t);
}
var c2 = 200;
function f2(t, n) {
  var e = this.__data__;
  if (e instanceof At) {
    var r = e.__data__;
    if (!Bn || r.length < c2 - 1)
      return r.push([t, n]), this.size = ++e.size, this;
    e = this.__data__ = new $t(r);
  }
  return e.set(t, n), this.size = e.size, this;
}
function yt(t) {
  var n = this.__data__ = new At(t);
  this.size = n.size;
}
yt.prototype.clear = a2;
yt.prototype.delete = s2;
yt.prototype.get = u2;
yt.prototype.has = l2;
yt.prototype.set = f2;
function h2(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length, i = 0, o = []; ++e < r; ) {
    var a = t[e];
    n(a, e, t) && (o[i++] = a);
  }
  return o;
}
function ku() {
  return [];
}
var p2 = Object.prototype, d2 = p2.propertyIsEnumerable, $a = Object.getOwnPropertySymbols, Tu = $a ? function(t) {
  return t == null ? [] : (t = Object(t), h2($a(t), function(n) {
    return d2.call(t, n);
  }));
} : ku, g2 = Object.getOwnPropertySymbols, y2 = g2 ? function(t) {
  for (var n = []; t; )
    mu(n, Tu(t)), t = Px(t);
  return n;
} : ku;
function Su(t, n, e) {
  var r = n(t);
  return Z(t) ? r : mu(r, e(t));
}
function Na(t) {
  return Su(t, Jn, Tu);
}
function _2(t) {
  return Su(t, Zb, y2);
}
var ii = Yt(Mt, "DataView"), oi = Yt(Mt, "Promise"), ai = Yt(Mt, "Set"), ka = "[object Map]", v2 = "[object Object]", Ta = "[object Promise]", Sa = "[object Set]", Ea = "[object WeakMap]", Pa = "[object DataView]", m2 = Ut(ii), w2 = Ut(Bn), b2 = Ut(oi), x2 = Ut(ai), M2 = Ut(ti), dt = gn;
(ii && dt(new ii(new ArrayBuffer(1))) != Pa || Bn && dt(new Bn()) != ka || oi && dt(oi.resolve()) != Ta || ai && dt(new ai()) != Sa || ti && dt(new ti()) != Ea) && (dt = function(t) {
  var n = gn(t), e = n == v2 ? t.constructor : void 0, r = e ? Ut(e) : "";
  if (r)
    switch (r) {
      case m2:
        return Pa;
      case w2:
        return ka;
      case b2:
        return Ta;
      case x2:
        return Sa;
      case M2:
        return Ea;
    }
  return n;
});
var Oa = Mt.Uint8Array, A2 = "__lodash_hash_undefined__";
function $2(t) {
  return this.__data__.set(t, A2), this;
}
function N2(t) {
  return this.__data__.has(t);
}
function Xe(t) {
  var n = -1, e = t == null ? 0 : t.length;
  for (this.__data__ = new $t(); ++n < e; )
    this.add(t[n]);
}
Xe.prototype.add = Xe.prototype.push = $2;
Xe.prototype.has = N2;
function k2(t, n) {
  for (var e = -1, r = t == null ? 0 : t.length; ++e < r; )
    if (n(t[e], e, t))
      return !0;
  return !1;
}
function T2(t, n) {
  return t.has(n);
}
var S2 = 1, E2 = 2;
function Eu(t, n, e, r, i, o) {
  var a = e & S2, s = t.length, l = n.length;
  if (s != l && !(a && l > s))
    return !1;
  var u = o.get(t), c = o.get(n);
  if (u && c)
    return u == n && c == t;
  var h = -1, f = !0, p = e & E2 ? new Xe() : void 0;
  for (o.set(t, n), o.set(n, t); ++h < s; ) {
    var g = t[h], _ = n[h];
    if (r)
      var v = a ? r(_, g, h, n, t, o) : r(g, _, h, t, n, o);
    if (v !== void 0) {
      if (v)
        continue;
      f = !1;
      break;
    }
    if (p) {
      if (!k2(n, function(m, y) {
        if (!T2(p, y) && (g === m || i(g, m, e, r, o)))
          return p.push(y);
      })) {
        f = !1;
        break;
      }
    } else if (!(g === _ || i(g, _, e, r, o))) {
      f = !1;
      break;
    }
  }
  return o.delete(t), o.delete(n), f;
}
function Pu(t) {
  var n = -1, e = Array(t.size);
  return t.forEach(function(r, i) {
    e[++n] = [i, r];
  }), e;
}
function P2(t) {
  var n = -1, e = Array(t.size);
  return t.forEach(function(r) {
    e[++n] = r;
  }), e;
}
var O2 = 1, z2 = 2, C2 = "[object Boolean]", I2 = "[object Date]", R2 = "[object Error]", j2 = "[object Map]", D2 = "[object Number]", F2 = "[object RegExp]", L2 = "[object Set]", q2 = "[object String]", X2 = "[object Symbol]", B2 = "[object ArrayBuffer]", H2 = "[object DataView]", za = Tt ? Tt.prototype : void 0, $r = za ? za.valueOf : void 0;
function U2(t, n, e, r, i, o, a) {
  switch (e) {
    case H2:
      if (t.byteLength != n.byteLength || t.byteOffset != n.byteOffset)
        return !1;
      t = t.buffer, n = n.buffer;
    case B2:
      return !(t.byteLength != n.byteLength || !o(new Oa(t), new Oa(n)));
    case C2:
    case I2:
    case D2:
      return ar(+t, +n);
    case R2:
      return t.name == n.name && t.message == n.message;
    case F2:
    case q2:
      return t == n + "";
    case j2:
      var s = Pu;
    case L2:
      var l = r & O2;
      if (s || (s = P2), t.size != n.size && !l)
        return !1;
      var u = a.get(t);
      if (u)
        return u == n;
      r |= z2, a.set(t, n);
      var c = Eu(s(t), s(n), r, i, o, a);
      return a.delete(t), c;
    case X2:
      if ($r)
        return $r.call(t) == $r.call(n);
  }
  return !1;
}
var Y2 = 1, V2 = Object.prototype, G2 = V2.hasOwnProperty;
function K2(t, n, e, r, i, o) {
  var a = e & Y2, s = Na(t), l = s.length, u = Na(n), c = u.length;
  if (l != c && !a)
    return !1;
  for (var h = l; h--; ) {
    var f = s[h];
    if (!(a ? f in n : G2.call(n, f)))
      return !1;
  }
  var p = o.get(t), g = o.get(n);
  if (p && g)
    return p == n && g == t;
  var _ = !0;
  o.set(t, n), o.set(n, t);
  for (var v = a; ++h < l; ) {
    f = s[h];
    var m = t[f], y = n[f];
    if (r)
      var x = a ? r(y, m, f, n, t, o) : r(m, y, f, t, n, o);
    if (!(x === void 0 ? m === y || i(m, y, e, r, o) : x)) {
      _ = !1;
      break;
    }
    v || (v = f == "constructor");
  }
  if (_ && !v) {
    var d = t.constructor, w = n.constructor;
    d != w && "constructor" in t && "constructor" in n && !(typeof d == "function" && d instanceof d && typeof w == "function" && w instanceof w) && (_ = !1);
  }
  return o.delete(t), o.delete(n), _;
}
var W2 = 1, Ca = "[object Arguments]", Ia = "[object Array]", he = "[object Object]", Z2 = Object.prototype, Ra = Z2.hasOwnProperty;
function J2(t, n, e, r, i, o) {
  var a = Z(t), s = Z(n), l = a ? Ia : dt(t), u = s ? Ia : dt(n);
  l = l == Ca ? he : l, u = u == Ca ? he : u;
  var c = l == he, h = u == he, f = l == u;
  if (f && ni(t)) {
    if (!ni(n))
      return !1;
    a = !0, c = !1;
  }
  if (f && !c)
    return o || (o = new yt()), a || yu(t) ? Eu(t, n, e, r, i, o) : U2(t, n, l, e, r, i, o);
  if (!(e & W2)) {
    var p = c && Ra.call(t, "__wrapped__"), g = h && Ra.call(n, "__wrapped__");
    if (p || g) {
      var _ = p ? t.value() : t, v = g ? n.value() : n;
      return o || (o = new yt()), i(_, v, e, r, o);
    }
  }
  return f ? (o || (o = new yt()), K2(t, n, e, r, i, o)) : !1;
}
function Yi(t, n, e, r, i) {
  return t === n ? !0 : t == null || n == null || !cn(t) && !cn(n) ? t !== t && n !== n : J2(t, n, e, r, Yi, i);
}
var Q2 = 1, tM = 2;
function nM(t, n, e, r) {
  var i = e.length, o = i;
  if (t == null)
    return !o;
  for (t = Object(t); i--; ) {
    var a = e[i];
    if (a[2] ? a[1] !== t[a[0]] : !(a[0] in t))
      return !1;
  }
  for (; ++i < o; ) {
    a = e[i];
    var s = a[0], l = t[s], u = a[1];
    if (a[2]) {
      if (l === void 0 && !(s in t))
        return !1;
    } else {
      var c = new yt(), h;
      if (!(h === void 0 ? Yi(u, l, Q2 | tM, r, c) : h))
        return !1;
    }
  }
  return !0;
}
function Ou(t) {
  return t === t && !mt(t);
}
function eM(t) {
  for (var n = Jn(t), e = n.length; e--; ) {
    var r = n[e], i = t[r];
    n[e] = [r, i, Ou(i)];
  }
  return n;
}
function zu(t, n) {
  return function(e) {
    return e == null ? !1 : e[t] === n && (n !== void 0 || t in Object(e));
  };
}
function rM(t) {
  var n = eM(t);
  return n.length == 1 && n[0][2] ? zu(n[0][0], n[0][1]) : function(e) {
    return e === t || nM(e, t, n);
  };
}
function iM(t, n) {
  return t != null && n in Object(t);
}
function Cu(t, n, e) {
  n = cr(n, t);
  for (var r = -1, i = n.length, o = !1; ++r < i; ) {
    var a = Qn(n[r]);
    if (!(o = t != null && e(t, a)))
      break;
    t = t[a];
  }
  return o || ++r != i ? o : (i = t == null ? 0 : t.length, !!i && Xi(i) && or(a, i) && (Z(t) || pu(t)));
}
function oM(t, n) {
  return t != null && Cu(t, n, iM);
}
var aM = 1, sM = 2;
function uM(t, n) {
  return Bi(t) && Ou(n) ? zu(Qn(t), n) : function(e) {
    var r = Ex(e, t);
    return r === void 0 && r === n ? oM(e, t) : Yi(n, r, aM | sM);
  };
}
function lM(t) {
  return function(n) {
    return n == null ? void 0 : n[t];
  };
}
function cM(t) {
  return function(n) {
    return Ui(n, t);
  };
}
function fM(t) {
  return Bi(t) ? lM(Qn(t)) : cM(t);
}
function Iu(t) {
  return typeof t == "function" ? t : t == null ? lu : typeof t == "object" ? Z(t) ? uM(t[0], t[1]) : rM(t) : fM(t);
}
function hM(t) {
  return function(n, e, r) {
    for (var i = -1, o = Object(n), a = r(n), s = a.length; s--; ) {
      var l = a[++i];
      if (e(o[l], l, o) === !1)
        break;
    }
    return n;
  };
}
var pM = hM();
function dM(t, n) {
  return t && pM(t, n, Jn);
}
function gM(t, n) {
  return function(e, r) {
    if (e == null)
      return e;
    if (!Zn(e))
      return t(e, r);
    for (var i = e.length, o = -1, a = Object(e); ++o < i && r(a[o], o, a) !== !1; )
      ;
    return e;
  };
}
var Ru = gM(dM);
function yM(t) {
  return typeof t == "function" ? t : lu;
}
function fn(t, n) {
  var e = Z(t) ? Zw : Ru;
  return e(t, yM(n));
}
function _M(t, n) {
  return Wn(n, function(e) {
    return [e, t[e]];
  });
}
function vM(t) {
  var n = -1, e = Array(t.size);
  return t.forEach(function(r) {
    e[++n] = [r, r];
  }), e;
}
var mM = "[object Map]", wM = "[object Set]";
function bM(t) {
  return function(n) {
    var e = dt(n);
    return e == mM ? Pu(n) : e == wM ? vM(n) : _M(n, t(n));
  };
}
var ju = bM(Jn);
function xM(t, n) {
  var e = -1, r = Zn(t) ? Array(t.length) : [];
  return Ru(t, function(i, o, a) {
    r[++e] = n(i, o, a);
  }), r;
}
function yn(t, n) {
  var e = Z(t) ? Wn : xM;
  return e(t, Iu(n));
}
var MM = Object.prototype, AM = MM.hasOwnProperty;
function $M(t, n) {
  return t != null && AM.call(t, n);
}
function Du(t, n) {
  return t != null && Cu(t, n, $M);
}
function NM(t, n) {
  return Wn(n, function(e) {
    return t[e];
  });
}
function kM(t) {
  return t == null ? [] : NM(t, Jn(t));
}
function TM(t, n, e, r) {
  if (!mt(t))
    return t;
  n = cr(n, t);
  for (var i = -1, o = n.length, a = o - 1, s = t; s != null && ++i < o; ) {
    var l = Qn(n[i]), u = e;
    if (l === "__proto__" || l === "constructor" || l === "prototype")
      return t;
    if (i != a) {
      var c = s[l];
      u = void 0, u === void 0 && (u = mt(c) ? c : or(n[i + 1]) ? [] : {});
    }
    rb(s, l, u), s = s[l];
  }
  return t;
}
function SM(t, n, e) {
  for (var r = -1, i = n.length, o = {}; ++r < i; ) {
    var a = n[r], s = Ui(t, a);
    e(s, a) && TM(o, cr(a, t), s);
  }
  return o;
}
function Fu(t, n) {
  if (t == null)
    return {};
  var e = Wn(_2(t), function(r) {
    return [r];
  });
  return n = Iu(n), SM(t, e, function(r, i) {
    return n(r, i[0]);
  });
}
var EM = Math.floor, PM = Math.random;
function OM(t, n) {
  return t + EM(PM() * (n - t + 1));
}
var zM = Math.ceil, CM = Math.max;
function IM(t, n, e, r) {
  for (var i = -1, o = CM(zM((n - t) / (e || 1)), 0), a = Array(o); o--; )
    a[++i] = t, t += e;
  return a;
}
function RM(t) {
  return function(n, e, r) {
    return r && typeof r != "number" && ob(n, e, r) && (e = r = void 0), n = xr(n), e === void 0 ? (e = n, n = 0) : e = xr(e), r = r === void 0 ? n < e ? 1 : -1 : xr(r), IM(n, e, r);
  };
}
var St = RM();
function jM() {
  var t = arguments, n = lr(t[0]);
  return t.length < 3 ? n : n.replace(t[1], t[2]);
}
function Lu(t, n) {
  var e = -1, r = t.length, i = r - 1;
  for (n = n === void 0 ? r : n; ++e < n; ) {
    var o = OM(e, i), a = t[o];
    t[o] = t[e], t[e] = a;
  }
  return t.length = n, t;
}
function DM(t) {
  return Lu(Ww(t));
}
function FM(t) {
  return Lu(kM(t));
}
function si(t) {
  var n = Z(t) ? DM : FM;
  return n(t);
}
const S = {
  widgets: {
    slider_size: 400,
    slider_anchor: { x: 1, y: 2 },
    slider_knob_size: 18,
    slider_girth: 16,
    button_size: 120,
    button_anchor: { x: 2, y: 5 },
    button_gap: 4,
    radio_anchor: { x: 1, y: 9 },
    radio_size: 50,
    radio_orientation: "vertical",
    radio_label_position: "right",
    radio_shape: "rect",
    text_anchor: { x: 3, y: 1 },
    text_size: 30,
    button_text_size: 40,
    legend_anchor: { x: 7, y: 9 },
    legend_gap: 1,
    legend_font_size: 16,
    legend: ["not vaccinated", "largest component", "vaccinated"]
  },
  simulation: {
    charge: -70,
    link_distance: 30,
    link_strength: 0.5
  }
}, O = {
  k0: 2.5,
  m0: 5,
  N: 200,
  L: 300,
  personscale: 0.06,
  vaccination: {
    range: [0, 0.9],
    default: 0.38
  },
  network_type: {
    choices: ["Erdos Renyi", "Albert Barabasi"],
    default: 0
  }
}, qu = (t) => yn(ju(t), (n) => {
  n[1].id = n[0], n[1].label = n[1].label || jM(o2(n[0]), /_/g, " ");
}), Xu = (t) => yn(ju(t), (n) => n[1]), Bu = (t, n) => fn(t, (e, r) => e.widget = n[r]), LM = (t) => Fu(t, (n) => Du(n, "range")), qM = (t) => Fu(t, (n) => Du(n, "choices"));
hn().domain([0, 360]).range([0, 2 * Math.PI]);
hn().range([0, 360]).domain([0, 2 * Math.PI]);
const Hu = "M53.5,476c0,14,6.833,21,20.5,21s20.5-7,20.5-21V287h21v189c0,14,6.834,21,20.5,21c13.667,0,20.5-7,20.5-21V154h10v116c0,7.334,2.5,12.667,7.5,16s10.167,3.333,15.5,0s8-8.667,8-16V145c0-13.334-4.5-23.667-13.5-31   s-21.5-11-37.5-11h-82c-15.333,0-27.833,3.333-37.5,10s-14.5,17-14.5,31v133c0,6,2.667,10.333,8,13s10.5,2.667,15.5,0s7.5-7,7.5-13   V154h10V476M61.5,42.5c0,11.667,4.167,21.667,12.5,30S92.333,85,104,85s21.667-4.167,30-12.5S146.5,54,146.5,42   c0-11.335-4.167-21.168-12.5-29.5C125.667,4.167,115.667,0,104,0S82.333,4.167,74,12.5S61.5,30.833,61.5,42.5z", XM = (t) => {
  for (var n = [t[0]], e = 0, r = t.length - 1; e < r; e++)
    n[e + 1] = n[e] + t[e + 1];
  return n;
}, BM = (t) => {
  var n = t.map(function(o) {
    return o.k;
  }), e = XM(n), e = e.map(function(o, a) {
    return { i: a, p: o };
  }), r = Math.random() * e[e.length - 1].p, i = e.filter(function(o) {
    return o.p > r;
  })[0].i;
  return t[i];
}, Uu = LM(O), Yu = qM(O);
qu(Uu);
qu(Yu);
const Vu = Xu(Uu), Gu = Xu(Yu), Sn = yn(
  Vu,
  (t) => Wm().id(t.id).label("").range(t.range).value(t.default).size(S.widgets.slider_size).knob(S.widgets.slider_knob_size).girth(S.widgets.slider_girth).show(!1)
), ui = yn(
  Gu,
  (t) => Zm().choices(t.choices).id(t.id).value(t.default).orientation(S.widgets.radio_orientation).labelposition(S.widgets.radio_label_position)
);
Bu(Vu, Sn);
Bu(Gu, ui);
const HM = qi().actions(["push", "rewind"]).id("random").label("random"), UM = qi().actions(["push", "rewind"]).id("strongly").label("strongly connected"), YM = qi().actions(["push", "rewind"]).id("neighbor").label("random neighbors"), H = [HM, UM, YM];
fn(H, (t) => t.size(S.widgets.button_size));
const VM = (t, n) => {
  const e = S.widgets.legend, r = n.position(S.widgets.slider_anchor.x, S.widgets.slider_anchor.y), i = n.position(S.widgets.radio_anchor.x, S.widgets.radio_anchor.y), o = n.position(S.widgets.text_anchor.x, S.widgets.text_anchor.y), a = n.position(
    St(H.length).map((u) => S.widgets.button_anchor.x + S.widgets.button_gap * u),
    S.widgets.button_anchor.y
  ), s = n.position(S.widgets.legend_anchor.x, St(e.length).map((u) => S.widgets.legend_anchor.y + S.widgets.legend_gap * u));
  Sn[0].position(r), ui[0].position(i).size(S.widgets.radio_size).shape(S.widgets.radio_shape), H.forEach((u, c) => u.position(a[c])), t.selectAll(null).data(Sn).enter().append(br), t.selectAll(null).data(H).enter().append(br), t.selectAll(null).data(ui).enter().append(br);
  const l = t.selectAll(null).data(e).enter().append("g").attr("class", k.legend).attr("transform", (u, c) => "translate(" + s[c].x + "," + s[c].y + ")");
  l.append("text").attr("class", k.legend_label).style("font-size", S.widgets.legend_font_size + "px").text((u) => u), l.append("path").attr("class", k.man).attr("d", Hu).attr("transform", (u) => "translate(-24,-20)scale(" + O.personscale + ")").style("stroke-width", "" + 0.5 / O.personscale + "px").classed(k.giant, (u, c) => c === 1).classed(k.vacc, (u, c) => c === 2).classed(k.herd, (u, c) => c === 0), t.selectAll(null).data([Sn[0].value()]).enter().append("text").attr("x", o.x).attr("y", o.y).style("font-size", S.widgets.text_size + "px").text((u) => "Vaccinate " + Ge(".2f")(u * 100) + "%").attr("class", k.vaccination_label), t.selectAll(null).data(["A", "B", "C"]).enter().append("text").attr("class", k.button_label).attr("x", (u, c) => a[c].x).attr("y", (u, c) => a[c].y).style("font-size", S.widgets.button_text_size + "px").text((u) => u).attr("transform", "translate(-" + S.widgets.button_text_size / 3 + "," + S.widgets.button_text_size / 3 + ")").attr("pointer-events", "none");
};
function Ku(t, n, e) {
  t[n].tagged = !0, t[n].group = e;
  const r = t[n].neighbors.filter(function(i) {
    return !i.tagged;
  });
  return r.length == 0 ? !0 : (r.forEach(function(i) {
    Ku(t, i.index, e);
  }), "hello");
}
function Vi(t) {
  t.forEach(function(i) {
    i.tagged = !1;
  });
  let n = 0, e = 0, r = !0;
  do {
    Ku(t, n, e);
    let i = t.filter(function(o) {
      return !o.tagged;
    });
    i.length > 0 ? (n = i[0].index, e = e + 1) : r = !1;
  } while (r);
}
function Wu(t) {
  const n = t.nodes;
  var e = St(ll(n, function(o) {
    return o.group;
  }) + 1), r = [];
  e.forEach(function(o) {
    n.filter(function(a) {
      return a.group == o;
    }).length, r.push({
      index: o,
      c: n.filter(function(a) {
        return a.group == o;
      }).length
    });
  }), r.sort(function(o, a) {
    return a.c - o.c;
  });
  var i = { giant: null, second: null };
  return r.length == 0 && (i.giant = 0), r.length > 0 && (i.giant = r[0].index), r.length > 1 && (i.second = r[1].index), i;
}
const En = (t) => {
  fn(t, (n) => {
    n.k = n.neighbors.length;
  });
}, GM = (t, n) => {
  let e = [], r = [];
  return r = yn(St(t), (i) => ({ index: i, neighbors: [] })), fn(r, (i, o) => {
    fn(r, (a, s) => {
      s < o && Math.random() < n / (t - 1) && (i.neighbors.push(a), a.neighbors.push(i), e.push({ source: i, target: a }), e.push({ source: a, target: i }));
    });
  }), En(r), Vi(r), { nodes: r, links: e };
}, KM = (t, n) => {
  let e = [], r = [];
  r = yn(St(t), (o) => ({ index: o, neighbors: [], targ: !1 }));
  const i = 2;
  for (let o = 0; o < n; o++) {
    r[o].targ = !0;
    for (let a = 0; a < o; a++)
      r[o].neighbors.push(r[a]), r[a].neighbors.push(r[o]), e.push({ source: r[o], target: r[a] }), e.push({ source: r[a], target: r[o] });
  }
  En(r);
  for (let o = n; o < t; o++) {
    for (let a = 0; a < i; a++)
      if (Math.random() < 0.5 || a == 0) {
        let s = r.filter(function(h) {
          return h.targ;
        }), l = BM(s);
        l.targ = !1;
        let u = r[o], c = l;
        u.neighbors.push(c), c.neighbors.push(u), e.push({ source: u, target: c }), e.push({ target: c, source: u });
      }
    En(r);
    for (let a = 0; a <= o; a++)
      r[a].targ = !0;
  }
  return En(r), Vi(r), { nodes: r, links: e };
};
O.L;
O.dt;
const Hn = O.N;
var P = [];
const WM = () => {
  let t = si(St(Hn)), n = P.nodes, e = P.links;
  for (var r = 0; r++ < O.vaccination.widget.value() * Hn; ) {
    let i = n[t[r]];
    i.vacc = !0, i.neighbors.forEach(function(o) {
      o.neighbors = o.neighbors.filter(function(a) {
        return a != i;
      });
    }), i.neighbors = [];
  }
  e = [], n.forEach(function(i) {
    i.neighbors.forEach(function(o) {
      e.push({ source: i, target: o }), e.push({ source: o, target: i });
    });
  }), P.links = e, P.nodes = n;
}, ZM = () => {
  let t = P.nodes, n = P.links, e = t.map(function(i, o) {
    return { i: o, k: i.k };
  }).sort(function(i, o) {
    return o.k - i.k;
  }).map(function(i) {
    return i.i;
  }), r = 0;
  for (; r < O.vaccination.widget.value() * Hn; ) {
    let i = t[e[r]];
    i.vacc = !0, i.neighbors.forEach(function(o) {
      o.neighbors = o.neighbors.filter(function(a) {
        return a != i;
      });
    }), i.neighbors = [], r++;
  }
  n = [], t.forEach(function(i) {
    i.neighbors.forEach(function(o) {
      n.push({ source: i, target: o }), n.push({ source: o, target: i });
    });
  }), P.links = n, P.nodes = t;
}, JM = () => {
  let t = P.nodes, n = P.links, e = si(St(Hn)), r = [], i = 0;
  for (; i < O.vaccination.widget.value() * Hn; ) {
    let o = t[e[i]].neighbors;
    if (i++, o.length == 0) continue;
    let a = si(St(o.length));
    r.push(o[a[0]]);
  }
  r.forEach(function(o) {
    o.neighbors.forEach(function(a) {
      a.neighbors = a.neighbors.filter(function(s) {
        return s != o;
      });
    }), o.neighbors = [], o.vacc = !0;
  }), n = [], t.forEach(function(o) {
    o.neighbors.forEach(function(a) {
      n.push({ source: o, target: a }), n.push({ source: a, target: o });
    });
  }), P.links = n, P.nodes = t;
}, QM = () => {
  O.network_type.widget.value() == 0 ? P = GM(O.N, O.k0) : P = KM(O.N, O.m0), fn(P.nodes, (t) => {
    t.vacc = !1;
  }), P.gs = Wu(P);
}, tA = () => {
  O.vaccination_strategy == 0 && WM(), O.vaccination_strategy == 1 && ZM(), O.vaccination_strategy == 2 && JM(), En(P.nodes), Vi(P.nodes), P.gs = Wu(P);
}, Be = O.L, Ct = hn().domain([-Be, Be]), It = hn().domain([-Be, Be]);
var Zu = hn().domain([0, 40]).range([0.75, 2]), Un, kt = [], li = [];
const nA = (t, n) => {
  const e = n.display_size.width, r = n.display_size.height;
  Ct.range([0, e]), It.range([0, r]), t.selectAll("#origin").remove();
  const i = t.append("g").attr("id", "origin");
  Un = cp(P.nodes).force("charge", fp().strength(S.simulation.charge)).force("link", cs(P.links).distance(S.simulation.link_distance).strength(S.simulation.link_strength)).alphaMin(0.01).force("x", hp().strength(0.15)).force("y", pp().strength(0.15)).on("tick", rA), kt = i.selectAll("." + k.edge).data(P.links, function(o) {
    return o.source.index + "-" + o.target.index;
  }).enter().append("line").attr("class", k.edge).attr("x1", (o) => Ct(o.source.x)).attr("y1", (o) => It(o.source.y)).attr("x2", (o) => Ct(o.target.x)).attr("y2", (o) => It(o.target.y)), li = i.selectAll("." + k.node).data(P.nodes).enter().append("g").attr("class", k.node).attr("transform", function(o) {
    return "translate(" + Ct(o.x) + "," + It(o.y) + ")";
  }).call(Qc().on("start", iA).on("drag", oA).on("end", aA)), li.append("path").attr("class", k.man).attr("d", Hu).attr("transform", (o) => "translate(-4,-10)scale(" + Zu(o.k) * O.personscale + ")").style("stroke-width", "" + 0.5 / O.personscale + "px"), t.selectAll("." + k.man).classed(k.giant, !1).classed(k.vacc, !1).classed(k.herd, !1);
}, eA = (t, n) => {
  kt = kt.data(P.links, function(e) {
    return e.source.index + "-" + e.target.index;
  }), kt.exit().remove(), kt = kt.enter().insert("line", ".node").attr("class", "edge").merge(kt), Un.force("link", cs(P.links).distance(S.simulation.link_distance).strength(S.simulation.link_strength)), Un.alpha(0.3).restart(), t.selectAll("." + k.man).classed(k.herd, (e) => e.vacc == !1).classed(k.giant, (e) => e.group == P.gs.giant).classed(k.vacc, (e) => e.vacc == !0).attr("transform", (e) => "translate(-4,-10)scale(" + Zu(e.k) * O.personscale + ")").style("stroke-width", "" + 0.5 / O.personscale + "px");
};
function rA() {
  kt.attr("x1", (t) => Ct(t.source.x)).attr("y1", (t) => It(t.source.y)).attr("x2", (t) => Ct(t.target.x)).attr("y2", (t) => It(t.target.y)), li.attr("transform", function(t) {
    return "translate(" + Ct(t.x) + "," + It(t.y) + ")";
  });
}
function iA(t, n) {
  t.active || Un.alphaTarget(0.3).restart(), n.fx = n.x, n.fy = n.y;
}
function oA(t, n) {
  n.fx = t.x, n.fy = t.y;
}
function aA(t, n) {
  t.active || Un.alphaTarget(0), n.fx = null, n.fy = null;
}
function sA(t, n) {
  tA(), eA(t);
}
function Gi(t, n) {
  QM(), nA(t, n);
}
const Nr = (t, n, e, r) => {
  O.vaccination_strategy = t, H[t].value() == 1 ? (sA(n), e.select("#button_random").classed(k.inactive, t != 0), e.select("#button_strongly").classed(k.inactive, t != 1), e.select("#button_neighbor").classed(k.inactive, t != 2), e.selectAll("." + k.button_label).classed(k.inactive, !0)) : (Gi(n, r), e.select("#button_random").classed(k.inactive, !1), e.select("#button_strongly").classed(k.inactive, !1), e.select("#button_neighbor").classed(k.inactive, !1), e.selectAll("." + k.button_label).classed(k.inactive, !1));
}, uA = (t, n, e) => {
  H[0].update(() => Nr(0, t, n, e)), H[1].update(() => Nr(1, t, n, e)), H[2].update(() => Nr(2, t, n, e)), O.network_type.widget.update(() => {
    Gi(t, e), H[0].value() == 1 && H[0].press(n), H[1].value() == 1 && H[1].press(n), H[2].value() == 1 && H[2].press(n);
  }), O.vaccination.widget.update(() => {
    n.selectAll("." + k.vaccination_label).data([Sn[0].value()]).text((r) => "Vaccinate " + Ge(".2f")(r * 100) + "%");
  });
}, lA = {
  name: "@explorables/facebooked_flu_shots",
  title: "Facebooked Flu Shots",
  subtitle: "Network vaccination",
  description: "Counter-Intuitive Vaccination Strategies in Complex Networks.",
  author: "Dirk Brockmann (https://synosy.github.io)"
};
function cA(t, n = Ju) {
  const e = pw(t, n), r = e.display, i = e.controls, o = e.grid;
  return VM(i, o), uA(r, i, n), Gi(r, n), {
    config: n,
    meta: lA
  };
}
export {
  Ju as config,
  cA as default,
  cA as load,
  lA as meta
};
