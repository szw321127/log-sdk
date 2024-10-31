var J, O, M, fe, V, he = -1, x = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (he = t.timeStamp, e(t));
  }, !0);
}, j = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, k = function() {
  var e = j();
  return e && e.activationStart || 0;
}, E = function(e, t) {
  var n = j(), r = "navigate";
  return he >= 0 ? r = "back-forward-cache" : n && (document.prerendering || k() > 0 ? r = "prerender" : document.wasDiscarded ? r = "restore" : n.type && (r = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: r };
}, S = function(e, t, n) {
  try {
    if (PerformanceObserver.supportedEntryTypes.includes(e)) {
      var r = new PerformanceObserver(function(i) {
        Promise.resolve().then(function() {
          t(i.getEntries());
        });
      });
      return r.observe(Object.assign({ type: e, buffered: !0 }, n || {})), r;
    }
  } catch {
  }
}, R = function(e, t, n, r) {
  var i, s;
  return function(u) {
    t.value >= 0 && (u || r) && ((s = t.value - (i || 0)) || i === void 0) && (i = t.value, t.delta = s, t.rating = function(o, a) {
      return o > a[1] ? "poor" : o > a[0] ? "needs-improvement" : "good";
    }(t.value, n), e(t));
  };
}, Q = function(e) {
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
}, P = -1, Z = function() {
  return document.visibilityState !== "hidden" || document.prerendering ? 1 / 0 : 0;
}, W = function(e) {
  document.visibilityState === "hidden" && P > -1 && (P = e.type === "visibilitychange" ? e.timeStamp : 0, xe());
}, ee = function() {
  addEventListener("visibilitychange", W, !0), addEventListener("prerenderingchange", W, !0);
}, xe = function() {
  removeEventListener("visibilitychange", W, !0), removeEventListener("prerenderingchange", W, !0);
}, X = function() {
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
    var n, r = X(), i = E("FCP"), s = S("paint", function(u) {
      u.forEach(function(o) {
        o.name === "first-contentful-paint" && (s.disconnect(), o.startTime < r.firstHiddenTime && (i.value = Math.max(o.startTime - k(), 0), i.entries.push(o), n(!0)));
      });
    });
    s && (n = R(e, i, te, t.reportAllChanges), x(function(u) {
      i = E("FCP"), n = R(e, i, te, t.reportAllChanges), Q(function() {
        i.value = performance.now() - u.timeStamp, n(!0);
      });
    }));
  });
}, ne = [0.1, 0.25], Ne = function(e, t) {
  t = t || {}, pe(B(function() {
    var n, r = E("CLS", 0), i = 0, s = [], u = function(a) {
      a.forEach(function(f) {
        if (!f.hadRecentInput) {
          var l = s[0], H = s[s.length - 1];
          i && f.startTime - H.startTime < 1e3 && f.startTime - l.startTime < 5e3 ? (i += f.value, s.push(f)) : (i = f.value, s = [f]);
        }
      }), i > r.value && (r.value = i, r.entries = s, n());
    }, o = S("layout-shift", u);
    o && (n = R(e, r, ne, t.reportAllChanges), F(function() {
      u(o.takeRecords()), n(!0);
    }), x(function() {
      i = 0, r = E("CLS", 0), n = R(e, r, ne, t.reportAllChanges), Q(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, ge = 0, K = 1 / 0, $ = 0, ye = function(e) {
  e.forEach(function(t) {
    t.interactionId && (K = Math.min(K, t.interactionId), $ = Math.max($, t.interactionId), ge = $ ? ($ - K) / 7 + 1 : 0);
  });
}, me = function() {
  return J ? ge : performance.interactionCount || 0;
}, Le = function() {
  "interactionCount" in performance || J || (J = S("event", ye, { type: "event", buffered: !0, durationThreshold: 0 }));
}, b = [], _ = /* @__PURE__ */ new Map(), Ee = 0, Pe = function() {
  var e = Math.min(b.length - 1, Math.floor((me() - Ee) / 50));
  return b[e];
}, Se = [], Ae = function(e) {
  if (Se.forEach(function(i) {
    return i(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = b[b.length - 1], n = _.get(e.interactionId);
    if (n || b.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var r = { id: e.interactionId, latency: e.duration, entries: [e] };
        _.set(r.id, r), b.push(r);
      }
      b.sort(function(i, s) {
        return s.latency - i.latency;
      }), b.length > 10 && b.splice(10).forEach(function(i) {
        return _.delete(i.id);
      });
    }
  }
}, Re = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = B(e), document.visibilityState === "hidden" ? e() : (n = t(e), F(e)), n;
}, re = [200, 500], Ue = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, D(function() {
    var n;
    Le();
    var r, i = E("INP"), s = function(o) {
      Re(function() {
        o.forEach(Ae);
        var a = Pe();
        a && a.latency !== i.value && (i.value = a.latency, i.entries = a.entries, r());
      });
    }, u = S("event", s, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    r = R(e, i, re, t.reportAllChanges), u && (u.observe({ type: "first-input", buffered: !0 }), F(function() {
      s(u.takeRecords()), r(!0);
    }), x(function() {
      Ee = me(), b.length = 0, _.clear(), i = E("INP"), r = R(e, i, re, t.reportAllChanges);
    }));
  }));
}, ie = [2500, 4e3], G = {}, we = function(e, t) {
  t = t || {}, D(function() {
    var n, r = X(), i = E("LCP"), s = function(a) {
      t.reportAllChanges || (a = a.slice(-1)), a.forEach(function(f) {
        f.startTime < r.firstHiddenTime && (i.value = Math.max(f.startTime - k(), 0), i.entries = [f], n());
      });
    }, u = S("largest-contentful-paint", s);
    if (u) {
      n = R(e, i, ie, t.reportAllChanges);
      var o = B(function() {
        G[i.id] || (s(u.takeRecords()), u.disconnect(), G[i.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(a) {
        addEventListener(a, function() {
          return Re(o);
        }, !0);
      }), F(o), x(function(a) {
        i = E("LCP"), n = R(e, i, ie, t.reportAllChanges), Q(function() {
          i.value = performance.now() - a.timeStamp, G[i.id] = !0, n(!0);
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
  var n = E("TTFB"), r = R(e, n, oe, t.reportAllChanges);
  Me(function() {
    var i = j();
    i && (n.value = Math.max(i.responseStart - k(), 0), n.entries = [i], r(!0), x(function() {
      n = E("TTFB", 0), (r = R(e, n, oe, t.reportAllChanges))(!0);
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
    e.type == "pointerdown" ? function(n, r) {
      var i = function() {
        se(n, r), u();
      }, s = function() {
        u();
      }, u = function() {
        removeEventListener("pointerup", i, A), removeEventListener("pointercancel", s, A);
      };
      addEventListener("pointerup", i, A), addEventListener("pointercancel", s, A);
    }(t, e) : se(t, e);
  }
}, be = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, He, A);
  });
}, ae = [100, 300], $e = function(e, t) {
  t = t || {}, D(function() {
    var n, r = X(), i = E("FID"), s = function(a) {
      a.startTime < r.firstHiddenTime && (i.value = a.processingStart - a.startTime, i.entries.push(a), n(!0));
    }, u = function(a) {
      a.forEach(s);
    }, o = S("first-input", u);
    n = R(e, i, ae, t.reportAllChanges), o && (F(B(function() {
      u(o.takeRecords()), o.disconnect();
    })), x(function() {
      var a;
      i = E("FID"), n = R(e, i, ae, t.reportAllChanges), V = [], M = -1, O = null, be(addEventListener), a = s, V.push(a), ve();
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
  we(e), $e(e), Ne(e), Fe(e), Ue(e), pe(e);
};
function ke() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function Be(...e) {
  let t = "log-sdk", [n, r] = e;
  typeof n == "object" && (t = n.content || t, r = n);
  const i = document.createElement("canvas"), s = i.getContext("2d");
  if (!s) return;
  s.textBaseline = (r == null ? void 0 : r.textBaseline) ?? "top", s.font = (r == null ? void 0 : r.font) ?? "14px 'Arial'", s.fillStyle = (r == null ? void 0 : r.reactStyle) ?? "#f60", s.fillRect(10, 10, 100, 20), s.fillStyle = (r == null ? void 0 : r.contentStyle) ?? "#069", s.fillText(t, 2, 15);
  const u = i.toDataURL().replace("data:image/png;base64,", ""), o = globalThis.atob(u);
  return Ke(o.slice(-16, -12));
}
const Ke = (e) => {
  let t = "", n = null;
  e += "";
  for (let r = 0, i = e.length; r < i; r++)
    n = e.charCodeAt(r).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
}, z = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const ue = typeof TextEncoder == "function" ? new TextEncoder() : void 0, Ge = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", U = Array.prototype.slice.call(Ge);
((e) => {
  let t = {};
  return e.forEach((n, r) => t[n] = r), t;
})(U);
const v = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const Je = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), je = (e) => {
  let t, n, r, i, s = "";
  const u = e.length % 3;
  for (let o = 0; o < e.length; ) {
    if ((n = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | r << 8 | i, s += U[t >> 18 & 63] + U[t >> 12 & 63] + U[t >> 6 & 63] + U[t & 63];
  }
  return u ? s.slice(0, u - 3) + "===".substring(u) : s;
}, Ie = typeof btoa == "function" ? (e) => btoa(e) : z ? (e) => Buffer.from(e, "binary").toString("base64") : je, Qe = z ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let r = 0, i = e.length; r < i; r += 4096)
    n.push(v.apply(null, e.subarray(r, r + 4096)));
  return Ie(n.join(""));
}, Xe = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? v(192 | t >>> 6) + v(128 | t & 63) : v(224 | t >>> 12 & 15) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return v(240 | t >>> 18 & 7) + v(128 | t >>> 12 & 63) + v(128 | t >>> 6 & 63) + v(128 | t & 63);
  }
}, ze = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, Ye = (e) => e.replace(ze, Xe), ce = z ? (e) => Buffer.from(e, "utf8").toString("base64") : ue ? (e) => Qe(ue.encode(e)) : (e) => Ie(Ye(e)), T = (e, t = !1) => t ? Je(ce(e)) : ce(e);
function le(e, t) {
  return new Promise((n, r) => {
    const i = e.indexOf("?") === -1 ? "?" : "&", s = T(ot(t)), u = `${e}${i}data=${encodeURIComponent(s)}`;
    let o = new Image();
    o.src = u, o.onload = function() {
      console.log("Tracking data sent successfully!"), n(), o = null;
    }, o.onerror = function(a) {
      console.error("Failed to send tracking data."), r(a), o = null;
    };
  });
}
const h = () => Date.now(), Ze = (e) => e instanceof HTMLScriptElement || e instanceof HTMLLinkElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLAudioElement;
function y(e) {
  let t = 0;
  if (e.length === 0) return t;
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t = (t << 5) - t + r, t |= 0;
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
      const i = {
        ...{
          dataId: y(`${n.url}-${n.method}-${n.status}-${n.statusText}`),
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
      e.pushTraceQueue(i);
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
  const t = /* @__PURE__ */ new Set(), n = JSON.stringify(e, function(r, i) {
    return t.has(i) ? "" : (typeof i == "object" && t.add(i), i);
  });
  return t.clear(), n;
}
function Ce({ appId: e, herf: t, pagePath: n }) {
  const r = q(), i = q(), s = "v1.0.0", u = 1, o = String(T(r)), a = String(T(i)), f = 1, l = String(T(e)), H = String(T(s)), Oe = String(T(n)), Te = String(T(t));
  return `${u}-${o}-${a}-${f}-${l}-${H}-${Oe}-${Te}`;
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
    this.sendTimer = 1e3, this.perfData = {
      id: ""
    }, this.dsn = "", this.queue = [], this.resources = [], this.userInfo = {}, this.debug = !1, this.breadcrumb = [], this.userAgent = navigator == null ? void 0 : navigator.userAgent, this.browserType = st(), this.clientType = at(), this.fpId = "", this.appId = "", this.pageId = "", this.maxBreadcrumbs = 10, this.debug = !!t.debug, this.maxBreadcrumbs = t.maxBreadcrumbs || 10, this.pageId = q(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.fpId = Be("TraceCourse"), this.perfData = {
      id: ke()
    }, this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((r) => {
        this.debug && console.debug(`name    : ${r.name}`), this.debug && console.debug(`type    : ${r.entryType}`), this.debug && console.debug(`duration: ${r.duration}`), r.entryType === "resource" && this.handleObserverResource(r);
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
          type: et(t.type),
          category: tt(t.type),
          message: t.message,
          time: h()
        },
        t
      )
    ), this.debug && console.debug(`log: ${JSON.stringify(t)}`), this.send(t);
  }
  send(t) {
    const n = this.setTraceData(t);
    return le(this.dsn, n);
  }
  setTraceData(t) {
    var o, a, f, l;
    let n = I.CONSOLE, r = C.debug, i, s;
    t.dataId && (n = nt(t.type), r = it(t.level), i = t), t.id && (n = I.PERF, r = rt(t), s = t);
    const u = {
      type: n,
      level: r,
      createdAt: h(),
      updatedAt: h(),
      data: i,
      perf: s,
      breadcrumbs: this.breadcrumb,
      traceId: q(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      uid: (o = this.userInfo) == null ? void 0 : o.uid,
      userName: (a = this.userInfo) == null ? void 0 : a.userName,
      email: (f = this.userInfo) == null ? void 0 : f.email,
      phone: (l = this.userInfo) == null ? void 0 : l.phone,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", u), u;
  }
  saveError(t) {
    const n = t.target || t.srcElement, r = Ze(n);
    let i, s;
    if (!r)
      i = {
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
      const u = n.nodeName, o = n.getAttribute("src") || n.getAttribute("href");
      i = {
        dataId: y(`${u}${t.message}${o}`),
        name: "resource-load-error",
        level: d.Error,
        message: t.message,
        time: h(),
        type: c.RESOURCE
      }, s = {
        name: i.name,
        type: m.RESOURCE,
        category: g.Exception,
        level: d.Warning,
        message: t.message,
        time: h()
      };
    }
    this.resources.push(i), this.breadcrumb.push(s), this.pushTraceQueue(i);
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
      let r = {
        dataId: y(`${t.entryType}-${t.name}`),
        url: t.name,
        name: `${t.entryType}-duration-${t.initiatorType}`,
        type: c.PERF,
        level: n,
        message: `duration:${Math.round(t.duration)}`,
        time: h()
      };
      this.resources.push(r), this.pushTraceQueue(r);
    }
  }
  createPerfReport({
    perfBeforeSend: t,
    perfOnSend: n
  }) {
    const r = (i) => {
      this.perfData = { ...this.perfData, ...We(i) };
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
    }), r;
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
    this.queue.push(this.setTraceData(t)), this.runSendAsync();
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
      let r = n.target, i = [];
      for (; r.nodeName !== "HTML"; )
        r.id ? i.push(`#${r.id}`) : (o = r.classList) != null && o.length ? i.push(`.${Array.from(r.classList).join(".")}`) : i.push(r.nodeName), r = r.parentNode;
      let s = "";
      for (let a = i.length - 1; a >= 0; a--)
        s += i[a] + (a > 0 ? ">" : "");
      const u = {
        name: "click",
        level: d.Normal,
        type: m.CLICK,
        category: g.User,
        message: s,
        time: h()
      };
      t == null || t(u), this.saveBreadcrumb(u);
    });
  }
  // 普通日志
  info(t, n) {
    this.log({
      name: "customer-info",
      type: c.LOG,
      level: d.Info,
      message: t,
      time: h(),
      dataId: y(`${t}|${n || ""}`),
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
      dataId: y(`${t}|${n || ""}`),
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
      dataId: y(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 初始化 SDK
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
const { fetch: ut } = globalThis, ct = ({ appId: e, pagePath: t, onError: n, onBefore: r, onAfter: i }) => {
  async function s(...u) {
    let [o, a] = u;
    const f = h();
    let l;
    u[0] instanceof Request ? o = new URL(o.url) : /^http(s):\/\//.test(u[0]) ? o = new URL(u[0]) : u[0].startsWith("//") ? o = new URL(`${globalThis.location.protocol}${u[0]}`) : (o = new URL(globalThis.location.href), o.pathname = u[0]), a || (a = {}), a.headers || (a.headers = {}), a.headers.sw8 = Ce({
      appId: e,
      herf: o.href,
      pagePath: t
    });
    try {
      r && r({ url: o, method: a.method, options: a }), l = await ut(o, a), i && i(l);
    } catch {
    }
    if (l)
      return l.ok && l.status >= 200 && l.status < 300 || n({
        url: o,
        status: l.status,
        statusText: l.statusText,
        method: a.method,
        body: a.body,
        elapsedTime: h() - f
      }), l;
  }
  return s;
};
function lt(e, { method: t, onError: n, onBefore: r, onAfter: i }) {
  const s = (u) => {
    const o = u.target;
    n && n({
      url: o.responseURL,
      status: o.status,
      statusText: o.statusText,
      method: t,
      body: e.body,
      elapsedTime: u.loaded
    });
  };
  e.addEventListener("loadstart", (u) => {
    const o = u.target;
    r && r({
      url: o.responseURL,
      method: o.response.method,
      options: o.getAllResponseHeaders()
    });
  }), e.addEventListener("load", (u) => {
    const o = u.target;
    o.status >= 200 && o.status < 300 || s(u);
  }), e.addEventListener("loadend", (u) => {
    const o = u.target;
    i && i(o.response);
  }), e.addEventListener("error", s), e.addEventListener("abort", s), e.addEventListener("timeout", s);
}
const dt = ({ appId: e, pagePath: t, onError: n, onBefore: r, onAfter: i }) => {
  const s = XMLHttpRequest.prototype.open, u = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(o, a, ...f) {
    let l;
    typeof a == "string" ? /^http(s):\/\//.test(a) ? l = new URL(a) : a.startsWith("//") ? l = new URL(`${globalThis.location.protocol}${a}`) : (l = new URL(globalThis.location.href), l.pathname = a) : l = a, lt(this, {
      method: o,
      onError: n,
      onBefore: r,
      onAfter: i
    }), s.call(this, o, a, ...f), this.setRequestHeader(
      "sw8",
      Ce({
        appId: e,
        herf: l.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(o) {
    this.body = o, u.call(this, o);
  }, XMLHttpRequest;
};
var I = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(I || {}), L = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(L || {}), C = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(C || {}), w = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(w || {}), g = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(g || {}), m = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(m || {}), d = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(d || {}), c = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(c || {}), p = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(p || {});
let N;
const ft = (e) => {
  if (!e.appId) {
    console.error(new Error("appId is required"));
    return;
  }
  return N && N.appId === e.appId || (N = Y.init(e), e.debug && console.log("instance: ", N)), N;
};
globalThis.$traceInit = ft;
export {
  ft as init
};
