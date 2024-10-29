var J, T, M, fe, V, he = -1, x = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (he = t.timeStamp, e(t));
  }, !0);
}, X = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, q = function() {
  var e = X();
  return e && e.activationStart || 0;
}, E = function(e, t) {
  var n = X(), i = "navigate";
  return he >= 0 ? i = "back-forward-cache" : n && (document.prerendering || q() > 0 ? i = "prerender" : document.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: i };
}, P = function(e, t, n) {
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
}, B = function(e) {
  var t = !1;
  return function() {
    t || (e(), t = !0);
  };
}, L = -1, Z = function() {
  return document.visibilityState !== "hidden" || document.prerendering ? 1 / 0 : 0;
}, k = function(e) {
  document.visibilityState === "hidden" && L > -1 && (L = e.type === "visibilitychange" ? e.timeStamp : 0, xe());
}, ee = function() {
  addEventListener("visibilitychange", k, !0), addEventListener("prerenderingchange", k, !0);
}, xe = function() {
  removeEventListener("visibilitychange", k, !0), removeEventListener("prerenderingchange", k, !0);
}, Q = function() {
  return L < 0 && (L = Z(), ee(), x(function() {
    setTimeout(function() {
      L = Z(), ee();
    }, 0);
  })), { get firstHiddenTime() {
    return L;
  } };
}, D = function(e) {
  document.prerendering ? addEventListener("prerenderingchange", function() {
    return e();
  }, !0) : e();
}, te = [1800, 3e3], pe = function(e, t) {
  t = t || {}, D(function() {
    var n, i = Q(), r = E("FCP"), a = P("paint", function(s) {
      s.forEach(function(o) {
        o.name === "first-contentful-paint" && (a.disconnect(), o.startTime < i.firstHiddenTime && (r.value = Math.max(o.startTime - q(), 0), r.entries.push(o), n(!0)));
      });
    });
    a && (n = R(e, r, te, t.reportAllChanges), x(function(s) {
      r = E("FCP"), n = R(e, r, te, t.reportAllChanges), j(function() {
        r.value = performance.now() - s.timeStamp, n(!0);
      });
    }));
  });
}, ne = [0.1, 0.25], ye = function(e, t) {
  t = t || {}, pe(B(function() {
    var n, i = E("CLS", 0), r = 0, a = [], s = function(c) {
      c.forEach(function(f) {
        if (!f.hadRecentInput) {
          var d = a[0], H = a[a.length - 1];
          r && f.startTime - H.startTime < 1e3 && f.startTime - d.startTime < 5e3 ? (r += f.value, a.push(f)) : (r = f.value, a = [f]);
        }
      }), r > i.value && (i.value = r, i.entries = a, n());
    }, o = P("layout-shift", s);
    o && (n = R(e, i, ne, t.reportAllChanges), F(function() {
      s(o.takeRecords()), n(!0);
    }), x(function() {
      r = 0, i = E("CLS", 0), n = R(e, i, ne, t.reportAllChanges), j(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, ge = 0, K = 1 / 0, $ = 0, Ne = function(e) {
  e.forEach(function(t) {
    t.interactionId && (K = Math.min(K, t.interactionId), $ = Math.max($, t.interactionId), ge = $ ? ($ - K) / 7 + 1 : 0);
  });
}, me = function() {
  return J ? ge : performance.interactionCount || 0;
}, Se = function() {
  "interactionCount" in performance || J || (J = P("event", Ne, { type: "event", buffered: !0, durationThreshold: 0 }));
}, b = [], _ = /* @__PURE__ */ new Map(), Ee = 0, Le = function() {
  var e = Math.min(b.length - 1, Math.floor((me() - Ee) / 50));
  return b[e];
}, Pe = [], Ae = function(e) {
  if (Pe.forEach(function(r) {
    return r(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = b[b.length - 1], n = _.get(e.interactionId);
    if (n || b.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var i = { id: e.interactionId, latency: e.duration, entries: [e] };
        _.set(i.id, i), b.push(i);
      }
      b.sort(function(r, a) {
        return a.latency - r.latency;
      }), b.length > 10 && b.splice(10).forEach(function(r) {
        return _.delete(r.id);
      });
    }
  }
}, Re = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = B(e), document.visibilityState === "hidden" ? e() : (n = t(e), F(e)), n;
}, re = [200, 500], Ue = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, D(function() {
    var n;
    Se();
    var i, r = E("INP"), a = function(o) {
      Re(function() {
        o.forEach(Ae);
        var c = Le();
        c && c.latency !== r.value && (r.value = c.latency, r.entries = c.entries, i());
      });
    }, s = P("event", a, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    i = R(e, r, re, t.reportAllChanges), s && (s.observe({ type: "first-input", buffered: !0 }), F(function() {
      a(s.takeRecords()), i(!0);
    }), x(function() {
      Ee = me(), b.length = 0, _.clear(), r = E("INP"), i = R(e, r, re, t.reportAllChanges);
    }));
  }));
}, ie = [2500, 4e3], G = {}, we = function(e, t) {
  t = t || {}, D(function() {
    var n, i = Q(), r = E("LCP"), a = function(c) {
      t.reportAllChanges || (c = c.slice(-1)), c.forEach(function(f) {
        f.startTime < i.firstHiddenTime && (r.value = Math.max(f.startTime - q(), 0), r.entries = [f], n());
      });
    }, s = P("largest-contentful-paint", a);
    if (s) {
      n = R(e, r, ie, t.reportAllChanges);
      var o = B(function() {
        G[r.id] || (a(s.takeRecords()), s.disconnect(), G[r.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(c) {
        addEventListener(c, function() {
          return Re(o);
        }, !0);
      }), F(o), x(function(c) {
        r = E("LCP"), n = R(e, r, ie, t.reportAllChanges), j(function() {
          r.value = performance.now() - c.timeStamp, G[r.id] = !0, n(!0);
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
    r && (n.value = Math.max(r.responseStart - q(), 0), n.entries = [r], i(!0), x(function() {
      n = E("TTFB", 0), (i = R(e, n, oe, t.reportAllChanges))(!0);
    }));
  });
}, A = { passive: !0, capture: !0 }, De = /* @__PURE__ */ new Date(), ae = function(e, t) {
  T || (T = t, M = e, fe = /* @__PURE__ */ new Date(), be(removeEventListener), ve());
}, ve = function() {
  if (M >= 0 && M < fe - De) {
    var e = { entryType: "first-input", name: T.type, target: T.target, cancelable: T.cancelable, startTime: T.timeStamp, processingStart: T.timeStamp + M };
    V.forEach(function(t) {
      t(e);
    }), V = [];
  }
}, He = function(e) {
  if (e.cancelable) {
    var t = (e.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - e.timeStamp;
    e.type == "pointerdown" ? function(n, i) {
      var r = function() {
        ae(n, i), s();
      }, a = function() {
        s();
      }, s = function() {
        removeEventListener("pointerup", r, A), removeEventListener("pointercancel", a, A);
      };
      addEventListener("pointerup", r, A), addEventListener("pointercancel", a, A);
    }(t, e) : ae(t, e);
  }
}, be = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, He, A);
  });
}, se = [100, 300], $e = function(e, t) {
  t = t || {}, D(function() {
    var n, i = Q(), r = E("FID"), a = function(c) {
      c.startTime < i.firstHiddenTime && (r.value = c.processingStart - c.startTime, r.entries.push(c), n(!0));
    }, s = function(c) {
      c.forEach(a);
    }, o = P("first-input", s);
    n = R(e, r, se, t.reportAllChanges), o && (F(B(function() {
      s(o.takeRecords()), o.disconnect();
    })), x(function() {
      var c;
      r = E("FID"), n = R(e, r, se, t.reportAllChanges), V = [], M = -1, T = null, be(addEventListener), c = a, V.push(c), ve();
    }));
  });
};
const _e = ["FCP", "TTFB", "LCP", "CLS", "FID", "INP"], Ve = (e, t) => +(Math.round(+(e + "e" + t)) + "e-" + t);
function ke(e) {
  const t = _e.includes(e.name);
  return {
    [e.name]: t ? Ve(e.value, e.name === "CLS" ? 4 : 0) : e.value,
    [`${e.name}Rating`]: e.rating
  };
}
const We = (e) => {
  we(e), $e(e), ye(e), Fe(e), Ue(e), pe(e);
};
function qe() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function Be(...e) {
  let t = "log-sdk", [n, i] = e;
  typeof n == "object" && (t = n.content || t, i = n);
  const r = document.createElement("canvas"), a = r.getContext("2d");
  if (!a) return;
  a.textBaseline = (i == null ? void 0 : i.textBaseline) ?? "top", a.font = (i == null ? void 0 : i.font) ?? "14px 'Arial'", a.fillStyle = (i == null ? void 0 : i.reactStyle) ?? "#f60", a.fillRect(10, 10, 100, 20), a.fillStyle = (i == null ? void 0 : i.contentStyle) ?? "#069", a.fillText(t, 2, 15);
  const s = r.toDataURL().replace("data:image/png;base64,", ""), o = globalThis.atob(s);
  return Ke(o.slice(-16, -12));
}
const Ke = (e) => {
  let t = "", n = null;
  e += "";
  for (let i = 0, r = e.length; i < r; i++)
    n = e.charCodeAt(i).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
}, z = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const ce = typeof TextEncoder == "function" ? new TextEncoder() : void 0, Ge = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", U = Array.prototype.slice.call(Ge);
((e) => {
  let t = {};
  return e.forEach((n, i) => t[n] = i), t;
})(U);
const v = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const Je = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), Xe = (e) => {
  let t, n, i, r, a = "";
  const s = e.length % 3;
  for (let o = 0; o < e.length; ) {
    if ((n = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | i << 8 | r, a += U[t >> 18 & 63] + U[t >> 12 & 63] + U[t >> 6 & 63] + U[t & 63];
  }
  return s ? a.slice(0, s - 3) + "===".substring(s) : a;
}, Oe = typeof btoa == "function" ? (e) => btoa(e) : z ? (e) => Buffer.from(e, "binary").toString("base64") : Xe, je = z ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let i = 0, r = e.length; i < r; i += 4096)
    n.push(v.apply(null, e.subarray(i, i + 4096)));
  return Oe(n.join(""));
}, Qe = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? v(192 | t >>> 6) + v(128 | t & 63) : v(224 | t >>> 12 & 15) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return v(240 | t >>> 18 & 7) + v(128 | t >>> 12 & 63) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  }
}, ze = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, Ye = (e) => e.replace(ze, Qe), ue = z ? (e) => Buffer.from(e, "utf8").toString("base64") : ce ? (e) => je(ce.encode(e)) : (e) => Oe(Ye(e)), I = (e, t = !1) => t ? Je(ue(e)) : ue(e);
function le(e, t) {
  const n = e.indexOf("?") === -1 ? "?" : "&", i = `${e}${n}data=${I(ot(t))}`;
  let r = new Image();
  r.src = i, r.onload = function() {
    console.log("Tracking data sent successfully!"), r = null;
  }, r.onerror = function() {
    console.error("Failed to send tracking data."), r = null;
  };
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
function tt(e) {
  switch (e) {
    case u.JAVASCRIPT:
    case u.UNKNOWN:
    case u.UNKNOWN_FUNCTION:
      return g.Exception;
    case u.REACT:
    case u.VUE:
      return g.Lifecycle;
    case u.PROMISE:
      return g.Exception;
    case u.HTTP:
      return g.Http;
    case u.PERF:
    case u.LOG:
      return g.Debug;
    case u.RESOURCE:
      return g.Http;
    case u.ROUTE:
      return g.Lifecycle;
  }
}
function nt(e) {
  switch (e) {
    case u.PROMISE:
    case u.UNKNOWN:
    case u.UNKNOWN_FUNCTION:
    case u.JAVASCRIPT:
      return O.CODE_ERROR;
    case u.REACT:
    case u.VUE:
    case u.ROUTE:
      return O.EVENT;
    case u.PERF:
      return O.PERF;
    case u.HTTP:
      return O.FETCH;
    case u.RESOURCE:
      return O.RESOURCE;
    default:
      return O.CUSTOMER;
  }
}
function rt(e) {
  let t = C.info;
  return (e.LCPRating === p.POOR || e.FIDRating === p.POOR || e.FCPRating === p.POOR || e.TTFBRating === p.POOR || e.CLSRating === p.POOR || e.INPRating === p.POOR) && (t = C.error), (e.LCPRating === p.NEEDS_IMPROVEMENT || e.CLSRating === p.NEEDS_IMPROVEMENT || e.FCPRating === p.NEEDS_IMPROVEMENT || e.FIDRating === p.NEEDS_IMPROVEMENT || e.INPRating === p.NEEDS_IMPROVEMENT || e.TTFBRating === p.NEEDS_IMPROVEMENT) && (t = C.warn), t;
}
function it(e) {
  switch (e) {
    case l.High:
    case l.Critical:
    case l.Error:
      return C.error;
    case l.Warning:
      return C.warn;
    case l.Debug:
    case l.Low:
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
          level: l.Critical,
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
      e.queue.push(e.setTraceData(r));
    },
    onBefore: (n) => {
      e.saveBreadcrumb({
        name: t,
        level: l.Normal,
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
        level: l.Normal,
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
function W() {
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
  const i = W(), r = W(), a = "v1.0.0", s = 1, o = String(I(i)), c = String(I(r)), f = 1, d = String(I(e)), H = String(I(a)), Te = String(I(n)), Ie = String(I(t));
  return `${s}-${o}-${c}-${f}-${d}-${H}-${Te}-${Ie}`;
}
function at() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e) ? S.MOBILE : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) && !/Mobile/i.test(e) ? S.PC : /Version\/[\d\.]+.*Chrome/.test(e) ? S.WEBVIEW : /miniProgram/i.test(e) ? S.MINI_PROGRAM : S.UNKNOWN;
}
function st() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Android/i.test(e) ? w.ANDROID_H5 : /iPhone|iPad|iPod/i.test(e) ? w.IOS_H5 : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) ? w.BROWSER_H5 : w.PC_H5;
}
class Y {
  constructor(t) {
    this.sendTimer = 1e3, this.queue = [], this.dsn = "", this.userAgent = navigator.userAgent, this.browserType = at(), this.clientType = st(), this.fpId = "", this.pageId = "", this.appId = "", this.debug = !1, this.perfData = {
      id: ""
    }, this.resources = [], this.breadcrumb = [], this.maxBreadcrumb = 10, this.pageId = W(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.debug = !!t.debug, this.perfData = {
      id: qe()
    }, this.fpId = Be("TraceCourse"), this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((i) => {
        this.debug && console.debug(`name    : ${i.name}`), this.debug && console.debug(`type    : ${i.entryType}`), this.debug && console.debug(`duration: ${i.duration}`), i.entryType === "resource" && this.handleObserverResource(i);
      });
    });
  }
  onGlobalError() {
    window.addEventListener("error", (t) => {
      this.saveError(t);
    });
  }
  onGlobalClick() {
    window.addEventListener("click", (t) => {
      const i = t.target.innerHTML, r = {
        name: "click",
        level: l.Normal,
        type: m.CLICK,
        category: g.User,
        message: i,
        time: h()
      };
      this.saveBreadcrumb(r);
    });
  }
  handleObserverResource(t) {
    let n = l.Info;
    t.duration > 1e3 && t.duration < 1500 ? n = l.Warning : t.duration > 1500 && (n = l.Error), t.duration > 1e3 && this.resources.push({
      dataId: N(`${t.entryType}-${t.name}`),
      url: t.name,
      name: `${t.entryType}-duration-${t.initiatorType}`,
      type: u.PERF,
      level: n,
      message: `duration:${Math.round(t.duration)}`,
      time: h()
    });
  }
  createPerfReport() {
    const t = (n) => {
      this.perfData = { ...this.perfData, ...ke(n) };
    };
    return setTimeout(() => {
      if ((PerformanceObserver && PerformanceObserver.supportedEntryTypes || []).indexOf("layout-shift") !== -1) {
        const r = () => {
          document.visibilityState === "hidden" && (this.debug && console.log("this.send", this.perfData), this.send(this.perfData));
        };
        addEventListener("visibilitychange", r, { capture: !0, once: !0 });
      } else
        addEventListener(
          "pagehide",
          () => {
            this.debug && console.log("pagehide", this.perfData), this.send(this.perfData);
          },
          { capture: !0, once: !0 }
        );
    }), t;
  }
  saveError(t) {
    const n = t.target || t.srcElement, i = Ze(n);
    let r, a;
    if (!i)
      r = {
        dataId: -1,
        name: "script-error",
        level: l.Error,
        message: t.message,
        time: h(),
        type: u.JAVASCRIPT,
        stack: t.error.stack
      }, a = {
        name: t.error.name,
        type: m.CODE_ERROR,
        category: g.Exception,
        level: l.Error,
        message: t.message,
        stack: t.error.stack,
        time: h()
      };
    else {
      const s = n.nodeName, o = n.getAttribute("src") || n.getAttribute("href");
      r = {
        dataId: N(`${s}${t.message}${o}`),
        name: "resource-load-error",
        level: l.Error,
        message: t.message,
        time: h(),
        type: u.RESOURCE
      }, a = {
        name: r.name,
        type: m.RESOURCE,
        category: g.Exception,
        level: l.Warning,
        message: t.message,
        time: h()
      };
    }
    this.resources.push(r), this.breadcrumb.push(a), this.queue.push(this.setTraceData(r));
  }
  saveBreadcrumb(t) {
    this.breadcrumb.push(t), this.breadcrumb.length > this.maxBreadcrumb && this.breadcrumb.shift();
  }
  setTraceData(t) {
    let n = O.CONSOLE, i = C.debug, r, a;
    t.dataId && (n = nt(t.type), i = it(t.level), r = t), t.id && (n = O.PERF, i = rt(t), a = t);
    const s = {
      type: n,
      level: i,
      createdAt: h(),
      updatedAt: h(),
      data: r,
      perf: a,
      breadcrumbs: this.breadcrumb,
      traceId: W(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", s), s;
  }
  send(t) {
    const n = this.setTraceData(t);
    le(this.dsn, n);
  }
  // 日志打印
  log(t) {
    this.saveBreadcrumb({
      name: "customer-log",
      level: t.level,
      type: et(t.type),
      category: tt(t.type),
      message: t.message,
      time: h()
    }), this.debug && console.debug(`log: ${JSON.stringify(t)}`), this.send(t);
  }
  // 普通日志
  info(t, n) {
    this.log({
      name: "customer-log",
      type: u.LOG,
      level: l.Info,
      message: t,
      time: h(),
      dataId: N(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 警告日志
  warn(t, n) {
    this.log({
      name: "customer-log",
      type: u.LOG,
      level: l.Warning,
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
      level: l.Error,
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
    }), globalThis.$trace = n, globalThis.fetch = ut(de(n, "fetch")), globalThis.XMLHttpRequest = dt(de(n, "xhr")), We(n.createPerfReport()), setInterval(() => {
      const i = n.queue.shift();
      i && (n.debug && console.log("[queue] traceSdk.queue: ", n.queue), le(n.dsn, i), n.debug && console.log("[queue] data: ", i));
    }, n.sendTimer), n;
  }
}
const { fetch: ct } = globalThis, ut = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  async function a(...s) {
    let [o, c] = s;
    const f = h();
    let d;
    s[0] instanceof Request ? o = new URL(o.url) : /^http(s):\/\//.test(s[0]) ? o = new URL(s[0]) : s[0].startsWith("//") ? o = new URL(`${globalThis.location.protocol}${s[0]}`) : (o = new URL(globalThis.location.href), o.pathname = s[0]), c || (c = {}), c.headers || (c.headers = {}), c.headers.sw8 = Ce({
      appId: e,
      herf: o.href,
      pagePath: t
    });
    try {
      i && i({ url: o, method: c.method, options: c }), d = await ct(o, c), r && r(d);
    } catch {
    }
    if (d)
      return d.ok && d.status >= 200 && d.status < 300 || n({
        url: o,
        status: d.status,
        statusText: d.statusText,
        method: c.method,
        body: c.body,
        elapsedTime: h() - f
      }), d;
  }
  return a;
};
function lt(e, { method: t, onError: n, onBefore: i, onAfter: r }) {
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
const dt = ({ appId: e, pagePath: t, onError: n, onBefore: i, onAfter: r }) => {
  const a = XMLHttpRequest.prototype.open, s = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(o, c, ...f) {
    let d;
    typeof c == "string" ? /^http(s):\/\//.test(c) ? d = new URL(c) : c.startsWith("//") ? d = new URL(`${globalThis.location.protocol}${c}`) : (d = new URL(globalThis.location.href), d.pathname = c) : d = c, lt(this, {
      method: o,
      onError: n,
      onBefore: i,
      onAfter: r
    }), a.call(this, o, c, ...f), this.setRequestHeader(
      "sw8",
      Ce({
        appId: e,
        herf: d.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(o) {
    this.body = o, s.call(this, o);
  }, XMLHttpRequest;
};
var O = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(O || {}), S = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(S || {}), C = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(C || {}), w = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(w || {}), g = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(g || {}), m = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(m || {}), l = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(l || {}), u = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(u || {}), p = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(p || {});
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
