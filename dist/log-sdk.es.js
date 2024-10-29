var J, O, M, fe, V, he = -1, x = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (he = t.timeStamp, e(t));
  }, !0);
}, X = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, k = function() {
  var e = X();
  return e && e.activationStart || 0;
}, E = function(e, t) {
  var n = X(), i = "navigate";
  return he >= 0 ? i = "back-forward-cache" : n && (document.prerendering || k() > 0 ? i = "prerender" : document.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: i };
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
    t.value >= 0 && (a || i) && ((s = t.value - (r || 0)) || r === void 0) && (r = t.value, t.delta = s, t.rating = function(o, u) {
      return o > u[1] ? "poor" : o > u[0] ? "needs-improvement" : "good";
    }(t.value, n), e(t));
  };
}, j = function(e) {
  requestAnimationFrame(function() {
    return requestAnimationFrame(function() {
      return e();
    });
  });
}, F = function(e) {
  document.addEventListener("visibilitychange", function() {
    document.visibilityState === "hidden" && e();
  });
}, K = function(e) {
  var t = !1;
  return function() {
    t || (e(), t = !0);
  };
}, P = -1, Z = function() {
  return document.visibilityState !== "hidden" || document.prerendering ? 1 / 0 : 0;
}, W = function(e) {
  document.visibilityState === "hidden" && P > -1 && (P = e.type === "visibilitychange" ? e.timeStamp : 0, xe());
}, ee = function() {
  addEventListener("visibilitychange", W, !0), addEventListener("prerenderingchange", W, !0);
}, xe = function() {
  removeEventListener("visibilitychange", W, !0), removeEventListener("prerenderingchange", W, !0);
}, Q = function() {
  return P < 0 && (P = Z(), ee(), x(function() {
    setTimeout(function() {
      P = Z(), ee();
    }, 0);
  })), { get firstHiddenTime() {
    return P;
  } };
}, D = function(e) {
  document.prerendering ? addEventListener("prerenderingchange", function() {
    return e();
  }, !0) : e();
}, te = [1800, 3e3], pe = function(e, t) {
  t = t || {}, D(function() {
    var n, i = Q(), r = E("FCP"), s = S("paint", function(a) {
      a.forEach(function(o) {
        o.name === "first-contentful-paint" && (s.disconnect(), o.startTime < i.firstHiddenTime && (r.value = Math.max(o.startTime - k(), 0), r.entries.push(o), n(!0)));
      });
    });
    s && (n = R(e, r, te, t.reportAllChanges), x(function(a) {
      r = E("FCP"), n = R(e, r, te, t.reportAllChanges), j(function() {
        r.value = performance.now() - a.timeStamp, n(!0);
      });
    }));
  });
}, ne = [0.1, 0.25], ye = function(e, t) {
  t = t || {}, pe(K(function() {
    var n, i = E("CLS", 0), r = 0, s = [], a = function(u) {
      u.forEach(function(f) {
        if (!f.hadRecentInput) {
          var l = s[0], H = s[s.length - 1];
          r && f.startTime - H.startTime < 1e3 && f.startTime - l.startTime < 5e3 ? (r += f.value, s.push(f)) : (r = f.value, s = [f]);
        }
      }), r > i.value && (i.value = r, i.entries = s, n());
    }, o = S("layout-shift", a);
    o && (n = R(e, i, ne, t.reportAllChanges), F(function() {
      a(o.takeRecords()), n(!0);
    }), x(function() {
      r = 0, i = E("CLS", 0), n = R(e, i, ne, t.reportAllChanges), j(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, ge = 0, B = 1 / 0, $ = 0, Ne = function(e) {
  e.forEach(function(t) {
    t.interactionId && (B = Math.min(B, t.interactionId), $ = Math.max($, t.interactionId), ge = $ ? ($ - B) / 7 + 1 : 0);
  });
}, me = function() {
  return J ? ge : performance.interactionCount || 0;
}, Le = function() {
  "interactionCount" in performance || J || (J = S("event", Ne, { type: "event", buffered: !0, durationThreshold: 0 }));
}, b = [], _ = /* @__PURE__ */ new Map(), Ee = 0, Pe = function() {
  var e = Math.min(b.length - 1, Math.floor((me() - Ee) / 50));
  return b[e];
}, Se = [], Ae = function(e) {
  if (Se.forEach(function(r) {
    return r(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = b[b.length - 1], n = _.get(e.interactionId);
    if (n || b.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var i = { id: e.interactionId, latency: e.duration, entries: [e] };
        _.set(i.id, i), b.push(i);
      }
      b.sort(function(r, s) {
        return s.latency - r.latency;
      }), b.length > 10 && b.splice(10).forEach(function(r) {
        return _.delete(r.id);
      });
    }
  }
}, Re = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = K(e), document.visibilityState === "hidden" ? e() : (n = t(e), F(e)), n;
}, re = [200, 500], Ue = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, D(function() {
    var n;
    Le();
    var i, r = E("INP"), s = function(o) {
      Re(function() {
        o.forEach(Ae);
        var u = Pe();
        u && u.latency !== r.value && (r.value = u.latency, r.entries = u.entries, i());
      });
    }, a = S("event", s, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    i = R(e, r, re, t.reportAllChanges), a && (a.observe({ type: "first-input", buffered: !0 }), F(function() {
      s(a.takeRecords()), i(!0);
    }), x(function() {
      Ee = me(), b.length = 0, _.clear(), r = E("INP"), i = R(e, r, re, t.reportAllChanges);
    }));
  }));
}, ie = [2500, 4e3], G = {}, we = function(e, t) {
  t = t || {}, D(function() {
    var n, i = Q(), r = E("LCP"), s = function(u) {
      t.reportAllChanges || (u = u.slice(-1)), u.forEach(function(f) {
        f.startTime < i.firstHiddenTime && (r.value = Math.max(f.startTime - k(), 0), r.entries = [f], n());
      });
    }, a = S("largest-contentful-paint", s);
    if (a) {
      n = R(e, r, ie, t.reportAllChanges);
      var o = K(function() {
        G[r.id] || (s(a.takeRecords()), a.disconnect(), G[r.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(u) {
        addEventListener(u, function() {
          return Re(o);
        }, !0);
      }), F(o), x(function(u) {
        r = E("LCP"), n = R(e, r, ie, t.reportAllChanges), j(function() {
          r.value = performance.now() - u.timeStamp, G[r.id] = !0, n(!0);
        });
      });
    }
  });
}, oe = [800, 1800], Me = function e(t) {
  document.prerendering ? D(function() {
    return e(t);
  }) : document.readyState !== "complete" ? addEventListener("load", function() {
    return e(t);
  }, !0) : setTimeout(t, 0);
}, Fe = function(e, t) {
  t = t || {};
  var n = E("TTFB"), i = R(e, n, oe, t.reportAllChanges);
  Me(function() {
    var r = X();
    r && (n.value = Math.max(r.responseStart - k(), 0), n.entries = [r], i(!0), x(function() {
      n = E("TTFB", 0), (i = R(e, n, oe, t.reportAllChanges))(!0);
    }));
  });
}, A = { passive: !0, capture: !0 }, De = /* @__PURE__ */ new Date(), se = function(e, t) {
  O || (O = t, M = e, fe = /* @__PURE__ */ new Date(), be(removeEventListener), ve());
}, ve = function() {
  if (M >= 0 && M < fe - De) {
    var e = { entryType: "first-input", name: O.type, target: O.target, cancelable: O.cancelable, startTime: O.timeStamp, processingStart: O.timeStamp + M };
    V.forEach(function(t) {
      t(e);
    }), V = [];
  }
}, He = function(e) {
  if (e.cancelable) {
    var t = (e.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - e.timeStamp;
    e.type == "pointerdown" ? function(n, i) {
      var r = function() {
        se(n, i), a();
      }, s = function() {
        a();
      }, a = function() {
        removeEventListener("pointerup", r, A), removeEventListener("pointercancel", s, A);
      };
      addEventListener("pointerup", r, A), addEventListener("pointercancel", s, A);
    }(t, e) : se(t, e);
  }
}, be = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, He, A);
  });
}, ae = [100, 300], $e = function(e, t) {
  t = t || {}, D(function() {
    var n, i = Q(), r = E("FID"), s = function(u) {
      u.startTime < i.firstHiddenTime && (r.value = u.processingStart - u.startTime, r.entries.push(u), n(!0));
    }, a = function(u) {
      u.forEach(s);
    }, o = S("first-input", a);
    n = R(e, r, ae, t.reportAllChanges), o && (F(K(function() {
      a(o.takeRecords()), o.disconnect();
    })), x(function() {
      var u;
      r = E("FID"), n = R(e, r, ae, t.reportAllChanges), V = [], M = -1, O = null, be(addEventListener), u = s, V.push(u), ve();
    }));
  });
};
const _e = ["FCP", "TTFB", "LCP", "CLS", "FID", "INP"], Ve = (e, t) => +(Math.round(+(e + "e" + t)) + "e-" + t);
function We(e) {
  const t = _e.includes(e.name);
  return {
    [e.name]: t ? Ve(e.value, e.name === "CLS" ? 4 : 0) : e.value,
    [`${e.name}Rating`]: e.rating
  };
}
const qe = (e) => {
  we(e), $e(e), ye(e), Fe(e), Ue(e), pe(e);
};
function ke() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function Ke(...e) {
  let t = "log-sdk", [n, i] = e;
  typeof n == "object" && (t = n.content || t, i = n);
  const r = document.createElement("canvas"), s = r.getContext("2d");
  if (!s) return;
  s.textBaseline = (i == null ? void 0 : i.textBaseline) ?? "top", s.font = (i == null ? void 0 : i.font) ?? "14px 'Arial'", s.fillStyle = (i == null ? void 0 : i.reactStyle) ?? "#f60", s.fillRect(10, 10, 100, 20), s.fillStyle = (i == null ? void 0 : i.contentStyle) ?? "#069", s.fillText(t, 2, 15);
  const a = r.toDataURL().replace("data:image/png;base64,", ""), o = globalThis.atob(a);
  return Be(o.slice(-16, -12));
}
const Be = (e) => {
  let t = "", n = null;
  e += "";
  for (let i = 0, r = e.length; i < r; i++)
    n = e.charCodeAt(i).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
}, z = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const ue = typeof TextEncoder == "function" ? new TextEncoder() : void 0, Ge = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", U = Array.prototype.slice.call(Ge);
((e) => {
  let t = {};
  return e.forEach((n, i) => t[n] = i), t;
})(U);
const v = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const Je = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), Xe = (e) => {
  let t, n, i, r, s = "";
  const a = e.length % 3;
  for (let o = 0; o < e.length; ) {
    if ((n = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | i << 8 | r, s += U[t >> 18 & 63] + U[t >> 12 & 63] + U[t >> 6 & 63] + U[t & 63];
  }
  return a ? s.slice(0, a - 3) + "===".substring(a) : s;
}, Ie = typeof btoa == "function" ? (e) => btoa(e) : z ? (e) => Buffer.from(e, "binary").toString("base64") : Xe, je = z ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let i = 0, r = e.length; i < r; i += 4096)
    n.push(v.apply(null, e.subarray(i, i + 4096)));
  return Ie(n.join(""));
}, Qe = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? v(192 | t >>> 6) + v(128 | t & 63) : v(224 | t >>> 12 & 15) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return v(240 | t >>> 18 & 7) + v(128 | t >>> 12 & 63) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  }
}, ze = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, Ye = (e) => e.replace(ze, Qe), ce = z ? (e) => Buffer.from(e, "utf8").toString("base64") : ue ? (e) => je(ue.encode(e)) : (e) => Ie(Ye(e)), T = (e, t = !1) => t ? Je(ce(e)) : ce(e);
function le(e, t) {
  return new Promise((n, i) => {
    const r = e.indexOf("?") === -1 ? "?" : "&", s = `${e}${r}data=${T(ot(t))}`;
    let a = new Image();
    a.src = s, a.onload = function() {
      console.log("Tracking data sent successfully!"), n(), a = null;
    }, a.onerror = function(o) {
      console.error("Failed to send tracking data."), i(o), a = null;
    };
  });
}
const h = () => Date.now(), Ze = (e) => e instanceof HTMLScriptElement || e instanceof HTMLLinkElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLAudioElement;
function N(e) {
  let t = 0;
  if (e.length === 0) return t;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    t = (t << 5) - t + i, t |= 0;
  }
  return t;
}
function et(e) {
  switch (e) {
    case c.JAVASCRIPT:
    case c.UNKNOWN:
    case c.UNKNOWN_FUNCTION:
    case c.REACT:
    case c.VUE:
      return m.CODE_ERROR;
    case c.PROMISE:
      return m.UNHANDLEDREJECTION;
    case c.HTTP:
      return m.FETCH;
    case c.PERF:
    case c.LOG:
      return m.CONSOLE;
    case c.RESOURCE:
      return m.RESOURCE;
    case c.ROUTE:
      return m.ROUTE;
    default:
      return m.CUSTOMER;
  }
}
function tt(e) {
  switch (e) {
    case c.JAVASCRIPT:
    case c.UNKNOWN:
    case c.UNKNOWN_FUNCTION:
      return g.Exception;
    case c.REACT:
    case c.VUE:
      return g.Lifecycle;
    case c.PROMISE:
      return g.Exception;
    case c.HTTP:
      return g.Http;
    case c.PERF:
    case c.LOG:
      return g.Debug;
    case c.RESOURCE:
      return g.Http;
    case c.ROUTE:
      return g.Lifecycle;
  }
}
function nt(e) {
  switch (e) {
    case c.PROMISE:
    case c.UNKNOWN:
    case c.UNKNOWN_FUNCTION:
    case c.JAVASCRIPT:
      return I.CODE_ERROR;
    case c.REACT:
    case c.VUE:
    case c.ROUTE:
      return I.EVENT;
    case c.PERF:
      return I.PERF;
    case c.HTTP:
      return I.FETCH;
    case c.RESOURCE:
      return I.RESOURCE;
    default:
      return I.CUSTOMER;
  }
}
function rt(e) {
  let t = C.info;
  return (e.LCPRating === p.POOR || e.FIDRating === p.POOR || e.FCPRating === p.POOR || e.TTFBRating === p.POOR || e.CLSRating === p.POOR || e.INPRating === p.POOR) && (t = C.error), (e.LCPRating === p.NEEDS_IMPROVEMENT || e.CLSRating === p.NEEDS_IMPROVEMENT || e.FCPRating === p.NEEDS_IMPROVEMENT || e.FIDRating === p.NEEDS_IMPROVEMENT || e.INPRating === p.NEEDS_IMPROVEMENT || e.TTFBRating === p.NEEDS_IMPROVEMENT) && (t = C.warn), t;
}
function it(e) {
  switch (e) {
    case d.High:
    case d.Critical:
    case d.Error:
      return C.error;
    case d.Warning:
      return C.warn;
    case d.Debug:
    case d.Low:
      return C.debug;
    default:
      return C.info;
  }
}
function de(e, t) {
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
          type: c.HTTP
        },
        url: n.url,
        status: n.status,
        message: n.statusText,
        method: n.method,
        body: n.body,
        elapsedTime: n.elapsedTime,
        httpType: t
      };
      e.pushTraceQueue(r);
    },
    onBefore: (n) => {
      e.saveBreadcrumb({
        name: t,
        level: d.Normal,
        type: m.FETCH,
        category: g.Http,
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
        category: g.Http,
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
function q() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    var t = Math.random() * 16 | 0, n = e == "x" ? t : t & 3 | 8;
    return n.toString(16);
  });
}
function ot(e) {
  const t = /* @__PURE__ */ new Set(), n = JSON.stringify(e, function(i, r) {
    return t.has(r) ? "" : (typeof r == "object" && t.add(r), r);
  });
  return t.clear(), n;
}
function Ce({ appId: e, herf: t, pagePath: n }) {
  const i = q(), r = q(), s = "v1.0.0", a = 1, o = String(T(i)), u = String(T(r)), f = 1, l = String(T(e)), H = String(T(s)), Oe = String(T(n)), Te = String(T(t));
  return `${a}-${o}-${u}-${f}-${l}-${H}-${Oe}-${Te}`;
}
function st() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e) ? L.MOBILE : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) && !/Mobile/i.test(e) ? L.PC : /Version\/[\d\.]+.*Chrome/.test(e) ? L.WEBVIEW : /miniProgram/i.test(e) ? L.MINI_PROGRAM : L.UNKNOWN;
}
function at() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Android/i.test(e) ? w.ANDROID_H5 : /iPhone|iPad|iPod/i.test(e) ? w.IOS_H5 : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) ? w.BROWSER_H5 : w.PC_H5;
}
class Y {
  constructor(t) {
    this.sendTimer = 1e3, this.queue = [], this.dsn = "", this.perfData = {
      id: ""
    }, this.userAgent = navigator.userAgent, this.browserType = st(), this.clientType = at(), this.fpId = "", this.userInfo = {}, this.pageId = "", this.appId = "", this.debug = !1, this.resources = [], this.breadcrumb = [], this.maxBreadcrumb = 10, this.pageId = q(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.debug = !!t.debug, this.perfData = {
      id: ke()
    }, this.fpId = Ke("TraceCourse"), this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((i) => {
        this.debug && console.debug(`name    : ${i.name}`), this.debug && console.debug(`type    : ${i.entryType}`), this.debug && console.debug(`duration: ${i.duration}`), i.entryType === "resource" && this.handleObserverResource(i);
      });
    });
  }
  get traceQueue() {
    return this.queue;
  }
  handleObserverResource(t) {
    let n = d.Info;
    t.duration > 1e3 && t.duration < 1500 ? n = d.Warning : t.duration > 1500 && (n = d.Error), t.duration > 1e3 && this.resources.push({
      dataId: N(`${t.entryType}-${t.name}`),
      url: t.name,
      name: `${t.entryType}-duration-${t.initiatorType}`,
      type: c.PERF,
      level: n,
      message: `duration:${Math.round(t.duration)}`,
      time: h()
    });
  }
  createPerfReport({
    perfBeforeSend: t,
    perfOnSend: n
  }) {
    const i = (r) => {
      this.perfData = { ...this.perfData, ...We(r) };
    };
    return setTimeout(() => {
      (PerformanceObserver && PerformanceObserver.supportedEntryTypes || []).indexOf("layout-shift") !== -1 ? globalThis.addEventListener(
        "visibilitychange",
        async () => {
          document.visibilityState === "hidden" && (t == null || t(this.perfData), this.debug && console.log("hidden", this.perfData), await this.send(this.perfData), n == null || n());
        },
        { capture: !0, once: !0 }
      ) : globalThis.addEventListener(
        "pagehide",
        async () => {
          t == null || t(this.perfData), this.debug && console.log("pagehide", this.perfData), await this.send(this.perfData), n == null || n();
        },
        { capture: !0, once: !0 }
      );
    }), i;
  }
  runSendAsync() {
    this.timerId || (this.timerId = setInterval(() => {
      const t = this.queue.shift();
      if (!t) {
        clearInterval(this.timerId), this.timerId = void 0;
        return;
      }
      this.debug && console.log("[queue]: ", this.queue), le(this.dsn, t), this.debug && console.log("[data]: ", t);
    }, this.sendTimer));
  }
  send(t) {
    const n = this.setTraceData(t);
    return le(this.dsn, n);
  }
  pushTraceQueue(t) {
    this.queue.push(this.setTraceData(t)), this.runSendAsync();
  }
  clearQueue() {
    this.queue = [];
  }
  saveError(t) {
    const n = t.target || t.srcElement, i = Ze(n);
    let r, s;
    if (!i)
      r = {
        dataId: -1,
        name: "script-error",
        level: d.Error,
        message: t.message,
        time: h(),
        type: c.JAVASCRIPT,
        stack: t.error.stack
      }, s = {
        name: t.error.name,
        type: m.CODE_ERROR,
        category: g.Exception,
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
        type: c.RESOURCE
      }, s = {
        name: r.name,
        type: m.RESOURCE,
        category: g.Exception,
        level: d.Warning,
        message: t.message,
        time: h()
      };
    }
    this.resources.push(r), this.breadcrumb.push(s), this.pushTraceQueue(r);
  }
  saveBreadcrumb(t) {
    this.breadcrumb.push(t), this.breadcrumb.length > this.maxBreadcrumb && this.breadcrumb.shift();
  }
  setTraceData(t) {
    var o, u, f, l;
    let n = I.CONSOLE, i = C.debug, r, s;
    t.dataId && (n = nt(t.type), i = it(t.level), r = t), t.id && (n = I.PERF, i = rt(t), s = t);
    const a = {
      type: n,
      level: i,
      createdAt: h(),
      updatedAt: h(),
      data: r,
      perf: s,
      breadcrumbs: this.breadcrumb,
      traceId: q(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      uid: (o = this.userInfo) == null ? void 0 : o.uid,
      userName: (u = this.userInfo) == null ? void 0 : u.userName,
      email: (f = this.userInfo) == null ? void 0 : f.email,
      phone: (l = this.userInfo) == null ? void 0 : l.phone,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", a), a;
  }
  setUserInfo(t) {
    this.userInfo = t;
  }
  clearUserInfo() {
    this.userInfo = {};
  }
  onGlobalError(t) {
    window.addEventListener("error", (n) => {
      t == null || t(n), this.saveError(n);
    });
  }
  onGlobalClick(t) {
    window.addEventListener("click", (n) => {
      const r = n.target.innerHTML, s = {
        name: "click",
        level: d.Normal,
        type: m.CLICK,
        category: g.User,
        message: r,
        time: h()
      };
      t == null || t(s), this.saveBreadcrumb(s);
    });
  }
  // 日志打印
  log(t) {
    return this.saveBreadcrumb(
      Object.assign(
        {
          name: "customer-log",
          level: t.level,
          type: et(t.type),
          category: tt(t.type),
          message: t.message,
          time: h()
        },
        t
      )
    ), this.debug && console.debug(`log: ${JSON.stringify(t)}`), this.send(t);
  }
  // 普通日志
  info(t, n) {
    this.log({
      name: "customer-info",
      type: c.LOG,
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
      type: c.LOG,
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
      type: c.LOG,
      level: d.Error,
      message: t,
      time: h(),
      dataId: N(`${t}|${n || ""}`),
      tag: n
    });
  }
  static init(t) {
    const n = new Y(t);
    return n.observer.observe({
      entryTypes: ["resource"]
    }), globalThis.$trace = n, globalThis.fetch = ct(de(n, "fetch")), globalThis.XMLHttpRequest = dt(de(n, "xhr")), qe(
      n.createPerfReport({
        perfOnSend: t.perfOnSend,
        perfBeforeSend: t.perfBeforeSend
      })
    ), n;
  }
}
const { fetch: ut } = globalThis, ct = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  async function s(...a) {
    let [o, u] = a;
    const f = h();
    let l;
    a[0] instanceof Request ? o = new URL(o.url) : /^http(s):\/\//.test(a[0]) ? o = new URL(a[0]) : a[0].startsWith("//") ? o = new URL(`${globalThis.location.protocol}${a[0]}`) : (o = new URL(globalThis.location.href), o.pathname = a[0]), u || (u = {}), u.headers || (u.headers = {}), u.headers.sw8 = Ce({
      appId: e,
      herf: o.href,
      pagePath: t
    });
    try {
      i && i({ url: o, method: u.method, options: u }), l = await ut(o, u), r && r(l);
    } catch {
    }
    if (l)
      return l.ok && l.status >= 200 && l.status < 300 || n({
        url: o,
        status: l.status,
        statusText: l.statusText,
        method: u.method,
        body: u.body,
        elapsedTime: h() - f
      }), l;
  }
  return s;
};
function lt(e, { method: t, onError: n, onBefore: i, onAfter: r }) {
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
const dt = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  const s = XMLHttpRequest.prototype.open, a = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(o, u, ...f) {
    let l;
    typeof u == "string" ? /^http(s):\/\//.test(u) ? l = new URL(u) : u.startsWith("//") ? l = new URL(`${globalThis.location.protocol}${u}`) : (l = new URL(globalThis.location.href), l.pathname = u) : l = u, lt(this, {
      method: o,
      onError: n,
      onBefore: i,
      onAfter: r
    }), s.call(this, o, u, ...f), this.setRequestHeader(
      "sw8",
      Ce({
        appId: e,
        herf: l.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(o) {
    this.body = o, a.call(this, o);
  }, XMLHttpRequest;
};
var I = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(I || {}), L = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(L || {}), C = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(C || {}), w = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(w || {}), g = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(g || {}), m = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(m || {}), d = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(d || {}), c = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(c || {}), p = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(p || {});
let y;
const ft = (e) => {
  if (!e.appId) {
    console.error(new Error("appId is required"));
    return;
  }
  return y && y.appId === e.appId || (y = Y.init(e), e.debug && console.log("instance: ", y)), y;
};
globalThis.$traceInit = ft;
export {
  ft as init
};
