var ae = (e) => {
  throw TypeError(e);
};
var ce = (e, t, n) => t.has(e) || ae("Cannot " + n);
var O = (e, t, n) => (ce(e, t, "read from private field"), n ? n.call(e) : t.get(e)), z = (e, t, n) => t.has(e) ? ae("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), P = (e, t, n, i) => (ce(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n);
var ee, y, _, Ie, G, Oe = -1, L = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (Oe = t.timeStamp, e(t));
  }, !0);
}, ne = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, Q = function() {
  var e = ne();
  return e && e.activationStart || 0;
}, E = function(e, t) {
  var n = ne(), i = "navigate";
  return Oe >= 0 ? i = "back-forward-cache" : n && (document.prerendering || Q() > 0 ? i = "prerender" : document.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: i };
}, D = function(e, t, n) {
  try {
    if (PerformanceObserver.supportedEntryTypes.includes(e)) {
      var i = new PerformanceObserver(function(r) {
        Promise.resolve().then(function() {
          t(r.getEntries());
        });
      });
      return i.observe(Object.assign({ type: e, buffered: !0 }, n || {})), i;
    }
  } catch {
  }
}, R = function(e, t, n, i) {
  var r, s;
  return function(a) {
    t.value >= 0 && (a || i) && ((s = t.value - (r || 0)) || r === void 0) && (r = t.value, t.delta = s, t.rating = function(o, c) {
      return o > c[1] ? "poor" : o > c[0] ? "needs-improvement" : "good";
    }(t.value, n), e(t));
  };
}, re = function(e) {
  requestAnimationFrame(function() {
    return requestAnimationFrame(function() {
      return e();
    });
  });
}, V = function(e) {
  document.addEventListener("visibilitychange", function() {
    document.visibilityState === "hidden" && e();
  });
}, X = function(e) {
  var t = !1;
  return function() {
    t || (e(), t = !0);
  };
}, U = -1, ue = function() {
  return document.visibilityState !== "hidden" || document.prerendering ? 1 / 0 : 0;
}, j = function(e) {
  document.visibilityState === "hidden" && U > -1 && (U = e.type === "visibilitychange" ? e.timeStamp : 0, He());
}, le = function() {
  addEventListener("visibilitychange", j, !0), addEventListener("prerenderingchange", j, !0);
}, He = function() {
  removeEventListener("visibilitychange", j, !0), removeEventListener("prerenderingchange", j, !0);
}, ie = function() {
  return U < 0 && (U = ue(), le(), L(function() {
    setTimeout(function() {
      U = ue(), le();
    }, 0);
  })), { get firstHiddenTime() {
    return U;
  } };
}, W = function(e) {
  document.prerendering ? addEventListener("prerenderingchange", function() {
    return e();
  }, !0) : e();
}, de = [1800, 3e3], ye = function(e, t) {
  t = t || {}, W(function() {
    var n, i = ie(), r = E("FCP"), s = D("paint", function(a) {
      a.forEach(function(o) {
        o.name === "first-contentful-paint" && (s.disconnect(), o.startTime < i.firstHiddenTime && (r.value = Math.max(o.startTime - Q(), 0), r.entries.push(o), n(!0)));
      });
    });
    s && (n = R(e, r, de, t.reportAllChanges), L(function(a) {
      r = E("FCP"), n = R(e, r, de, t.reportAllChanges), re(function() {
        r.value = performance.now() - a.timeStamp, n(!0);
      });
    }));
  });
}, fe = [0.1, 0.25], $e = function(e, t) {
  t = t || {}, ye(X(function() {
    var n, i = E("CLS", 0), r = 0, s = [], a = function(c) {
      c.forEach(function(f) {
        if (!f.hadRecentInput) {
          var l = s[0], B = s[s.length - 1];
          r && f.startTime - B.startTime < 1e3 && f.startTime - l.startTime < 5e3 ? (r += f.value, s.push(f)) : (r = f.value, s = [f]);
        }
      }), r > i.value && (i.value = r, i.entries = s, n());
    }, o = D("layout-shift", a);
    o && (n = R(e, i, fe, t.reportAllChanges), V(function() {
      a(o.takeRecords()), n(!0);
    }), L(function() {
      r = 0, i = E("CLS", 0), n = R(e, i, fe, t.reportAllChanges), re(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, xe = 0, Y = 1 / 0, q = 0, _e = function(e) {
  e.forEach(function(t) {
    t.interactionId && (Y = Math.min(Y, t.interactionId), q = Math.max(q, t.interactionId), xe = q ? (q - Y) / 7 + 1 : 0);
  });
}, Ne = function() {
  return ee ? xe : performance.interactionCount || 0;
}, Ve = function() {
  "interactionCount" in performance || ee || (ee = D("event", _e, { type: "event", buffered: !0, durationThreshold: 0 }));
}, v = [], K = /* @__PURE__ */ new Map(), Le = 0, We = function() {
  var e = Math.min(v.length - 1, Math.floor((Ne() - Le) / 50));
  return v[e];
}, Be = [], qe = function(e) {
  if (Be.forEach(function(r) {
    return r(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = v[v.length - 1], n = K.get(e.interactionId);
    if (n || v.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var i = { id: e.interactionId, latency: e.duration, entries: [e] };
        K.set(i.id, i), v.push(i);
      }
      v.sort(function(r, s) {
        return s.latency - r.latency;
      }), v.length > 10 && v.splice(10).forEach(function(r) {
        return K.delete(r.id);
      });
    }
  }
}, Pe = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = X(e), document.visibilityState === "hidden" ? e() : (n = t(e), V(e)), n;
}, he = [200, 500], ke = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, W(function() {
    var n;
    Ve();
    var i, r = E("INP"), s = function(o) {
      Pe(function() {
        o.forEach(qe);
        var c = We();
        c && c.latency !== r.value && (r.value = c.latency, r.entries = c.entries, i());
      });
    }, a = D("event", s, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    i = R(e, r, he, t.reportAllChanges), a && (a.observe({ type: "first-input", buffered: !0 }), V(function() {
      s(a.takeRecords()), i(!0);
    }), L(function() {
      Le = Ne(), v.length = 0, K.clear(), r = E("INP"), i = R(e, r, he, t.reportAllChanges);
    }));
  }));
}, ge = [2500, 4e3], Z = {}, Ke = function(e, t) {
  t = t || {}, W(function() {
    var n, i = ie(), r = E("LCP"), s = function(c) {
      t.reportAllChanges || (c = c.slice(-1)), c.forEach(function(f) {
        f.startTime < i.firstHiddenTime && (r.value = Math.max(f.startTime - Q(), 0), r.entries = [f], n());
      });
    }, a = D("largest-contentful-paint", s);
    if (a) {
      n = R(e, r, ge, t.reportAllChanges);
      var o = X(function() {
        Z[r.id] || (s(a.takeRecords()), a.disconnect(), Z[r.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(c) {
        addEventListener(c, function() {
          return Pe(o);
        }, !0);
      }), V(o), L(function(c) {
        r = E("LCP"), n = R(e, r, ge, t.reportAllChanges), re(function() {
          r.value = performance.now() - c.timeStamp, Z[r.id] = !0, n(!0);
        });
      });
    }
  });
}, pe = [800, 1800], Ge = function e(t) {
  document.prerendering ? W(function() {
    return e(t);
  }) : document.readyState !== "complete" ? addEventListener("load", function() {
    return e(t);
  }, !0) : setTimeout(t, 0);
}, je = function(e, t) {
  t = t || {};
  var n = E("TTFB"), i = R(e, n, pe, t.reportAllChanges);
  Ge(function() {
    var r = ne();
    r && (n.value = Math.max(r.responseStart - Q(), 0), n.entries = [r], i(!0), L(function() {
      n = E("TTFB", 0), (i = R(e, n, pe, t.reportAllChanges))(!0);
    }));
  });
}, F = { passive: !0, capture: !0 }, Je = /* @__PURE__ */ new Date(), me = function(e, t) {
  y || (y = t, _ = e, Ie = /* @__PURE__ */ new Date(), we(removeEventListener), Se());
}, Se = function() {
  if (_ >= 0 && _ < Ie - Je) {
    var e = { entryType: "first-input", name: y.type, target: y.target, cancelable: y.cancelable, startTime: y.timeStamp, processingStart: y.timeStamp + _ };
    G.forEach(function(t) {
      t(e);
    }), G = [];
  }
}, Qe = function(e) {
  if (e.cancelable) {
    var t = (e.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - e.timeStamp;
    e.type == "pointerdown" ? function(n, i) {
      var r = function() {
        me(n, i), a();
      }, s = function() {
        a();
      }, a = function() {
        removeEventListener("pointerup", r, F), removeEventListener("pointercancel", s, F);
      };
      addEventListener("pointerup", r, F), addEventListener("pointercancel", s, F);
    }(t, e) : me(t, e);
  }
}, we = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, Qe, F);
  });
}, Ee = [100, 300], Xe = function(e, t) {
  t = t || {}, W(function() {
    var n, i = ie(), r = E("FID"), s = function(c) {
      c.startTime < i.firstHiddenTime && (r.value = c.processingStart - c.startTime, r.entries.push(c), n(!0));
    }, a = function(c) {
      c.forEach(s);
    }, o = D("first-input", a);
    n = R(e, r, Ee, t.reportAllChanges), o && (V(X(function() {
      a(o.takeRecords()), o.disconnect();
    })), L(function() {
      var c;
      r = E("FID"), n = R(e, r, Ee, t.reportAllChanges), G = [], _ = -1, y = null, we(addEventListener), c = s, G.push(c), Se();
    }));
  });
};
const ze = ["FCP", "TTFB", "LCP", "CLS", "FID", "INP"], Ye = (e, t) => +(Math.round(+(e + "e" + t)) + "e-" + t);
function Ze(e) {
  const t = ze.includes(e.name);
  return {
    [e.name]: t ? Ye(e.value, e.name === "CLS" ? 4 : 0) : e.value,
    [`${e.name}Rating`]: e.rating
  };
}
const et = (e) => {
  Ke(e), Xe(e), $e(e), je(e), ke(e), ye(e);
};
function tt() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function nt(...e) {
  let t = "log-sdk", [n, i] = e;
  typeof n == "object" && (t = n.content || t, i = n);
  const r = document.createElement("canvas"), s = r.getContext("2d");
  if (!s) return;
  s.textBaseline = (i == null ? void 0 : i.textBaseline) ?? "top", s.font = (i == null ? void 0 : i.font) ?? "14px 'Arial'", s.fillStyle = (i == null ? void 0 : i.reactStyle) ?? "#f60", s.fillRect(10, 10, 100, 20), s.fillStyle = (i == null ? void 0 : i.contentStyle) ?? "#069", s.fillText(t, 2, 15);
  const a = r.toDataURL().replace("data:image/png;base64,", ""), o = globalThis.atob(a);
  return rt(o.slice(-16, -12));
}
const rt = (e) => {
  let t = "", n = null;
  e += "";
  for (let i = 0, r = e.length; i < r; i++)
    n = e.charCodeAt(i).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
}, oe = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const Re = typeof TextEncoder == "function" ? new TextEncoder() : void 0, it = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", M = Array.prototype.slice.call(it);
((e) => {
  let t = {};
  return e.forEach((n, i) => t[n] = i), t;
})(M);
const b = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const ot = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), st = (e) => {
  let t, n, i, r, s = "";
  const a = e.length % 3;
  for (let o = 0; o < e.length; ) {
    if ((n = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | i << 8 | r, s += M[t >> 18 & 63] + M[t >> 12 & 63] + M[t >> 6 & 63] + M[t & 63];
  }
  return a ? s.slice(0, a - 3) + "===".substring(a) : s;
}, Ae = typeof btoa == "function" ? (e) => btoa(e) : oe ? (e) => Buffer.from(e, "binary").toString("base64") : st, at = oe ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let i = 0, r = e.length; i < r; i += 4096)
    n.push(b.apply(null, e.subarray(i, i + 4096)));
  return Ae(n.join(""));
}, ct = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? b(192 | t >>> 6) + b(128 | t & 63) : b(224 | t >>> 12 & 15) + b(128 | t >>> 6 & 63) + b(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return b(240 | t >>> 18 & 7) + b(128 | t >>> 12 & 63) + b(128 | t >>> 6 & 63) + b(128 | t & 63);
  }
}, ut = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, lt = (e) => e.replace(ut, ct), be = oe ? (e) => Buffer.from(e, "utf8").toString("base64") : Re ? (e) => at(Re.encode(e)) : (e) => Ae(lt(e)), N = (e, t = !1) => t ? ot(be(e)) : be(e);
let k = 0;
function ve(e, t) {
  return new Promise((n, i) => {
    if (k > 5) {
      console.error("The dsn is invalid."), k = 0, i();
      return;
    }
    const r = e.indexOf("?") === -1 ? "?" : "&", s = N(Ue(t)), a = `${e}${r}data=${encodeURIComponent(s)}`;
    let o = new Image();
    o.src = a, o.onload = function() {
      console.log("Tracking data sent successfully!"), n(), k = 0, o = null;
    }, o.onerror = function(c) {
      console.error("Failed to send tracking data."), k++, i(c), o = null;
    };
  });
}
function dt(e, t) {
  if (!(typeof navigator > "u"))
    return navigator.sendBeacon && navigator.sendBeacon(e, JSON.stringify(t)), Promise.resolve();
}
function ft(e, t) {
  return new Promise((n, i) => {
    const r = new XMLHttpRequest();
    r.open("post", e), r.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), r.withCredentials = !0, r.send(Ue(t)), r.addEventListener("load", (s) => {
      const a = s.target;
      if (!(a.status >= 200 && a.status < 300))
        return i(s);
      n();
    });
  });
}
function ht(e, t) {
  return fetch(e, {
    method: "POST",
    body: JSON.stringify(t),
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    credentials: "include"
  });
}
const h = () => Date.now(), gt = (e) => e instanceof HTMLScriptElement || e instanceof HTMLLinkElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLAudioElement;
function w(e) {
  let t = 0;
  if (e.length === 0) return t;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    t = (t << 5) - t + i, t |= 0;
  }
  return t;
}
function pt(e) {
  switch (e) {
    case u.JAVASCRIPT:
    case u.UNKNOWN:
    case u.UNKNOWN_FUNCTION:
    case u.REACT:
    case u.VUE:
      return m.CODE_ERROR;
    case u.PROMISE:
      return m.UNHANDLEDREJECTION;
    case u.HTTP:
      return m.FETCH;
    case u.PERF:
    case u.LOG:
      return m.CONSOLE;
    case u.RESOURCE:
      return m.RESOURCE;
    case u.ROUTE:
      return m.ROUTE;
    default:
      return m.CUSTOMER;
  }
}
function mt(e) {
  switch (e) {
    case u.JAVASCRIPT:
    case u.UNKNOWN:
    case u.UNKNOWN_FUNCTION:
      return p.Exception;
    case u.REACT:
    case u.VUE:
      return p.Lifecycle;
    case u.PROMISE:
      return p.Exception;
    case u.HTTP:
      return p.Http;
    case u.PERF:
    case u.LOG:
      return p.Debug;
    case u.RESOURCE:
      return p.Http;
    case u.ROUTE:
      return p.Lifecycle;
  }
}
function Et(e) {
  switch (e) {
    case u.PROMISE:
    case u.UNKNOWN:
    case u.UNKNOWN_FUNCTION:
    case u.JAVASCRIPT:
      return C.CODE_ERROR;
    case u.REACT:
    case u.VUE:
    case u.ROUTE:
      return C.EVENT;
    case u.PERF:
      return C.PERF;
    case u.HTTP:
      return C.FETCH;
    case u.RESOURCE:
      return C.RESOURCE;
    default:
      return C.CUSTOMER;
  }
}
function Rt(e) {
  let t = I.info;
  return (e.LCPRating === g.POOR || e.FIDRating === g.POOR || e.FCPRating === g.POOR || e.TTFBRating === g.POOR || e.CLSRating === g.POOR || e.INPRating === g.POOR) && (t = I.error), (e.LCPRating === g.NEEDS_IMPROVEMENT || e.CLSRating === g.NEEDS_IMPROVEMENT || e.FCPRating === g.NEEDS_IMPROVEMENT || e.FIDRating === g.NEEDS_IMPROVEMENT || e.INPRating === g.NEEDS_IMPROVEMENT || e.TTFBRating === g.NEEDS_IMPROVEMENT) && (t = I.warn), t;
}
function bt(e) {
  switch (e) {
    case d.High:
    case d.Critical:
    case d.Error:
      return I.error;
    case d.Warning:
      return I.warn;
    case d.Debug:
    case d.Low:
      return I.debug;
    default:
      return I.info;
  }
}
function Te(e, t) {
  return {
    appId: e.appId,
    pagePath: globalThis.location.pathname,
    onError: (n) => {
      e.debug && console.log("[onFetchError] message: ", n);
      const r = {
        ...{
          dataId: w(`${n.url}-${n.method}-${n.status}-${n.statusText}`),
          name: `${t}-error`,
          level: d.Critical,
          message: "",
          time: h(),
          type: u.HTTP
        },
        url: n.url,
        status: n.status,
        message: n.statusText,
        method: n.method,
        body: n.body,
        elapsedTime: n.elapsedTime,
        httpType: t
      };
      e.pushTraceQueue(e.setTraceData(r));
    },
    onBefore: (n) => {
      e.saveBreadcrumb({
        name: t,
        level: d.Normal,
        type: m.FETCH,
        category: p.Http,
        message: n.url,
        time: h(),
        request: {
          method: n.method,
          url: n.url,
          options: n.options
        }
      });
    },
    onAfter: (n) => {
      e.saveBreadcrumb({
        name: t,
        level: d.Normal,
        type: m.FETCH,
        category: p.Http,
        message: n.status + " " + n.statusText,
        time: h(),
        response: {
          status: n.status,
          statusText: n.statusText
        }
      });
    }
  };
}
function J() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    var t = Math.random() * 16 | 0, n = e == "x" ? t : t & 3 | 8;
    return n.toString(16);
  });
}
function Ue(e) {
  const t = /* @__PURE__ */ new Set(), n = JSON.stringify(e, function(i, r) {
    return t.has(r) ? "" : (typeof r == "object" && t.add(r), r);
  });
  return t.clear(), n;
}
function De({ appId: e, herf: t, pagePath: n }) {
  const i = J(), r = J(), s = "v1.0.0", a = 1, o = String(N(i)), c = String(N(r)), f = 1, l = String(N(e)), B = String(N(s)), Fe = String(N(n)), Me = String(N(t));
  return `${a}-${o}-${c}-${f}-${l}-${B}-${Fe}-${Me}`;
}
function vt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e) ? A.MOBILE : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) && !/Mobile/i.test(e) ? A.PC : /Version\/[\d\.]+.*Chrome/.test(e) ? A.WEBVIEW : /miniProgram/i.test(e) ? A.MINI_PROGRAM : A.UNKNOWN;
}
function Tt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Android/i.test(e) ? H.ANDROID_H5 : /iPhone|iPad|iPod/i.test(e) ? H.IOS_H5 : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) ? H.BROWSER_H5 : H.PC_H5;
}
function Ce() {
  return new Promise((e, t) => {
    var i;
    const n = (i = globalThis.indexedDB) == null ? void 0 : i.open("_LOG_SDK_DATABASE_", 1);
    n.onerror = (r) => {
      t(r);
    }, n.onupgradeneeded = () => {
      const r = n.result;
      if (!r.objectStoreNames.contains("logs")) {
        const s = r.createObjectStore("logs", { keyPath: "traceId" });
        s.transaction.oncomplete = () => e(n.result);
      }
    }, n.onsuccess = () => {
      const r = n.result;
      n.transaction ? n.transaction.oncomplete = () => e(r) : e(r);
    };
  });
}
var x, T;
const se = class se {
  constructor(t) {
    z(this, x);
    z(this, T);
    P(this, x, []), P(this, T, {}), this.sendTimer = 1e3, this.perfData = {
      id: ""
    }, this.dsn = "", this.resources = [], this.sendType = $.img, this.debug = !1, this.breadcrumb = [], this.userAgent = navigator == null ? void 0 : navigator.userAgent, this.browserType = vt(), this.clientType = Tt(), this.fpId = "", this.appId = "", this.pageId = "", this.maxBreadcrumbs = 10, this.debug = !!t.debug, this.maxBreadcrumbs = t.maxBreadcrumbs || 10, this.pageId = J(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.fpId = nt("TraceCourse"), this.perfData = {
      id: tt()
    }, this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((i) => {
        this.debug && console.log(`name    : ${i.name}`), this.debug && console.log(`type    : ${i.entryType}`), this.debug && console.log(`duration: ${i.duration}`), i.entryType === "resource" && this.handleObserverResource(i);
      });
    });
  }
  get traceQueue() {
    return O(this, x);
  }
  // 日志打印
  log(t) {
    return this.saveBreadcrumb(
      Object.assign(
        {
          name: "customer-log",
          level: t.level,
          type: pt(t.type),
          category: mt(t.type),
          message: t.message,
          time: h()
        },
        t
      )
    ), this.debug && console.log(`log: ${JSON.stringify(t)}`), this.send(this.setTraceData(t));
  }
  send(t) {
    switch (this.sendType) {
      case $.beacon:
        return dt(this.dsn, t);
      case $.fetch:
        return ht(this.dsn, t);
      case $.xhr:
        return ft(this.dsn, t);
      default:
        return ve(this.dsn, t);
    }
  }
  setTraceData(t) {
    var o, c, f, l;
    let n = C.CONSOLE, i = I.debug, r, s;
    t.dataId && (n = Et(t.type), i = bt(t.level), r = t), t.id && (n = C.PERF, i = Rt(t), s = t);
    const a = {
      type: n,
      level: i,
      createdAt: h(),
      updatedAt: h(),
      data: r,
      perf: s,
      breadcrumbs: this.breadcrumb,
      traceId: J(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      uid: (o = O(this, T)) == null ? void 0 : o.uid,
      userName: (c = O(this, T)) == null ? void 0 : c.userName,
      email: (f = O(this, T)) == null ? void 0 : f.email,
      phone: (l = O(this, T)) == null ? void 0 : l.phone,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", a), a;
  }
  saveError(t) {
    const n = t.target || t.srcElement, i = gt(n);
    let r, s;
    if (!i)
      r = {
        dataId: -1,
        name: "script-error",
        level: d.Error,
        message: t.message,
        time: h(),
        type: u.JAVASCRIPT,
        stack: t.error.stack
      }, s = {
        name: t.error.name,
        type: m.CODE_ERROR,
        category: p.Exception,
        level: d.Error,
        message: t.message,
        stack: t.error.stack,
        time: h()
      };
    else {
      const a = n.nodeName, o = n.getAttribute("src") || n.getAttribute("href");
      r = {
        dataId: w(`${a}${t.message}${o}`),
        name: "resource-load-error",
        level: d.Error,
        message: t.message,
        time: h(),
        type: u.RESOURCE
      }, s = {
        name: r.name,
        type: m.RESOURCE,
        category: p.Exception,
        level: d.Warning,
        message: t.message,
        time: h()
      };
    }
    this.resources.push(r), this.breadcrumb.push(s), this.pushTraceQueue(this.setTraceData(r));
  }
  saveBreadcrumb(t) {
    this.breadcrumb.push(t), this.breadcrumb.length > this.maxBreadcrumbs && this.breadcrumb.shift();
  }
  setUserInfo(t) {
    P(this, T, t);
  }
  clearUserInfo() {
    P(this, T, {});
  }
  clearQueue() {
    P(this, x, []);
  }
  handleObserverResource(t) {
    let n = d.Info;
    if (t.duration > 1e3 && t.duration < 1500 ? n = d.Warning : t.duration > 1500 && (n = d.Error), t.duration > 1e3) {
      let i = {
        dataId: w(`${t.entryType}-${t.name}`),
        url: t.name,
        name: `${t.entryType}-duration-${t.initiatorType}`,
        type: u.PERF,
        level: n,
        message: `duration:${Math.round(t.duration)}`,
        time: h()
      };
      this.resources.push(i), this.pushTraceQueue(this.setTraceData(i));
    }
  }
  createPerfReport({
    perfBeforeSend: t,
    perfOnSend: n
  }) {
    const i = (r) => {
      this.perfData = { ...this.perfData, ...Ze(r) };
    };
    return setTimeout(() => {
      (PerformanceObserver && PerformanceObserver.supportedEntryTypes || []).indexOf("layout-shift") !== -1 ? globalThis.addEventListener(
        "visibilitychange",
        async () => {
          document.visibilityState === "hidden" && (t == null || t(this.perfData), this.debug && console.log("hidden", this.perfData), await this.send(this.setTraceData(this.perfData)), n == null || n());
        },
        { capture: !0, once: !0 }
      ) : globalThis.addEventListener(
        "pagehide",
        async () => {
          t == null || t(this.perfData), this.debug && console.log("pagehide", this.perfData), await this.send(this.setTraceData(this.perfData)), n == null || n();
        },
        { capture: !0, once: !0 }
      );
    }), i;
  }
  runSendAsync() {
    this.timerId || (this.debug && console.log("[send queue start]"), this.timerId = setInterval(() => {
      const t = O(this, x).shift();
      if (!t) {
        this.debug && console.log("[send queue end]"), clearInterval(this.timerId), this.timerId = void 0;
        return;
      }
      ve(this.dsn, t), this.debug && console.log("[data]: ", t);
    }, this.sendTimer));
  }
  pushTraceQueue(t) {
    O(this, x).push(t), this.runSendAsync();
  }
  // 捕获全局错误
  onGlobalError(t) {
    window.addEventListener("error", (n) => {
      t == null || t(n), this.saveError(n);
    });
  }
  // 捕获全局点击
  onGlobalClick(t) {
    window.addEventListener("mousedown", (n) => {
      var o;
      let i = n.target, r = [];
      for (; i.nodeName !== "HTML"; )
        i.id ? r.push(`#${i.id}`) : (o = i.classList) != null && o.length ? r.push(`.${Array.from(i.classList).join(".")}`) : r.push(i.nodeName), i = i.parentNode;
      let s = "";
      for (let c = r.length - 1; c >= 0; c--)
        s += r[c] + (c > 0 ? ">" : "");
      const a = {
        name: "click",
        level: d.Normal,
        type: m.CLICK,
        category: p.User,
        message: s,
        time: h()
      };
      t == null || t(a), this.saveBreadcrumb(a);
    });
  }
  // 普通日志
  info(t, n) {
    this.log({
      name: "customer-info",
      type: u.LOG,
      level: d.Info,
      message: t,
      time: h(),
      dataId: w(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 警告日志
  warn(t, n) {
    this.log({
      name: "customer-warn",
      type: u.LOG,
      level: d.Warning,
      message: t,
      time: h(),
      dataId: w(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 错误日志
  error(t, n) {
    this.log({
      name: "customer-error",
      type: u.LOG,
      level: d.Error,
      message: t,
      time: h(),
      dataId: w(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 初始化 SDK
  static init(t) {
    const n = new se(t);
    return n.observer.observe({
      entryTypes: ["resource"]
    }), globalThis.$trace = n, globalThis.fetch = It(Te(n, "fetch")), globalThis.XMLHttpRequest = yt(Te(n, "xhr")), et(
      n.createPerfReport({
        perfOnSend: t.perfOnSend,
        perfBeforeSend: t.perfBeforeSend
      })
    ), globalThis.onbeforeunload && (globalThis.onbeforeunload = async (i) => {
      try {
        const s = (await Ce()).transaction("logs", "readwrite").objectStore("logs");
        for (const a of n.traceQueue)
          s.add(a);
      } catch (r) {
        console.error(r);
      }
    }), Ce().then((i) => {
      const s = i.transaction("logs", "readwrite").objectStore("logs").getAll();
      s.onsuccess = (a) => {
        const o = a.target.result;
        for (const c of o)
          n.pushTraceQueue(c);
        i.transaction("logs", "readwrite").objectStore("logs").clear();
      };
    }), n;
  }
};
x = new WeakMap(), T = new WeakMap();
let te = se;
const { fetch: Ct } = globalThis, It = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  async function s(...a) {
    let [o, c] = a;
    const f = h();
    let l;
    a[0] instanceof Request ? o = new URL(o.url) : /^http(s):\/\//.test(a[0]) ? o = new URL(a[0]) : a[0].startsWith("//") ? o = new URL(`${globalThis.location.protocol}${a[0]}`) : (o = new URL(globalThis.location.href), o.pathname = a[0]), c || (c = {}), c.headers || (c.headers = {}), c.headers.sw8 = De({
      appId: e,
      herf: o.href,
      pagePath: t
    });
    try {
      i && i({ url: o, method: c.method, options: c }), l = await Ct(o, c), r && r(l);
    } catch {
    }
    if (l)
      return l.ok && l.status >= 200 && l.status < 300 || n({
        url: o,
        status: l.status,
        statusText: l.statusText,
        method: c.method,
        body: c.body,
        elapsedTime: h() - f
      }), l;
  }
  return s;
};
function Ot(e, { method: t, onError: n, onBefore: i, onAfter: r }) {
  const s = (a) => {
    const o = a.target;
    n && n({
      url: o.responseURL,
      status: o.status,
      statusText: o.statusText,
      method: t,
      body: e.body,
      elapsedTime: a.loaded
    });
  };
  e.addEventListener("loadstart", (a) => {
    const o = a.target;
    i && i({
      url: o.responseURL,
      method: o.response.method,
      options: o.getAllResponseHeaders()
    });
  }), e.addEventListener("load", (a) => {
    const o = a.target;
    o.status >= 200 && o.status < 300 || s(a);
  }), e.addEventListener("loadend", (a) => {
    const o = a.target;
    r && r(o.response);
  }), e.addEventListener("error", s), e.addEventListener("abort", s), e.addEventListener("timeout", s);
}
const yt = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  const s = XMLHttpRequest.prototype.open, a = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(o, c, ...f) {
    let l;
    typeof c == "string" ? /^http(s):\/\//.test(c) ? l = new URL(c) : c.startsWith("//") ? l = new URL(`${globalThis.location.protocol}${c}`) : (l = new URL(globalThis.location.href), l.pathname = c) : l = c, Ot(this, {
      method: o,
      onError: n,
      onBefore: i,
      onAfter: r
    }), s.call(this, o, c, ...f), this.setRequestHeader(
      "sw8",
      De({
        appId: e,
        herf: l.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(o) {
    this.body = o, a.call(this, o);
  }, XMLHttpRequest;
};
var C = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(C || {}), A = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(A || {}), I = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(I || {}), H = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(H || {}), p = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(p || {}), m = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(m || {}), d = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(d || {}), u = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(u || {}), g = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(g || {}), $ = /* @__PURE__ */ ((e) => (e.fetch = "fetch", e.xhr = "xhr", e.beacon = "beacon", e.img = "img", e))($ || {});
let S;
const xt = (e) => {
  if (!e.appId) {
    console.error(new Error("appId is required"));
    return;
  }
  return S && S.appId === e.appId || (S = te.init(e), e.debug && console.log("instance: ", S)), S;
};
globalThis.$traceInit = xt;
export {
  xt as init
};
