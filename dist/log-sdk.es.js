var J, C, F, he, q, ge = -1, y = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (ge = t.timeStamp, e(t));
  }, !0);
}, Q = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, k = function() {
  var e = Q();
  return e && e.activationStart || 0;
}, E = function(e, t) {
  var n = Q(), i = "navigate";
  return ge >= 0 ? i = "back-forward-cache" : n && (document.prerendering || k() > 0 ? i = "prerender" : document.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: i };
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
  var r, a;
  return function(s) {
    t.value >= 0 && (s || i) && ((a = t.value - (r || 0)) || r === void 0) && (r = t.value, t.delta = a, t.rating = function(o, c) {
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
}, W = function(e) {
  document.visibilityState === "hidden" && P > -1 && (P = e.type === "visibilitychange" ? e.timeStamp : 0, Ne());
}, te = function() {
  addEventListener("visibilitychange", W, !0), addEventListener("prerenderingchange", W, !0);
}, Ne = function() {
  removeEventListener("visibilitychange", W, !0), removeEventListener("prerenderingchange", W, !0);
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
}, ne = [1800, 3e3], pe = function(e, t) {
  t = t || {}, H(function() {
    var n, i = z(), r = E("FCP"), a = S("paint", function(s) {
      s.forEach(function(o) {
        o.name === "first-contentful-paint" && (a.disconnect(), o.startTime < i.firstHiddenTime && (r.value = Math.max(o.startTime - k(), 0), r.entries.push(o), n(!0)));
      });
    });
    a && (n = R(e, r, ne, t.reportAllChanges), y(function(s) {
      r = E("FCP"), n = R(e, r, ne, t.reportAllChanges), X(function() {
        r.value = performance.now() - s.timeStamp, n(!0);
      });
    }));
  });
}, re = [0.1, 0.25], Le = function(e, t) {
  t = t || {}, pe(K(function() {
    var n, i = E("CLS", 0), r = 0, a = [], s = function(c) {
      c.forEach(function(d) {
        if (!d.hadRecentInput) {
          var l = a[0], $ = a[a.length - 1];
          r && d.startTime - $.startTime < 1e3 && d.startTime - l.startTime < 5e3 ? (r += d.value, a.push(d)) : (r = d.value, a = [d]);
        }
      }), r > i.value && (i.value = r, i.entries = a, n());
    }, o = S("layout-shift", s);
    o && (n = R(e, i, re, t.reportAllChanges), M(function() {
      s(o.takeRecords()), n(!0);
    }), y(function() {
      r = 0, i = E("CLS", 0), n = R(e, i, re, t.reportAllChanges), X(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, me = 0, G = 1 / 0, _ = 0, Pe = function(e) {
  e.forEach(function(t) {
    t.interactionId && (G = Math.min(G, t.interactionId), _ = Math.max(_, t.interactionId), me = _ ? (_ - G) / 7 + 1 : 0);
  });
}, Ee = function() {
  return J ? me : performance.interactionCount || 0;
}, Se = function() {
  "interactionCount" in performance || J || (J = S("event", Pe, { type: "event", buffered: !0, durationThreshold: 0 }));
}, v = [], V = /* @__PURE__ */ new Map(), Re = 0, we = function() {
  var e = Math.min(v.length - 1, Math.floor((Ee() - Re) / 50));
  return v[e];
}, Ae = [], Ue = function(e) {
  if (Ae.forEach(function(r) {
    return r(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = v[v.length - 1], n = V.get(e.interactionId);
    if (n || v.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var i = { id: e.interactionId, latency: e.duration, entries: [e] };
        V.set(i.id, i), v.push(i);
      }
      v.sort(function(r, a) {
        return a.latency - r.latency;
      }), v.length > 10 && v.splice(10).forEach(function(r) {
        return V.delete(r.id);
      });
    }
  }
}, be = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = K(e), document.visibilityState === "hidden" ? e() : (n = t(e), M(e)), n;
}, ie = [200, 500], De = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, H(function() {
    var n;
    Se();
    var i, r = E("INP"), a = function(o) {
      be(function() {
        o.forEach(Ue);
        var c = we();
        c && c.latency !== r.value && (r.value = c.latency, r.entries = c.entries, i());
      });
    }, s = S("event", a, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    i = R(e, r, ie, t.reportAllChanges), s && (s.observe({ type: "first-input", buffered: !0 }), M(function() {
      a(s.takeRecords()), i(!0);
    }), y(function() {
      Re = Ee(), v.length = 0, V.clear(), r = E("INP"), i = R(e, r, ie, t.reportAllChanges);
    }));
  }));
}, oe = [2500, 4e3], j = {}, Fe = function(e, t) {
  t = t || {}, H(function() {
    var n, i = z(), r = E("LCP"), a = function(c) {
      t.reportAllChanges || (c = c.slice(-1)), c.forEach(function(d) {
        d.startTime < i.firstHiddenTime && (r.value = Math.max(d.startTime - k(), 0), r.entries = [d], n());
      });
    }, s = S("largest-contentful-paint", a);
    if (s) {
      n = R(e, r, oe, t.reportAllChanges);
      var o = K(function() {
        j[r.id] || (a(s.takeRecords()), s.disconnect(), j[r.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(c) {
        addEventListener(c, function() {
          return be(o);
        }, !0);
      }), M(o), y(function(c) {
        r = E("LCP"), n = R(e, r, oe, t.reportAllChanges), X(function() {
          r.value = performance.now() - c.timeStamp, j[r.id] = !0, n(!0);
        });
      });
    }
  });
}, se = [800, 1800], Me = function e(t) {
  document.prerendering ? H(function() {
    return e(t);
  }) : document.readyState !== "complete" ? addEventListener("load", function() {
    return e(t);
  }, !0) : setTimeout(t, 0);
}, He = function(e, t) {
  t = t || {};
  var n = E("TTFB"), i = R(e, n, se, t.reportAllChanges);
  Me(function() {
    var r = Q();
    r && (n.value = Math.max(r.responseStart - k(), 0), n.entries = [r], i(!0), y(function() {
      n = E("TTFB", 0), (i = R(e, n, se, t.reportAllChanges))(!0);
    }));
  });
}, w = { passive: !0, capture: !0 }, $e = /* @__PURE__ */ new Date(), ae = function(e, t) {
  C || (C = t, F = e, he = /* @__PURE__ */ new Date(), Te(removeEventListener), ve());
}, ve = function() {
  if (F >= 0 && F < he - $e) {
    var e = { entryType: "first-input", name: C.type, target: C.target, cancelable: C.cancelable, startTime: C.timeStamp, processingStart: C.timeStamp + F };
    q.forEach(function(t) {
      t(e);
    }), q = [];
  }
}, _e = function(e) {
  if (e.cancelable) {
    var t = (e.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - e.timeStamp;
    e.type == "pointerdown" ? function(n, i) {
      var r = function() {
        ae(n, i), s();
      }, a = function() {
        s();
      }, s = function() {
        removeEventListener("pointerup", r, w), removeEventListener("pointercancel", a, w);
      };
      addEventListener("pointerup", r, w), addEventListener("pointercancel", a, w);
    }(t, e) : ae(t, e);
  }
}, Te = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, _e, w);
  });
}, ce = [100, 300], Ve = function(e, t) {
  t = t || {}, H(function() {
    var n, i = z(), r = E("FID"), a = function(c) {
      c.startTime < i.firstHiddenTime && (r.value = c.processingStart - c.startTime, r.entries.push(c), n(!0));
    }, s = function(c) {
      c.forEach(a);
    }, o = S("first-input", s);
    n = R(e, r, ce, t.reportAllChanges), o && (M(K(function() {
      s(o.takeRecords()), o.disconnect();
    })), y(function() {
      var c;
      r = E("FID"), n = R(e, r, ce, t.reportAllChanges), q = [], F = -1, C = null, Te(addEventListener), c = a, q.push(c), ve();
    }));
  });
};
const qe = ["FCP", "TTFB", "LCP", "CLS", "FID", "INP"], We = (e, t) => +(Math.round(+(e + "e" + t)) + "e-" + t);
function Be(e) {
  const t = qe.includes(e.name);
  return {
    [e.name]: t ? We(e.value, e.name === "CLS" ? 4 : 0) : e.value,
    [`${e.name}Rating`]: e.rating
  };
}
const ke = (e) => {
  Fe(e), Ve(e), Le(e), He(e), De(e), pe(e);
};
function Ke() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function Ge(...e) {
  let t = "log-sdk", [n, i] = e;
  typeof n == "object" && (t = n.content || t, i = n);
  const r = document.createElement("canvas"), a = r.getContext("2d");
  if (!a) return;
  a.textBaseline = (i == null ? void 0 : i.textBaseline) ?? "top", a.font = (i == null ? void 0 : i.font) ?? "14px 'Arial'", a.fillStyle = (i == null ? void 0 : i.reactStyle) ?? "#f60", a.fillRect(10, 10, 100, 20), a.fillStyle = (i == null ? void 0 : i.contentStyle) ?? "#069", a.fillText(t, 2, 15);
  const s = r.toDataURL().replace("data:image/png;base64,", ""), o = globalThis.atob(s);
  return je(o.slice(-16, -12));
}
const je = (e) => {
  let t = "", n = null;
  e += "";
  for (let i = 0, r = e.length; i < r; i++)
    n = e.charCodeAt(i).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
}, Y = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const ue = typeof TextEncoder == "function" ? new TextEncoder() : void 0, Je = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", A = Array.prototype.slice.call(Je);
((e) => {
  let t = {};
  return e.forEach((n, i) => t[n] = i), t;
})(A);
const b = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const Qe = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), Xe = (e) => {
  let t, n, i, r, a = "";
  const s = e.length % 3;
  for (let o = 0; o < e.length; ) {
    if ((n = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | i << 8 | r, a += A[t >> 18 & 63] + A[t >> 12 & 63] + A[t >> 6 & 63] + A[t & 63];
  }
  return s ? a.slice(0, s - 3) + "===".substring(s) : a;
}, Ie = typeof btoa == "function" ? (e) => btoa(e) : Y ? (e) => Buffer.from(e, "binary").toString("base64") : Xe, ze = Y ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let i = 0, r = e.length; i < r; i += 4096)
    n.push(b.apply(null, e.subarray(i, i + 4096)));
  return Ie(n.join(""));
}, Ye = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? b(192 | t >>> 6) + b(128 | t & 63) : b(224 | t >>> 12 & 15) + b(128 | t >>> 6 & 63) + b(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return b(240 | t >>> 18 & 7) + b(128 | t >>> 12 & 63) + b(128 | t >>> 6 & 63) + b(128 | t & 63);
  }
}, Ze = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, et = (e) => e.replace(Ze, Ye), de = Y ? (e) => Buffer.from(e, "utf8").toString("base64") : ue ? (e) => ze(ue.encode(e)) : (e) => Ie(et(e)), O = (e, t = !1) => t ? Qe(de(e)) : de(e);
function le(e, t) {
  return new Promise((n, i) => {
    const r = e.indexOf("?") === -1 ? "?" : "&", a = O(Ce(t)), s = `${e}${r}data=${encodeURIComponent(a)}`;
    let o = new Image();
    o.src = s, o.onload = function() {
      console.log("Tracking data sent successfully!"), n(), o = null;
    }, o.onerror = function(c) {
      console.error("Failed to send tracking data."), i(c), o = null;
    };
  });
}
function tt(e, t) {
  if (!(typeof navigator > "u"))
    return navigator.sendBeacon && navigator.sendBeacon(e, JSON.stringify(t)), Promise.resolve();
}
function nt(e, t) {
  return new Promise((n, i) => {
    const r = new XMLHttpRequest();
    r.open("post", e), r.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), r.withCredentials = !0, r.send(Ce(t)), r.addEventListener("load", (a) => {
      const s = a.target;
      if (!(s.status >= 200 && s.status < 300))
        return i(a);
      n();
    });
  });
}
function rt(e, t) {
  return fetch(e, {
    method: "POST",
    body: JSON.stringify(t),
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    credentials: "include"
  });
}
const h = () => Date.now(), it = (e) => e instanceof HTMLScriptElement || e instanceof HTMLLinkElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLAudioElement;
function N(e) {
  let t = 0;
  if (e.length === 0) return t;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    t = (t << 5) - t + i, t |= 0;
  }
  return t;
}
function ot(e) {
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
function st(e) {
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
function at(e) {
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
function ct(e) {
  let t = I.info;
  return (e.LCPRating === g.POOR || e.FIDRating === g.POOR || e.FCPRating === g.POOR || e.TTFBRating === g.POOR || e.CLSRating === g.POOR || e.INPRating === g.POOR) && (t = I.error), (e.LCPRating === g.NEEDS_IMPROVEMENT || e.CLSRating === g.NEEDS_IMPROVEMENT || e.FCPRating === g.NEEDS_IMPROVEMENT || e.FIDRating === g.NEEDS_IMPROVEMENT || e.INPRating === g.NEEDS_IMPROVEMENT || e.TTFBRating === g.NEEDS_IMPROVEMENT) && (t = I.warn), t;
}
function ut(e) {
  switch (e) {
    case f.High:
    case f.Critical:
    case f.Error:
      return I.error;
    case f.Warning:
      return I.warn;
    case f.Debug:
    case f.Low:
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
          level: f.Critical,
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
        level: f.Normal,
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
        level: f.Normal,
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
function Ce(e) {
  const t = /* @__PURE__ */ new Set(), n = JSON.stringify(e, function(i, r) {
    return t.has(r) ? "" : (typeof r == "object" && t.add(r), r);
  });
  return t.clear(), n;
}
function Oe({ appId: e, herf: t, pagePath: n }) {
  const i = B(), r = B(), a = "v1.0.0", s = 1, o = String(O(i)), c = String(O(r)), d = 1, l = String(O(e)), $ = String(O(a)), ye = String(O(n)), xe = String(O(t));
  return `${s}-${o}-${c}-${d}-${l}-${$}-${ye}-${xe}`;
}
function dt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e) ? L.MOBILE : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) && !/Mobile/i.test(e) ? L.PC : /Version\/[\d\.]+.*Chrome/.test(e) ? L.WEBVIEW : /miniProgram/i.test(e) ? L.MINI_PROGRAM : L.UNKNOWN;
}
function lt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Android/i.test(e) ? U.ANDROID_H5 : /iPhone|iPad|iPod/i.test(e) ? U.IOS_H5 : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) ? U.BROWSER_H5 : U.PC_H5;
}
class Z {
  constructor(t) {
    this.sendTimer = 1e3, this.perfData = {
      id: ""
    }, this.dsn = "", this.queue = [], this.resources = [], this.userInfo = {}, this.sendType = D.img, this.debug = !1, this.breadcrumb = [], this.userAgent = navigator == null ? void 0 : navigator.userAgent, this.browserType = dt(), this.clientType = lt(), this.fpId = "", this.appId = "", this.pageId = "", this.maxBreadcrumbs = 10, this.debug = !!t.debug, this.maxBreadcrumbs = t.maxBreadcrumbs || 10, this.pageId = B(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.fpId = Ge("TraceCourse"), this.perfData = {
      id: Ke()
    }, this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((i) => {
        this.debug && console.debug(`name    : ${i.name}`), this.debug && console.debug(`type    : ${i.entryType}`), this.debug && console.debug(`duration: ${i.duration}`), i.entryType === "resource" && this.handleObserverResource(i);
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
          type: ot(t.type),
          category: st(t.type),
          message: t.message,
          time: h()
        },
        t
      )
    ), this.debug && console.debug(`log: ${JSON.stringify(t)}`), this.send(this.setTraceData(t));
  }
  send(t) {
    switch (this.sendType) {
      case D.beacon:
        return tt(this.dsn, t);
      case D.fetch:
        return rt(this.dsn, t);
      case D.xhr:
        return nt(this.dsn, t);
      default:
        return le(this.dsn, t);
    }
  }
  setTraceData(t) {
    var o, c, d, l;
    let n = T.CONSOLE, i = I.debug, r, a;
    t.dataId && (n = at(t.type), i = ut(t.level), r = t), t.id && (n = T.PERF, i = ct(t), a = t);
    const s = {
      type: n,
      level: i,
      createdAt: h(),
      updatedAt: h(),
      data: r,
      perf: a,
      breadcrumbs: this.breadcrumb,
      traceId: B(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      uid: (o = this.userInfo) == null ? void 0 : o.uid,
      userName: (c = this.userInfo) == null ? void 0 : c.userName,
      email: (d = this.userInfo) == null ? void 0 : d.email,
      phone: (l = this.userInfo) == null ? void 0 : l.phone,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", s), s;
  }
  saveError(t) {
    const n = t.target || t.srcElement, i = it(n);
    let r, a;
    if (!i)
      r = {
        dataId: -1,
        name: "script-error",
        level: f.Error,
        message: t.message,
        time: h(),
        type: u.JAVASCRIPT,
        stack: t.error.stack
      }, a = {
        name: t.error.name,
        type: m.CODE_ERROR,
        category: p.Exception,
        level: f.Error,
        message: t.message,
        stack: t.error.stack,
        time: h()
      };
    else {
      const s = n.nodeName, o = n.getAttribute("src") || n.getAttribute("href");
      r = {
        dataId: N(`${s}${t.message}${o}`),
        name: "resource-load-error",
        level: f.Error,
        message: t.message,
        time: h(),
        type: u.RESOURCE
      }, a = {
        name: r.name,
        type: m.RESOURCE,
        category: p.Exception,
        level: f.Warning,
        message: t.message,
        time: h()
      };
    }
    this.resources.push(r), this.breadcrumb.push(a), this.pushTraceQueue(this.setTraceData(r));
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
    let n = f.Info;
    if (t.duration > 1e3 && t.duration < 1500 ? n = f.Warning : t.duration > 1500 && (n = f.Error), t.duration > 1e3) {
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
      this.perfData = { ...this.perfData, ...Be(r) };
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
      this.debug && console.log("[queue]: ", this.queue), le(this.dsn, t), this.debug && console.log("[data]: ", t);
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
      let a = "";
      for (let c = r.length - 1; c >= 0; c--)
        a += r[c] + (c > 0 ? ">" : "");
      const s = {
        name: "click",
        level: f.Normal,
        type: m.CLICK,
        category: p.User,
        message: a,
        time: h()
      };
      t == null || t(s), this.saveBreadcrumb(s);
    });
  }
  // 普通日志
  info(t, n) {
    this.log({
      name: "customer-info",
      type: u.LOG,
      level: f.Info,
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
      level: f.Warning,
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
      level: f.Error,
      message: t,
      time: h(),
      dataId: N(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 初始化 SDK
  static init(t) {
    const n = new Z(t);
    n.observer.observe({
      entryTypes: ["resource"]
    }), globalThis.$trace = n, globalThis.fetch = ht(fe(n, "fetch")), globalThis.XMLHttpRequest = pt(fe(n, "xhr")), ke(
      n.createPerfReport({
        perfOnSend: t.perfOnSend,
        perfBeforeSend: t.perfBeforeSend
      })
    );
    function i() {
      return new Promise((r, a) => {
        var o;
        const s = (o = globalThis.indexedDB) == null ? void 0 : o.open("_LOG_SDK_DATABASE_", 1);
        s.onerror = (c) => {
          a(c);
        }, s.onupgradeneeded = (c) => {
          const d = s.result;
          d.objectStoreNames.contains("logs") || d.createObjectStore("logs", { keyPath: "traceId" }), r(s.result);
        }, s.onsuccess = (c) => {
          r(s.result);
        };
      });
    }
    return globalThis.onbeforeunload && (globalThis.onbeforeunload = async (r) => {
      try {
        const s = (await i()).transaction("logs", "readwrite").objectStore("logs");
        for (const o of n.traceQueue)
          s.add(o);
      } catch (a) {
        console.error(a);
      }
    }), i().then((r) => {
      const a = r.transaction("logs", "readonly").objectStore("logs").getAll();
      a.onsuccess = (s) => {
        const o = s.target.result;
        for (const c of o)
          n.pushTraceQueue(c);
      };
    }), n;
  }
}
const { fetch: ft } = globalThis, ht = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  async function a(...s) {
    let [o, c] = s;
    const d = h();
    let l;
    s[0] instanceof Request ? o = new URL(o.url) : /^http(s):\/\//.test(s[0]) ? o = new URL(s[0]) : s[0].startsWith("//") ? o = new URL(`${globalThis.location.protocol}${s[0]}`) : (o = new URL(globalThis.location.href), o.pathname = s[0]), c || (c = {}), c.headers || (c.headers = {}), c.headers.sw8 = Oe({
      appId: e,
      herf: o.href,
      pagePath: t
    });
    try {
      i && i({ url: o, method: c.method, options: c }), l = await ft(o, c), r && r(l);
    } catch {
    }
    if (l)
      return l.ok && l.status >= 200 && l.status < 300 || n({
        url: o,
        status: l.status,
        statusText: l.statusText,
        method: c.method,
        body: c.body,
        elapsedTime: h() - d
      }), l;
  }
  return a;
};
function gt(e, { method: t, onError: n, onBefore: i, onAfter: r }) {
  const a = (s) => {
    const o = s.target;
    n && n({
      url: o.responseURL,
      status: o.status,
      statusText: o.statusText,
      method: t,
      body: e.body,
      elapsedTime: s.loaded
    });
  };
  e.addEventListener("loadstart", (s) => {
    const o = s.target;
    i && i({
      url: o.responseURL,
      method: o.response.method,
      options: o.getAllResponseHeaders()
    });
  }), e.addEventListener("load", (s) => {
    const o = s.target;
    o.status >= 200 && o.status < 300 || a(s);
  }), e.addEventListener("loadend", (s) => {
    const o = s.target;
    r && r(o.response);
  }), e.addEventListener("error", a), e.addEventListener("abort", a), e.addEventListener("timeout", a);
}
const pt = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  const a = XMLHttpRequest.prototype.open, s = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(o, c, ...d) {
    let l;
    typeof c == "string" ? /^http(s):\/\//.test(c) ? l = new URL(c) : c.startsWith("//") ? l = new URL(`${globalThis.location.protocol}${c}`) : (l = new URL(globalThis.location.href), l.pathname = c) : l = c, gt(this, {
      method: o,
      onError: n,
      onBefore: i,
      onAfter: r
    }), a.call(this, o, c, ...d), this.setRequestHeader(
      "sw8",
      Oe({
        appId: e,
        herf: l.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(o) {
    this.body = o, s.call(this, o);
  }, XMLHttpRequest;
};
var T = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(T || {}), L = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(L || {}), I = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(I || {}), U = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(U || {}), p = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(p || {}), m = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(m || {}), f = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(f || {}), u = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(u || {}), g = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(g || {}), D = /* @__PURE__ */ ((e) => (e.fetch = "fetch", e.xhr = "xhr", e.beacon = "beacon", e.img = "img", e))(D || {});
let x;
const mt = (e) => {
  if (!e.appId) {
    console.error(new Error("appId is required"));
    return;
  }
  return x && x.appId === e.appId || (x = Z.init(e), e.debug && console.log("instance: ", x)), x;
};
globalThis.$traceInit = mt;
export {
  mt as init
};
