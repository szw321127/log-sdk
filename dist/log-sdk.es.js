var J, C, F, ge, W, pe = -1, y = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (pe = t.timeStamp, e(t));
  }, !0);
}, Q = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, k = function() {
  var e = Q();
  return e && e.activationStart || 0;
}, E = function(e, t) {
  var n = Q(), i = "navigate";
  return pe >= 0 ? i = "back-forward-cache" : n && (document.prerendering || k() > 0 ? i = "prerender" : document.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: i };
}, S = function(e, t, n) {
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
}, X = function(e) {
  requestAnimationFrame(function() {
    return requestAnimationFrame(function() {
      return e();
    });
  });
}, M = function(e) {
  document.addEventListener("visibilitychange", function() {
    document.visibilityState === "hidden" && e();
  });
}, K = function(e) {
  var t = !1;
  return function() {
    t || (e(), t = !0);
  };
}, P = -1, ee = function() {
  return document.visibilityState !== "hidden" || document.prerendering ? 1 / 0 : 0;
}, q = function(e) {
  document.visibilityState === "hidden" && P > -1 && (P = e.type === "visibilitychange" ? e.timeStamp : 0, Le());
}, te = function() {
  addEventListener("visibilitychange", q, !0), addEventListener("prerenderingchange", q, !0);
}, Le = function() {
  removeEventListener("visibilitychange", q, !0), removeEventListener("prerenderingchange", q, !0);
}, z = function() {
  return P < 0 && (P = ee(), te(), y(function() {
    setTimeout(function() {
      P = ee(), te();
    }, 0);
  })), { get firstHiddenTime() {
    return P;
  } };
}, H = function(e) {
  document.prerendering ? addEventListener("prerenderingchange", function() {
    return e();
  }, !0) : e();
}, ne = [1800, 3e3], me = function(e, t) {
  t = t || {}, H(function() {
    var n, i = z(), r = E("FCP"), s = S("paint", function(a) {
      a.forEach(function(o) {
        o.name === "first-contentful-paint" && (s.disconnect(), o.startTime < i.firstHiddenTime && (r.value = Math.max(o.startTime - k(), 0), r.entries.push(o), n(!0)));
      });
    });
    s && (n = R(e, r, ne, t.reportAllChanges), y(function(a) {
      r = E("FCP"), n = R(e, r, ne, t.reportAllChanges), X(function() {
        r.value = performance.now() - a.timeStamp, n(!0);
      });
    }));
  });
}, re = [0.1, 0.25], Pe = function(e, t) {
  t = t || {}, me(K(function() {
    var n, i = E("CLS", 0), r = 0, s = [], a = function(c) {
      c.forEach(function(f) {
        if (!f.hadRecentInput) {
          var l = s[0], $ = s[s.length - 1];
          r && f.startTime - $.startTime < 1e3 && f.startTime - l.startTime < 5e3 ? (r += f.value, s.push(f)) : (r = f.value, s = [f]);
        }
      }), r > i.value && (i.value = r, i.entries = s, n());
    }, o = S("layout-shift", a);
    o && (n = R(e, i, re, t.reportAllChanges), M(function() {
      a(o.takeRecords()), n(!0);
    }), y(function() {
      r = 0, i = E("CLS", 0), n = R(e, i, re, t.reportAllChanges), X(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, Ee = 0, j = 1 / 0, _ = 0, Se = function(e) {
  e.forEach(function(t) {
    t.interactionId && (j = Math.min(j, t.interactionId), _ = Math.max(_, t.interactionId), Ee = _ ? (_ - j) / 7 + 1 : 0);
  });
}, Re = function() {
  return J ? Ee : performance.interactionCount || 0;
}, we = function() {
  "interactionCount" in performance || J || (J = S("event", Se, { type: "event", buffered: !0, durationThreshold: 0 }));
}, b = [], V = /* @__PURE__ */ new Map(), ve = 0, Ae = function() {
  var e = Math.min(b.length - 1, Math.floor((Re() - ve) / 50));
  return b[e];
}, Ue = [], De = function(e) {
  if (Ue.forEach(function(r) {
    return r(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = b[b.length - 1], n = V.get(e.interactionId);
    if (n || b.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var i = { id: e.interactionId, latency: e.duration, entries: [e] };
        V.set(i.id, i), b.push(i);
      }
      b.sort(function(r, s) {
        return s.latency - r.latency;
      }), b.length > 10 && b.splice(10).forEach(function(r) {
        return V.delete(r.id);
      });
    }
  }
}, be = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = K(e), document.visibilityState === "hidden" ? e() : (n = t(e), M(e)), n;
}, ie = [200, 500], Fe = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, H(function() {
    var n;
    we();
    var i, r = E("INP"), s = function(o) {
      be(function() {
        o.forEach(De);
        var c = Ae();
        c && c.latency !== r.value && (r.value = c.latency, r.entries = c.entries, i());
      });
    }, a = S("event", s, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    i = R(e, r, ie, t.reportAllChanges), a && (a.observe({ type: "first-input", buffered: !0 }), M(function() {
      s(a.takeRecords()), i(!0);
    }), y(function() {
      ve = Re(), b.length = 0, V.clear(), r = E("INP"), i = R(e, r, ie, t.reportAllChanges);
    }));
  }));
}, oe = [2500, 4e3], G = {}, Me = function(e, t) {
  t = t || {}, H(function() {
    var n, i = z(), r = E("LCP"), s = function(c) {
      t.reportAllChanges || (c = c.slice(-1)), c.forEach(function(f) {
        f.startTime < i.firstHiddenTime && (r.value = Math.max(f.startTime - k(), 0), r.entries = [f], n());
      });
    }, a = S("largest-contentful-paint", s);
    if (a) {
      n = R(e, r, oe, t.reportAllChanges);
      var o = K(function() {
        G[r.id] || (s(a.takeRecords()), a.disconnect(), G[r.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(c) {
        addEventListener(c, function() {
          return be(o);
        }, !0);
      }), M(o), y(function(c) {
        r = E("LCP"), n = R(e, r, oe, t.reportAllChanges), X(function() {
          r.value = performance.now() - c.timeStamp, G[r.id] = !0, n(!0);
        });
      });
    }
  });
}, se = [800, 1800], He = function e(t) {
  document.prerendering ? H(function() {
    return e(t);
  }) : document.readyState !== "complete" ? addEventListener("load", function() {
    return e(t);
  }, !0) : setTimeout(t, 0);
}, $e = function(e, t) {
  t = t || {};
  var n = E("TTFB"), i = R(e, n, se, t.reportAllChanges);
  He(function() {
    var r = Q();
    r && (n.value = Math.max(r.responseStart - k(), 0), n.entries = [r], i(!0), y(function() {
      n = E("TTFB", 0), (i = R(e, n, se, t.reportAllChanges))(!0);
    }));
  });
}, w = { passive: !0, capture: !0 }, _e = /* @__PURE__ */ new Date(), ae = function(e, t) {
  C || (C = t, F = e, ge = /* @__PURE__ */ new Date(), Ie(removeEventListener), Te());
}, Te = function() {
  if (F >= 0 && F < ge - _e) {
    var e = { entryType: "first-input", name: C.type, target: C.target, cancelable: C.cancelable, startTime: C.timeStamp, processingStart: C.timeStamp + F };
    W.forEach(function(t) {
      t(e);
    }), W = [];
  }
}, Ve = function(e) {
  if (e.cancelable) {
    var t = (e.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - e.timeStamp;
    e.type == "pointerdown" ? function(n, i) {
      var r = function() {
        ae(n, i), a();
      }, s = function() {
        a();
      }, a = function() {
        removeEventListener("pointerup", r, w), removeEventListener("pointercancel", s, w);
      };
      addEventListener("pointerup", r, w), addEventListener("pointercancel", s, w);
    }(t, e) : ae(t, e);
  }
}, Ie = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, Ve, w);
  });
}, ce = [100, 300], We = function(e, t) {
  t = t || {}, H(function() {
    var n, i = z(), r = E("FID"), s = function(c) {
      c.startTime < i.firstHiddenTime && (r.value = c.processingStart - c.startTime, r.entries.push(c), n(!0));
    }, a = function(c) {
      c.forEach(s);
    }, o = S("first-input", a);
    n = R(e, r, ce, t.reportAllChanges), o && (M(K(function() {
      a(o.takeRecords()), o.disconnect();
    })), y(function() {
      var c;
      r = E("FID"), n = R(e, r, ce, t.reportAllChanges), W = [], F = -1, C = null, Ie(addEventListener), c = s, W.push(c), Te();
    }));
  });
};
const qe = ["FCP", "TTFB", "LCP", "CLS", "FID", "INP"], Be = (e, t) => +(Math.round(+(e + "e" + t)) + "e-" + t);
function ke(e) {
  const t = qe.includes(e.name);
  return {
    [e.name]: t ? Be(e.value, e.name === "CLS" ? 4 : 0) : e.value,
    [`${e.name}Rating`]: e.rating
  };
}
const Ke = (e) => {
  Me(e), We(e), Pe(e), $e(e), Fe(e), me(e);
};
function je() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function Ge(...e) {
  let t = "log-sdk", [n, i] = e;
  typeof n == "object" && (t = n.content || t, i = n);
  const r = document.createElement("canvas"), s = r.getContext("2d");
  if (!s) return;
  s.textBaseline = (i == null ? void 0 : i.textBaseline) ?? "top", s.font = (i == null ? void 0 : i.font) ?? "14px 'Arial'", s.fillStyle = (i == null ? void 0 : i.reactStyle) ?? "#f60", s.fillRect(10, 10, 100, 20), s.fillStyle = (i == null ? void 0 : i.contentStyle) ?? "#069", s.fillText(t, 2, 15);
  const a = r.toDataURL().replace("data:image/png;base64,", ""), o = globalThis.atob(a);
  return Je(o.slice(-16, -12));
}
const Je = (e) => {
  let t = "", n = null;
  e += "";
  for (let i = 0, r = e.length; i < r; i++)
    n = e.charCodeAt(i).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
}, Y = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const ue = typeof TextEncoder == "function" ? new TextEncoder() : void 0, Qe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", A = Array.prototype.slice.call(Qe);
((e) => {
  let t = {};
  return e.forEach((n, i) => t[n] = i), t;
})(A);
const v = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const Xe = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), ze = (e) => {
  let t, n, i, r, s = "";
  const a = e.length % 3;
  for (let o = 0; o < e.length; ) {
    if ((n = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | i << 8 | r, s += A[t >> 18 & 63] + A[t >> 12 & 63] + A[t >> 6 & 63] + A[t & 63];
  }
  return a ? s.slice(0, a - 3) + "===".substring(a) : s;
}, Ce = typeof btoa == "function" ? (e) => btoa(e) : Y ? (e) => Buffer.from(e, "binary").toString("base64") : ze, Ye = Y ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let i = 0, r = e.length; i < r; i += 4096)
    n.push(v.apply(null, e.subarray(i, i + 4096)));
  return Ce(n.join(""));
}, Ze = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? v(192 | t >>> 6) + v(128 | t & 63) : v(224 | t >>> 12 & 15) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return v(240 | t >>> 18 & 7) + v(128 | t >>> 12 & 63) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  }
}, et = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, tt = (e) => e.replace(et, Ze), le = Y ? (e) => Buffer.from(e, "utf8").toString("base64") : ue ? (e) => Ye(ue.encode(e)) : (e) => Ce(tt(e)), O = (e, t = !1) => t ? Xe(le(e)) : le(e);
function de(e, t) {
  return new Promise((n, i) => {
    const r = e.indexOf("?") === -1 ? "?" : "&", s = O(Oe(t)), a = `${e}${r}data=${encodeURIComponent(s)}`;
    let o = new Image();
    o.src = a, o.onload = function() {
      console.log("Tracking data sent successfully!"), n(), o = null;
    }, o.onerror = function(c) {
      console.error("Failed to send tracking data."), i(c), o = null;
    };
  });
}
function nt(e, t) {
  if (!(typeof navigator > "u"))
    return navigator.sendBeacon && navigator.sendBeacon(e, JSON.stringify(t)), Promise.resolve();
}
function rt(e, t) {
  return new Promise((n, i) => {
    const r = new XMLHttpRequest();
    r.open("post", e), r.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), r.withCredentials = !0, r.send(Oe(t)), r.addEventListener("load", (s) => {
      const a = s.target;
      if (!(a.status >= 200 && a.status < 300))
        return i(s);
      n();
    });
  });
}
function it(e, t) {
  return fetch(e, {
    method: "POST",
    body: JSON.stringify(t),
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    credentials: "include"
  });
}
const h = () => Date.now(), ot = (e) => e instanceof HTMLScriptElement || e instanceof HTMLLinkElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLAudioElement;
function N(e) {
  let t = 0;
  if (e.length === 0) return t;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    t = (t << 5) - t + i, t |= 0;
  }
  return t;
}
function st(e) {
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
function at(e) {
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
function ct(e) {
  switch (e) {
    case u.PROMISE:
    case u.UNKNOWN:
    case u.UNKNOWN_FUNCTION:
    case u.JAVASCRIPT:
      return T.CODE_ERROR;
    case u.REACT:
    case u.VUE:
    case u.ROUTE:
      return T.EVENT;
    case u.PERF:
      return T.PERF;
    case u.HTTP:
      return T.FETCH;
    case u.RESOURCE:
      return T.RESOURCE;
    default:
      return T.CUSTOMER;
  }
}
function ut(e) {
  let t = I.info;
  return (e.LCPRating === g.POOR || e.FIDRating === g.POOR || e.FCPRating === g.POOR || e.TTFBRating === g.POOR || e.CLSRating === g.POOR || e.INPRating === g.POOR) && (t = I.error), (e.LCPRating === g.NEEDS_IMPROVEMENT || e.CLSRating === g.NEEDS_IMPROVEMENT || e.FCPRating === g.NEEDS_IMPROVEMENT || e.FIDRating === g.NEEDS_IMPROVEMENT || e.INPRating === g.NEEDS_IMPROVEMENT || e.TTFBRating === g.NEEDS_IMPROVEMENT) && (t = I.warn), t;
}
function lt(e) {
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
function fe(e, t) {
  return {
    appId: e.appId,
    pagePath: globalThis.location.pathname,
    onError: (n) => {
      e.debug && console.log("[onFetchError] message: ", n);
      const r = {
        ...{
          dataId: N(`${n.url}-${n.method}-${n.status}-${n.statusText}`),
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
function B() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    var t = Math.random() * 16 | 0, n = e == "x" ? t : t & 3 | 8;
    return n.toString(16);
  });
}
function Oe(e) {
  const t = /* @__PURE__ */ new Set(), n = JSON.stringify(e, function(i, r) {
    return t.has(r) ? "" : (typeof r == "object" && t.add(r), r);
  });
  return t.clear(), n;
}
function ye({ appId: e, herf: t, pagePath: n }) {
  const i = B(), r = B(), s = "v1.0.0", a = 1, o = String(O(i)), c = String(O(r)), f = 1, l = String(O(e)), $ = String(O(s)), xe = String(O(n)), Ne = String(O(t));
  return `${a}-${o}-${c}-${f}-${l}-${$}-${xe}-${Ne}`;
}
function dt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e) ? L.MOBILE : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) && !/Mobile/i.test(e) ? L.PC : /Version\/[\d\.]+.*Chrome/.test(e) ? L.WEBVIEW : /miniProgram/i.test(e) ? L.MINI_PROGRAM : L.UNKNOWN;
}
function ft() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Android/i.test(e) ? U.ANDROID_H5 : /iPhone|iPad|iPod/i.test(e) ? U.IOS_H5 : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) ? U.BROWSER_H5 : U.PC_H5;
}
function he() {
  return new Promise((e, t) => {
    var i;
    const n = (i = globalThis.indexedDB) == null ? void 0 : i.open("_LOG_SDK_DATABASE_", 1);
    n.onerror = (r) => {
      t(r);
    }, n.onupgradeneeded = (r) => {
      const s = n.result;
      s.objectStoreNames.contains("logs") || s.createObjectStore("logs", { keyPath: "traceId" }), e(n.result);
    }, n.onsuccess = (r) => {
      e(n.result);
    };
  });
}
class Z {
  constructor(t) {
    this.sendTimer = 1e3, this.perfData = {
      id: ""
    }, this.dsn = "", this.queue = [], this.resources = [], this.userInfo = {}, this.sendType = D.img, this.debug = !1, this.breadcrumb = [], this.userAgent = navigator == null ? void 0 : navigator.userAgent, this.browserType = dt(), this.clientType = ft(), this.fpId = "", this.appId = "", this.pageId = "", this.maxBreadcrumbs = 10, this.debug = !!t.debug, this.maxBreadcrumbs = t.maxBreadcrumbs || 10, this.pageId = B(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.fpId = Ge("TraceCourse"), this.perfData = {
      id: je()
    }, this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((i) => {
        this.debug && console.log(`name    : ${i.name}`), this.debug && console.log(`type    : ${i.entryType}`), this.debug && console.log(`duration: ${i.duration}`), i.entryType === "resource" && this.handleObserverResource(i);
      });
    });
  }
  get traceQueue() {
    return this.queue;
  }
  // 日志打印
  log(t) {
    return this.saveBreadcrumb(
      Object.assign(
        {
          name: "customer-log",
          level: t.level,
          type: st(t.type),
          category: at(t.type),
          message: t.message,
          time: h()
        },
        t
      )
    ), this.debug && console.log(`log: ${JSON.stringify(t)}`), this.send(this.setTraceData(t));
  }
  send(t) {
    switch (this.sendType) {
      case D.beacon:
        return nt(this.dsn, t);
      case D.fetch:
        return it(this.dsn, t);
      case D.xhr:
        return rt(this.dsn, t);
      default:
        return de(this.dsn, t);
    }
  }
  setTraceData(t) {
    var o, c, f, l;
    let n = T.CONSOLE, i = I.debug, r, s;
    t.dataId && (n = ct(t.type), i = lt(t.level), r = t), t.id && (n = T.PERF, i = ut(t), s = t);
    const a = {
      type: n,
      level: i,
      createdAt: h(),
      updatedAt: h(),
      data: r,
      perf: s,
      breadcrumbs: this.breadcrumb,
      traceId: B(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      uid: (o = this.userInfo) == null ? void 0 : o.uid,
      userName: (c = this.userInfo) == null ? void 0 : c.userName,
      email: (f = this.userInfo) == null ? void 0 : f.email,
      phone: (l = this.userInfo) == null ? void 0 : l.phone,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", a), a;
  }
  saveError(t) {
    const n = t.target || t.srcElement, i = ot(n);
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
        dataId: N(`${a}${t.message}${o}`),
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
    this.userInfo = t;
  }
  clearUserInfo() {
    this.userInfo = {};
  }
  clearQueue() {
    this.queue = [];
  }
  handleObserverResource(t) {
    let n = d.Info;
    if (t.duration > 1e3 && t.duration < 1500 ? n = d.Warning : t.duration > 1500 && (n = d.Error), t.duration > 1e3) {
      let i = {
        dataId: N(`${t.entryType}-${t.name}`),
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
      this.perfData = { ...this.perfData, ...ke(r) };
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
      const t = this.queue.shift();
      if (!t) {
        this.debug && console.log("[send queue end]"), clearInterval(this.timerId), this.timerId = void 0;
        return;
      }
      de(this.dsn, t), this.debug && console.log("[data]: ", t);
    }, this.sendTimer));
  }
  pushTraceQueue(t) {
    this.queue.push(t), this.runSendAsync();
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
      dataId: N(`${t}|${n || ""}`),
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
      dataId: N(`${t}|${n || ""}`),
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
      dataId: N(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 初始化 SDK
  static init(t) {
    const n = new Z(t);
    return n.observer.observe({
      entryTypes: ["resource"]
    }), globalThis.$trace = n, globalThis.fetch = gt(fe(n, "fetch")), globalThis.XMLHttpRequest = mt(fe(n, "xhr")), Ke(
      n.createPerfReport({
        perfOnSend: t.perfOnSend,
        perfBeforeSend: t.perfBeforeSend
      })
    ), globalThis.onbeforeunload && (globalThis.onbeforeunload = async (i) => {
      try {
        const s = (await he()).transaction("logs", "readwrite").objectStore("logs");
        for (const a of n.traceQueue)
          s.add(a);
      } catch (r) {
        console.error(r);
      }
    }), he().then((i) => {
      const r = i.transaction("logs", "readwrite");
      r.oncomplete = () => {
        const s = r.objectStore("logs").getAll();
        s.onsuccess = (a) => {
          const o = a.target.result;
          for (const c of o)
            n.pushTraceQueue(c);
          i.transaction("logs", "readwrite").objectStore("logs").clear();
        };
      };
    }), n;
  }
}
const { fetch: ht } = globalThis, gt = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  async function s(...a) {
    let [o, c] = a;
    const f = h();
    let l;
    a[0] instanceof Request ? o = new URL(o.url) : /^http(s):\/\//.test(a[0]) ? o = new URL(a[0]) : a[0].startsWith("//") ? o = new URL(`${globalThis.location.protocol}${a[0]}`) : (o = new URL(globalThis.location.href), o.pathname = a[0]), c || (c = {}), c.headers || (c.headers = {}), c.headers.sw8 = ye({
      appId: e,
      herf: o.href,
      pagePath: t
    });
    try {
      i && i({ url: o, method: c.method, options: c }), l = await ht(o, c), r && r(l);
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
function pt(e, { method: t, onError: n, onBefore: i, onAfter: r }) {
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
const mt = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  const s = XMLHttpRequest.prototype.open, a = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(o, c, ...f) {
    let l;
    typeof c == "string" ? /^http(s):\/\//.test(c) ? l = new URL(c) : c.startsWith("//") ? l = new URL(`${globalThis.location.protocol}${c}`) : (l = new URL(globalThis.location.href), l.pathname = c) : l = c, pt(this, {
      method: o,
      onError: n,
      onBefore: i,
      onAfter: r
    }), s.call(this, o, c, ...f), this.setRequestHeader(
      "sw8",
      ye({
        appId: e,
        herf: l.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(o) {
    this.body = o, a.call(this, o);
  }, XMLHttpRequest;
};
var T = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(T || {}), L = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(L || {}), I = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(I || {}), U = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(U || {}), p = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(p || {}), m = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(m || {}), d = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(d || {}), u = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(u || {}), g = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(g || {}), D = /* @__PURE__ */ ((e) => (e.fetch = "fetch", e.xhr = "xhr", e.beacon = "beacon", e.img = "img", e))(D || {});
let x;
const Et = (e) => {
  if (!e.appId) {
    console.error(new Error("appId is required"));
    return;
  }
  return x && x.appId === e.appId || (x = Z.init(e), e.debug && console.log("instance: ", x)), x;
};
globalThis.$traceInit = Et;
export {
  Et as init
};
