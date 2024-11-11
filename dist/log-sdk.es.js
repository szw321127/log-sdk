var Ye = Object.defineProperty, et = Object.defineProperties;
var tt = Object.getOwnPropertyDescriptors;
var Oe = Object.getOwnPropertySymbols;
var nt = Object.prototype.hasOwnProperty, rt = Object.prototype.propertyIsEnumerable;
var we = (e) => {
  throw TypeError(e);
};
var xe = (e, t, n) => t in e ? Ye(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, re = (e, t) => {
  for (var n in t || (t = {}))
    nt.call(t, n) && xe(e, n, t[n]);
  if (Oe)
    for (var n of Oe(t))
      rt.call(t, n) && xe(e, n, t[n]);
  return e;
}, Ce = (e, t) => et(e, tt(t));
var Ie = (e, t, n) => t.has(e) || we("Cannot " + n);
var H = (e, t, n) => (Ie(e, t, "read from private field"), n ? n.call(e) : t.get(e)), fe = (e, t, n) => t.has(e) ? we("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), V = (e, t, n, o) => (Ie(e, t, "write to private field"), o ? o.call(e, n) : t.set(e, n), n);
var Q = (e, t, n) => new Promise((o, r) => {
  var a = (i) => {
    try {
      s(n.next(i));
    } catch (c) {
      r(c);
    }
  }, u = (i) => {
    try {
      s(n.throw(i));
    } catch (c) {
      r(c);
    }
  }, s = (i) => i.done ? o(i.value) : Promise.resolve(i.value).then(a, u);
  s((n = n.apply(e, t)).next());
});
var ge, $, ee, ke, ae, We = -1, W = function(e) {
  addEventListener("pageshow", function(t) {
    t.persisted && (We = t.timeStamp, e(t));
  }, !0);
}, Ee = function() {
  var e = self.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
}, le = function() {
  var e = Ee();
  return e && e.activationStart || 0;
}, A = function(e, t) {
  var n = Ee(), o = "navigate";
  return We >= 0 ? o = "back-forward-cache" : n && (document.prerendering || le() > 0 ? o = "prerender" : document.wasDiscarded ? o = "restore" : n.type && (o = n.type.replace(/_/g, "-"))), { name: e, value: t === void 0 ? -1 : t, rating: "good", delta: 0, entries: [], id: "v4-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: o };
}, J = function(e, t, n) {
  try {
    if (PerformanceObserver.supportedEntryTypes.includes(e)) {
      var o = new PerformanceObserver(function(r) {
        Promise.resolve().then(function() {
          t(r.getEntries());
        });
      });
      return o.observe(Object.assign({ type: e, buffered: !0 }, n || {})), o;
    }
  } catch (r) {
  }
}, N = function(e, t, n, o) {
  var r, a;
  return function(u) {
    t.value >= 0 && (u || o) && ((a = t.value - (r || 0)) || r === void 0) && (r = t.value, t.delta = a, t.rating = function(s, i) {
      return s > i[1] ? "poor" : s > i[0] ? "needs-improvement" : "good";
    }(t.value, n), e(t));
  };
}, ve = function(e) {
  requestAnimationFrame(function() {
    return requestAnimationFrame(function() {
      return e();
    });
  });
}, te = function(e) {
  document.addEventListener("visibilitychange", function() {
    document.visibilityState === "hidden" && e();
  });
}, de = function(e) {
  var t = !1;
  return function() {
    t || (e(), t = !0);
  };
}, G = -1, Se = function() {
  return document.visibilityState !== "hidden" || document.prerendering ? 1 / 0 : 0;
}, ce = function(e) {
  document.visibilityState === "hidden" && G > -1 && (G = e.type === "visibilitychange" ? e.timeStamp : 0, ot());
}, Ae = function() {
  addEventListener("visibilitychange", ce, !0), addEventListener("prerenderingchange", ce, !0);
}, ot = function() {
  removeEventListener("visibilitychange", ce, !0), removeEventListener("prerenderingchange", ce, !0);
}, Re = function() {
  return G < 0 && (G = Se(), Ae(), W(function() {
    setTimeout(function() {
      G = Se(), Ae();
    }, 0);
  })), { get firstHiddenTime() {
    return G;
  } };
}, ne = function(e) {
  document.prerendering ? addEventListener("prerenderingchange", function() {
    return e();
  }, !0) : e();
}, Ne = [1800, 3e3], Ve = function(e, t) {
  t = t || {}, ne(function() {
    var n, o = Re(), r = A("FCP"), a = J("paint", function(u) {
      u.forEach(function(s) {
        s.name === "first-contentful-paint" && (a.disconnect(), s.startTime < o.firstHiddenTime && (r.value = Math.max(s.startTime - le(), 0), r.entries.push(s), n(!0)));
      });
    });
    a && (n = N(e, r, Ne, t.reportAllChanges), W(function(u) {
      r = A("FCP"), n = N(e, r, Ne, t.reportAllChanges), ve(function() {
        r.value = performance.now() - u.timeStamp, n(!0);
      });
    }));
  });
}, Le = [0.1, 0.25], it = function(e, t) {
  t = t || {}, Ve(de(function() {
    var n, o = A("CLS", 0), r = 0, a = [], u = function(i) {
      i.forEach(function(c) {
        if (!c.hadRecentInput) {
          var d = a[0], f = a[a.length - 1];
          r && c.startTime - f.startTime < 1e3 && c.startTime - d.startTime < 5e3 ? (r += c.value, a.push(c)) : (r = c.value, a = [c]);
        }
      }), r > o.value && (o.value = r, o.entries = a, n());
    }, s = J("layout-shift", u);
    s && (n = N(e, o, Le, t.reportAllChanges), te(function() {
      u(s.takeRecords()), n(!0);
    }), W(function() {
      r = 0, o = A("CLS", 0), n = N(e, o, Le, t.reportAllChanges), ve(function() {
        return n();
      });
    }), setTimeout(n, 0));
  }));
}, qe = 0, he = 1 / 0, oe = 0, st = function(e) {
  e.forEach(function(t) {
    t.interactionId && (he = Math.min(he, t.interactionId), oe = Math.max(oe, t.interactionId), qe = oe ? (oe - he) / 7 + 1 : 0);
  });
}, je = function() {
  return ge ? qe : performance.interactionCount || 0;
}, at = function() {
  "interactionCount" in performance || ge || (ge = J("event", st, { type: "event", buffered: !0, durationThreshold: 0 }));
}, P = [], se = /* @__PURE__ */ new Map(), Ke = 0, ct = function() {
  var e = Math.min(P.length - 1, Math.floor((je() - Ke) / 50));
  return P[e];
}, ut = [], lt = function(e) {
  if (ut.forEach(function(r) {
    return r(e);
  }), e.interactionId || e.entryType === "first-input") {
    var t = P[P.length - 1], n = se.get(e.interactionId);
    if (n || P.length < 10 || e.duration > t.latency) {
      if (n) e.duration > n.latency ? (n.entries = [e], n.latency = e.duration) : e.duration === n.latency && e.startTime === n.entries[0].startTime && n.entries.push(e);
      else {
        var o = { id: e.interactionId, latency: e.duration, entries: [e] };
        se.set(o.id, o), P.push(o);
      }
      P.sort(function(r, a) {
        return a.latency - r.latency;
      }), P.length > 10 && P.splice(10).forEach(function(r) {
        return se.delete(r.id);
      });
    }
  }
}, Ge = function(e) {
  var t = self.requestIdleCallback || self.setTimeout, n = -1;
  return e = de(e), document.visibilityState === "hidden" ? e() : (n = t(e), te(e)), n;
}, Ue = [200, 500], dt = function(e, t) {
  "PerformanceEventTiming" in self && "interactionId" in PerformanceEventTiming.prototype && (t = t || {}, ne(function() {
    var n;
    at();
    var o, r = A("INP"), a = function(s) {
      Ge(function() {
        s.forEach(lt);
        var i = ct();
        i && i.latency !== r.value && (r.value = i.latency, r.entries = i.entries, o());
      });
    }, u = J("event", a, { durationThreshold: (n = t.durationThreshold) !== null && n !== void 0 ? n : 40 });
    o = N(e, r, Ue, t.reportAllChanges), u && (u.observe({ type: "first-input", buffered: !0 }), te(function() {
      a(u.takeRecords()), o(!0);
    }), W(function() {
      Ke = je(), P.length = 0, se.clear(), r = A("INP"), o = N(e, r, Ue, t.reportAllChanges);
    }));
  }));
}, Pe = [2500, 4e3], pe = {}, ft = function(e, t) {
  t = t || {}, ne(function() {
    var n, o = Re(), r = A("LCP"), a = function(i) {
      t.reportAllChanges || (i = i.slice(-1)), i.forEach(function(c) {
        c.startTime < o.firstHiddenTime && (r.value = Math.max(c.startTime - le(), 0), r.entries = [c], n());
      });
    }, u = J("largest-contentful-paint", a);
    if (u) {
      n = N(e, r, Pe, t.reportAllChanges);
      var s = de(function() {
        pe[r.id] || (a(u.takeRecords()), u.disconnect(), pe[r.id] = !0, n(!0));
      });
      ["keydown", "click"].forEach(function(i) {
        addEventListener(i, function() {
          return Ge(s);
        }, !0);
      }), te(s), W(function(i) {
        r = A("LCP"), n = N(e, r, Pe, t.reportAllChanges), ve(function() {
          r.value = performance.now() - i.timeStamp, pe[r.id] = !0, n(!0);
        });
      });
    }
  });
}, Me = [800, 1800], ht = function e(t) {
  document.prerendering ? ne(function() {
    return e(t);
  }) : document.readyState !== "complete" ? addEventListener("load", function() {
    return e(t);
  }, !0) : setTimeout(t, 0);
}, pt = function(e, t) {
  t = t || {};
  var n = A("TTFB"), o = N(e, n, Me, t.reportAllChanges);
  ht(function() {
    var r = Ee();
    r && (n.value = Math.max(r.responseStart - le(), 0), n.entries = [r], o(!0), W(function() {
      n = A("TTFB", 0), (o = N(e, n, Me, t.reportAllChanges))(!0);
    }));
  });
}, X = { passive: !0, capture: !0 }, gt = /* @__PURE__ */ new Date(), _e = function(e, t) {
  $ || ($ = t, ee = e, ke = /* @__PURE__ */ new Date(), Qe(removeEventListener), Je());
}, Je = function() {
  if (ee >= 0 && ee < ke - gt) {
    var e = { entryType: "first-input", name: $.type, target: $.target, cancelable: $.cancelable, startTime: $.timeStamp, processingStart: $.timeStamp + ee };
    ae.forEach(function(t) {
      t(e);
    }), ae = [];
  }
}, mt = function(e) {
  if (e.cancelable) {
    var t = (e.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - e.timeStamp;
    e.type == "pointerdown" ? function(n, o) {
      var r = function() {
        _e(n, o), u();
      }, a = function() {
        u();
      }, u = function() {
        removeEventListener("pointerup", r, X), removeEventListener("pointercancel", a, X);
      };
      addEventListener("pointerup", r, X), addEventListener("pointercancel", a, X);
    }(t, e) : _e(t, e);
  }
}, Qe = function(e) {
  ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(t) {
    return e(t, mt, X);
  });
}, De = [100, 300], Et = function(e, t) {
  t = t || {}, ne(function() {
    var n, o = Re(), r = A("FID"), a = function(i) {
      i.startTime < o.firstHiddenTime && (r.value = i.processingStart - i.startTime, r.entries.push(i), n(!0));
    }, u = function(i) {
      i.forEach(a);
    }, s = J("first-input", u);
    n = N(e, r, De, t.reportAllChanges), s && (te(de(function() {
      u(s.takeRecords()), s.disconnect();
    })), W(function() {
      var i;
      r = A("FID"), n = N(e, r, De, t.reportAllChanges), ae = [], ee = -1, $ = null, Qe(addEventListener), i = a, ae.push(i), Je();
    }));
  });
};
const vt = ["FCP", "TTFB", "LCP", "CLS", "FID", "INP"], Rt = (e, t) => +(Math.round(+(e + "e" + t)) + "e-" + t);
function bt(e) {
  const t = vt.includes(e.name);
  return {
    [e.name]: t ? Rt(e.value, e.name === "CLS" ? 4 : 0) : e.value,
    [`${e.name}Rating`]: e.rating
  };
}
const Tt = (e) => {
  ft(e), Et(e), it(e), pt(e), dt(e), Ve(e);
};
function yt() {
  return `v1-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}
function Ot(...e) {
  var c, d, f, h;
  let t = "log-sdk", [n, o] = e;
  typeof n == "object" && (t = n.content || t, o = n);
  const r = document.createElement("canvas"), a = r.getContext("2d");
  if (!a) return;
  a.textBaseline = (c = o == null ? void 0 : o.textBaseline) != null ? c : "top", a.font = (d = o == null ? void 0 : o.font) != null ? d : "14px 'Arial'", a.fillStyle = (f = o == null ? void 0 : o.reactStyle) != null ? f : "#f60", a.fillRect(10, 10, 100, 20), a.fillStyle = (h = o == null ? void 0 : o.contentStyle) != null ? h : "#069", a.fillText(t, 2, 15);
  const u = r.toDataURL().replace("data:image/png;base64,", ""), s = globalThis.atob(u);
  return xt(s.slice(-16, -12));
}
const xt = (e) => {
  let t = "", n = null;
  e += "";
  for (let o = 0, r = e.length; o < r; o++)
    n = e.charCodeAt(o).toString(16), t += n.length < 2 ? "0" + n : n;
  return t;
};
var be = { exports: {} };
be.exports;
(function(e) {
  var t = function() {
    var n = String.fromCharCode, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", a = {};
    function u(i, c) {
      if (!a[i]) {
        a[i] = {};
        for (var d = 0; d < i.length; d++)
          a[i][i.charAt(d)] = d;
      }
      return a[i][c];
    }
    var s = {
      compressToBase64: function(i) {
        if (i == null) return "";
        var c = s._compress(i, 6, function(d) {
          return o.charAt(d);
        });
        switch (c.length % 4) {
          default:
          case 0:
            return c;
          case 1:
            return c + "===";
          case 2:
            return c + "==";
          case 3:
            return c + "=";
        }
      },
      decompressFromBase64: function(i) {
        return i == null ? "" : i == "" ? null : s._decompress(i.length, 32, function(c) {
          return u(o, i.charAt(c));
        });
      },
      compressToUTF16: function(i) {
        return i == null ? "" : s._compress(i, 15, function(c) {
          return n(c + 32);
        }) + " ";
      },
      decompressFromUTF16: function(i) {
        return i == null ? "" : i == "" ? null : s._decompress(i.length, 16384, function(c) {
          return i.charCodeAt(c) - 32;
        });
      },
      //compress into uint8array (UCS-2 big endian format)
      compressToUint8Array: function(i) {
        for (var c = s.compress(i), d = new Uint8Array(c.length * 2), f = 0, h = c.length; f < h; f++) {
          var y = c.charCodeAt(f);
          d[f * 2] = y >>> 8, d[f * 2 + 1] = y % 256;
        }
        return d;
      },
      //decompress from uint8array (UCS-2 big endian format)
      decompressFromUint8Array: function(i) {
        if (i == null)
          return s.decompress(i);
        for (var c = new Array(i.length / 2), d = 0, f = c.length; d < f; d++)
          c[d] = i[d * 2] * 256 + i[d * 2 + 1];
        var h = [];
        return c.forEach(function(y) {
          h.push(n(y));
        }), s.decompress(h.join(""));
      },
      //compress into a string that is already URI encoded
      compressToEncodedURIComponent: function(i) {
        return i == null ? "" : s._compress(i, 6, function(c) {
          return r.charAt(c);
        });
      },
      //decompress from an output of compressToEncodedURIComponent
      decompressFromEncodedURIComponent: function(i) {
        return i == null ? "" : i == "" ? null : (i = i.replace(/ /g, "+"), s._decompress(i.length, 32, function(c) {
          return u(r, i.charAt(c));
        }));
      },
      compress: function(i) {
        return s._compress(i, 16, function(c) {
          return n(c);
        });
      },
      _compress: function(i, c, d) {
        if (i == null) return "";
        var f, h, y = {}, L = {}, S = "", F = "", R = "", O = 2, T = 3, E = 2, v = [], l = 0, g = 0, p;
        for (p = 0; p < i.length; p += 1)
          if (S = i.charAt(p), Object.prototype.hasOwnProperty.call(y, S) || (y[S] = T++, L[S] = !0), F = R + S, Object.prototype.hasOwnProperty.call(y, F))
            R = F;
          else {
            if (Object.prototype.hasOwnProperty.call(L, R)) {
              if (R.charCodeAt(0) < 256) {
                for (f = 0; f < E; f++)
                  l = l << 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++;
                for (h = R.charCodeAt(0), f = 0; f < 8; f++)
                  l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
              } else {
                for (h = 1, f = 0; f < E; f++)
                  l = l << 1 | h, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = 0;
                for (h = R.charCodeAt(0), f = 0; f < 16; f++)
                  l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
              }
              O--, O == 0 && (O = Math.pow(2, E), E++), delete L[R];
            } else
              for (h = y[R], f = 0; f < E; f++)
                l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
            O--, O == 0 && (O = Math.pow(2, E), E++), y[F] = T++, R = String(S);
          }
        if (R !== "") {
          if (Object.prototype.hasOwnProperty.call(L, R)) {
            if (R.charCodeAt(0) < 256) {
              for (f = 0; f < E; f++)
                l = l << 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++;
              for (h = R.charCodeAt(0), f = 0; f < 8; f++)
                l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
            } else {
              for (h = 1, f = 0; f < E; f++)
                l = l << 1 | h, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = 0;
              for (h = R.charCodeAt(0), f = 0; f < 16; f++)
                l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
            }
            O--, O == 0 && (O = Math.pow(2, E), E++), delete L[R];
          } else
            for (h = y[R], f = 0; f < E; f++)
              l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
          O--, O == 0 && (O = Math.pow(2, E), E++);
        }
        for (h = 2, f = 0; f < E; f++)
          l = l << 1 | h & 1, g == c - 1 ? (g = 0, v.push(d(l)), l = 0) : g++, h = h >> 1;
        for (; ; )
          if (l = l << 1, g == c - 1) {
            v.push(d(l));
            break;
          } else g++;
        return v.join("");
      },
      decompress: function(i) {
        return i == null ? "" : i == "" ? null : s._decompress(i.length, 32768, function(c) {
          return i.charCodeAt(c);
        });
      },
      _decompress: function(i, c, d) {
        var f = [], h = 4, y = 4, L = 3, S = "", F = [], R, O, T, E, v, l, g, p = { val: d(0), position: c, index: 1 };
        for (R = 0; R < 3; R += 1)
          f[R] = R;
        for (T = 0, v = Math.pow(2, 2), l = 1; l != v; )
          E = p.val & p.position, p.position >>= 1, p.position == 0 && (p.position = c, p.val = d(p.index++)), T |= (E > 0 ? 1 : 0) * l, l <<= 1;
        switch (T) {
          case 0:
            for (T = 0, v = Math.pow(2, 8), l = 1; l != v; )
              E = p.val & p.position, p.position >>= 1, p.position == 0 && (p.position = c, p.val = d(p.index++)), T |= (E > 0 ? 1 : 0) * l, l <<= 1;
            g = n(T);
            break;
          case 1:
            for (T = 0, v = Math.pow(2, 16), l = 1; l != v; )
              E = p.val & p.position, p.position >>= 1, p.position == 0 && (p.position = c, p.val = d(p.index++)), T |= (E > 0 ? 1 : 0) * l, l <<= 1;
            g = n(T);
            break;
          case 2:
            return "";
        }
        for (f[3] = g, O = g, F.push(g); ; ) {
          if (p.index > i)
            return "";
          for (T = 0, v = Math.pow(2, L), l = 1; l != v; )
            E = p.val & p.position, p.position >>= 1, p.position == 0 && (p.position = c, p.val = d(p.index++)), T |= (E > 0 ? 1 : 0) * l, l <<= 1;
          switch (g = T) {
            case 0:
              for (T = 0, v = Math.pow(2, 8), l = 1; l != v; )
                E = p.val & p.position, p.position >>= 1, p.position == 0 && (p.position = c, p.val = d(p.index++)), T |= (E > 0 ? 1 : 0) * l, l <<= 1;
              f[y++] = n(T), g = y - 1, h--;
              break;
            case 1:
              for (T = 0, v = Math.pow(2, 16), l = 1; l != v; )
                E = p.val & p.position, p.position >>= 1, p.position == 0 && (p.position = c, p.val = d(p.index++)), T |= (E > 0 ? 1 : 0) * l, l <<= 1;
              f[y++] = n(T), g = y - 1, h--;
              break;
            case 2:
              return F.join("");
          }
          if (h == 0 && (h = Math.pow(2, L), L++), f[g])
            S = f[g];
          else if (g === y)
            S = O + O.charAt(0);
          else
            return null;
          F.push(S), f[y++] = O + S.charAt(0), h--, O = S, h == 0 && (h = Math.pow(2, L), L++);
        }
      }
    };
    return s;
  }();
  e != null ? e.exports = t : typeof angular != "undefined" && angular != null && angular.module("LZString", []).factory("LZString", function() {
    return t;
  });
})(be);
var wt = be.exports;
let ie = 0;
function Ct(e, t) {
  return new Promise((n, o) => {
    if (ie > 5) {
      console.error("The dsn is invalid."), ie = 0, o();
      return;
    }
    const r = e.indexOf("?") === -1 ? "?" : "&", a = `${e}${r}data=${wt.compressToEncodedURIComponent(ze(t))}`;
    let u = new Image();
    u.src = a, u.onload = function() {
      console.log("Tracking data sent successfully!"), n(), ie = 0, u = null;
    }, u.onerror = function(s) {
      console.error("Failed to send tracking data."), ie++, o(s), u = null;
    };
  });
}
function It(e, t) {
  if (typeof navigator != "undefined")
    return navigator.sendBeacon && navigator.sendBeacon(e, JSON.stringify(t)), Promise.resolve();
}
function St(e, t) {
  return new Promise((n, o) => {
    const r = new XMLHttpRequest();
    r.open("post", e), r.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), r.withCredentials = !0, r.send(ze(t)), r.addEventListener("load", (a) => {
      const u = a.target;
      if (!(u.status >= 200 && u.status < 300))
        return o(a);
      n();
    });
  });
}
function At(e, t) {
  return fetch(e, {
    method: "POST",
    body: JSON.stringify(t),
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    credentials: "include"
  });
}
const Te = typeof Buffer == "function";
typeof TextDecoder == "function" && new TextDecoder();
const Fe = typeof TextEncoder == "function" ? new TextEncoder() : void 0, Nt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", z = Array.prototype.slice.call(Nt);
((e) => {
  let t = {};
  return e.forEach((n, o) => t[n] = o), t;
})(z);
const U = String.fromCharCode.bind(String);
typeof Uint8Array.from == "function" && Uint8Array.from.bind(Uint8Array);
const Lt = (e) => e.replace(/=/g, "").replace(/[+\/]/g, (t) => t == "+" ? "-" : "_"), Ut = (e) => {
  let t, n, o, r, a = "";
  const u = e.length % 3;
  for (let s = 0; s < e.length; ) {
    if ((n = e.charCodeAt(s++)) > 255 || (o = e.charCodeAt(s++)) > 255 || (r = e.charCodeAt(s++)) > 255)
      throw new TypeError("invalid character found");
    t = n << 16 | o << 8 | r, a += z[t >> 18 & 63] + z[t >> 12 & 63] + z[t >> 6 & 63] + z[t & 63];
  }
  return u ? a.slice(0, u - 3) + "===".substring(u) : a;
}, Xe = typeof btoa == "function" ? (e) => btoa(e) : Te ? (e) => Buffer.from(e, "binary").toString("base64") : Ut, Pt = Te ? (e) => Buffer.from(e).toString("base64") : (e) => {
  let n = [];
  for (let o = 0, r = e.length; o < r; o += 4096)
    n.push(U.apply(null, e.subarray(o, o + 4096)));
  return Xe(n.join(""));
}, Mt = (e) => {
  if (e.length < 2) {
    var t = e.charCodeAt(0);
    return t < 128 ? e : t < 2048 ? U(192 | t >>> 6) + U(128 | t & 63) : U(224 | t >>> 12 & 15) + U(128 | t >>> 6 & 63) + U(128 | t & 63);
  } else {
    var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
    return U(240 | t >>> 18 & 7) + U(128 | t >>> 12 & 63) + U(128 | t >>> 6 & 63) + U(128 | t & 63);
  }
}, _t = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, Dt = (e) => e.replace(_t, Mt), He = Te ? (e) => Buffer.from(e, "utf8").toString("base64") : Fe ? (e) => Pt(Fe.encode(e)) : (e) => Xe(Dt(e)), q = (e, t = !1) => t ? Lt(He(e)) : He(e), x = () => Date.now(), Ft = (e) => e instanceof HTMLScriptElement || e instanceof HTMLLinkElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLAudioElement;
function k(e) {
  let t = 0;
  if (e.length === 0) return t;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    t = (t << 5) - t + o, t |= 0;
  }
  return t;
}
function Ht(e) {
  switch (e) {
    case m.JAVASCRIPT:
    case m.UNKNOWN:
    case m.UNKNOWN_FUNCTION:
    case m.REACT:
    case m.VUE:
      return I.CODE_ERROR;
    case m.PROMISE:
      return I.UNHANDLEDREJECTION;
    case m.HTTP:
      return I.FETCH;
    case m.PERF:
    case m.LOG:
      return I.CONSOLE;
    case m.RESOURCE:
      return I.RESOURCE;
    case m.ROUTE:
      return I.ROUTE;
    default:
      return I.CUSTOMER;
  }
}
function $t(e) {
  switch (e) {
    case m.JAVASCRIPT:
    case m.UNKNOWN:
    case m.UNKNOWN_FUNCTION:
      return C.Exception;
    case m.REACT:
    case m.VUE:
      return C.Lifecycle;
    case m.PROMISE:
      return C.Exception;
    case m.HTTP:
      return C.Http;
    case m.PERF:
    case m.LOG:
      return C.Debug;
    case m.RESOURCE:
      return C.Http;
    case m.ROUTE:
      return C.Lifecycle;
  }
}
function Bt(e) {
  switch (e) {
    case m.PROMISE:
    case m.UNKNOWN:
    case m.UNKNOWN_FUNCTION:
    case m.JAVASCRIPT:
      return _.CODE_ERROR;
    case m.REACT:
    case m.VUE:
    case m.ROUTE:
      return _.EVENT;
    case m.PERF:
      return _.PERF;
    case m.HTTP:
      return _.FETCH;
    case m.RESOURCE:
      return _.RESOURCE;
    default:
      return _.CUSTOMER;
  }
}
function kt(e) {
  let t = D.info;
  return (e.LCPRating === w.POOR || e.FIDRating === w.POOR || e.FCPRating === w.POOR || e.TTFBRating === w.POOR || e.CLSRating === w.POOR || e.INPRating === w.POOR) && (t = D.error), (e.LCPRating === w.NEEDS_IMPROVEMENT || e.CLSRating === w.NEEDS_IMPROVEMENT || e.FCPRating === w.NEEDS_IMPROVEMENT || e.FIDRating === w.NEEDS_IMPROVEMENT || e.INPRating === w.NEEDS_IMPROVEMENT || e.TTFBRating === w.NEEDS_IMPROVEMENT) && (t = D.warn), t;
}
function Wt(e) {
  switch (e) {
    case b.High:
    case b.Critical:
    case b.Error:
      return D.error;
    case b.Warning:
      return D.warn;
    case b.Debug:
    case b.Low:
      return D.debug;
    default:
      return D.info;
  }
}
function $e(e, t) {
  return {
    appId: e.appId,
    pagePath: globalThis.location.pathname,
    onError: (n) => {
      e.debug && console.log("[onFetchError] message: ", n);
      const o = {
        dataId: k(`${n.url}-${n.method}-${n.status}-${n.statusText}`),
        name: `${t}-error`,
        level: b.Critical,
        message: "",
        time: x(),
        type: m.HTTP
      }, r = Ce(re({}, o), {
        url: n.url,
        status: n.status,
        message: n.statusText,
        method: n.method,
        body: n.body,
        elapsedTime: n.elapsedTime,
        httpType: t
      });
      e.pushTraceQueue(e.setTraceData(r));
    },
    onBefore: (n) => {
      e.saveBreadcrumb({
        name: t,
        level: b.Normal,
        type: I.FETCH,
        category: C.Http,
        message: n.url,
        time: x(),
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
        level: b.Normal,
        type: I.FETCH,
        category: C.Http,
        message: n.status + " " + n.statusText,
        time: x(),
        response: {
          status: n.status,
          statusText: n.statusText
        }
      });
    }
  };
}
function ue() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    var t = Math.random() * 16 | 0, n = e == "x" ? t : t & 3 | 8;
    return n.toString(16);
  });
}
function ze(e) {
  const t = /* @__PURE__ */ new Set(), n = JSON.stringify(e, function(o, r) {
    return t.has(r) ? "" : (typeof r == "object" && t.add(r), r);
  });
  return t.clear(), n;
}
function Ze({ appId: e, herf: t, pagePath: n }) {
  const o = ue(), r = ue(), a = "v1.0.0", u = 1, s = String(q(o)), i = String(q(r)), c = 1, d = String(q(e)), f = String(q(a)), h = String(q(n)), y = String(q(t));
  return `${u}-${s}-${i}-${c}-${d}-${f}-${h}-${y}`;
}
function Vt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e) ? K.MOBILE : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) && !/Mobile/i.test(e) ? K.PC : /Version\/[\d\.]+.*Chrome/.test(e) ? K.WEBVIEW : /miniProgram/i.test(e) ? K.MINI_PROGRAM : K.UNKNOWN;
}
function qt() {
  const e = navigator.userAgent || navigator.vendor || globalThis.opera;
  return /Android/i.test(e) ? Z.ANDROID_H5 : /iPhone|iPad|iPod/i.test(e) ? Z.IOS_H5 : /Chrome|Firefox|Safari|Opera|IE|Edge/i.test(e) ? Z.BROWSER_H5 : Z.PC_H5;
}
function Be() {
  return new Promise((e, t) => {
    var o;
    const n = (o = globalThis.indexedDB) == null ? void 0 : o.open("_LOG_SDK_DATABASE_", 1);
    n.onerror = (r) => {
      t(r);
    }, n.onupgradeneeded = () => {
      const r = n.result;
      if (!r.objectStoreNames.contains("logs")) {
        const a = r.createObjectStore("logs", { keyPath: "traceId" });
        a.transaction.oncomplete = () => e(n.result);
      }
    }, n.onsuccess = () => {
      const r = n.result;
      n.transaction ? n.transaction.oncomplete = () => e(r) : e(r);
    };
  });
}
var B, M;
const ye = class ye {
  constructor(t) {
    fe(this, B);
    fe(this, M);
    V(this, B, []), V(this, M, {}), this.sendTimer = 100, this.perfData = {
      id: ""
    }, this.dsn = "", this.resources = [], this.sendType = Y.img, this.debug = !1, this.breadcrumb = [], this.userAgent = navigator == null ? void 0 : navigator.userAgent, this.browserType = Vt(), this.clientType = qt(), this.fpId = "", this.appId = "", this.pageId = "", this.maxBreadcrumbs = 10, this.debug = !!t.debug, this.maxBreadcrumbs = t.maxBreadcrumbs || 10, this.pageId = ue(), this.dsn = t.dsn || globalThis.location.origin, this.appId = t.appId, this.fpId = Ot("TraceCourse"), this.perfData = {
      id: yt()
    }, this.observer = new PerformanceObserver((n) => {
      n.getEntries().forEach((o) => {
        this.debug && console.log(`name    : ${o.name}`), this.debug && console.log(`type    : ${o.entryType}`), this.debug && console.log(`duration: ${o.duration}`), o.entryType === "resource" && this.handleObserverResource(o);
      });
    });
  }
  get traceQueue() {
    return H(this, B);
  }
  handleObserverResource(t) {
    let n = b.Info;
    if (t.duration > 1e3 && t.duration < 1500 ? n = b.Warning : t.duration > 1500 && (n = b.Error), t.duration > 1e3) {
      let o = {
        dataId: k(`${t.entryType}-${t.name}`),
        url: t.name,
        name: `${t.entryType}-duration-${t.initiatorType}`,
        type: m.PERF,
        level: n,
        message: `duration:${Math.round(t.duration)}`,
        time: x()
      };
      this.resources.push(o), this.pushTraceQueue(this.setTraceData(o));
    }
  }
  createPerfReport({
    perfBeforeSend: t,
    perfOnSend: n
  }) {
    const o = (r) => {
      this.perfData = re(re({}, this.perfData), bt(r));
    };
    return setTimeout(() => {
      (PerformanceObserver && PerformanceObserver.supportedEntryTypes || []).indexOf("layout-shift") !== -1 ? globalThis.addEventListener(
        "visibilitychange",
        () => Q(this, null, function* () {
          document.visibilityState === "hidden" && (t == null || t(this.perfData), this.debug && console.log("hidden", this.perfData), yield this.send(this.setTraceData(this.perfData)), n == null || n());
        }),
        { capture: !0, once: !0 }
      ) : globalThis.addEventListener(
        "pagehide",
        () => Q(this, null, function* () {
          t == null || t(this.perfData), this.debug && console.log("pagehide", this.perfData), yield this.send(this.setTraceData(this.perfData)), n == null || n();
        }),
        { capture: !0, once: !0 }
      );
    }), o;
  }
  runSendAsync() {
    this.timerId || (this.debug && console.log("[send queue start]"), this.timerId = setInterval(() => {
      const t = H(this, B).shift();
      if (!t) {
        this.debug && console.log("[send queue end]"), clearInterval(this.timerId), this.timerId = void 0;
        return;
      }
      this.send(t), this.debug && console.log("[data]: ", t);
    }, this.sendTimer));
  }
  // 日志打印
  log(t) {
    this.saveBreadcrumb(
      Object.assign(
        {
          name: "customer-log",
          level: t.level,
          type: Ht(t.type),
          category: $t(t.type),
          message: t.message,
          time: x()
        },
        t
      )
    ), this.debug && console.log(`log: ${JSON.stringify(t)}`), this.pushTraceQueue(this.setTraceData(t));
  }
  // 普通日志
  info(t, n) {
    this.log({
      name: "customer-info",
      type: m.LOG,
      level: b.Info,
      message: t,
      time: x(),
      dataId: k(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 警告日志
  warn(t, n) {
    this.log({
      name: "customer-warn",
      type: m.LOG,
      level: b.Warning,
      message: t,
      time: x(),
      dataId: k(`${t}|${n || ""}`),
      tag: n
    });
  }
  // 错误日志
  error(t, n) {
    this.log({
      name: "customer-error",
      type: m.LOG,
      level: b.Error,
      message: t,
      time: x(),
      dataId: k(`${t}|${n || ""}`),
      tag: n
    });
  }
  pageView(t, n) {
    this.pushTraceQueue(
      this.setTraceData({
        name: "page-view",
        type: m.ROUTE,
        level: b.Info,
        message: n || "",
        time: x(),
        dataId: k(`${t}|${n || ""}`),
        route: t
      })
    );
  }
  send(t) {
    switch (this.sendType) {
      case Y.beacon:
        return It(this.dsn, t);
      case Y.fetch:
        return At(this.dsn, t);
      case Y.xhr:
        return St(this.dsn, t);
      default:
        return Ct(this.dsn, t);
    }
  }
  setTraceData(t) {
    var s, i, c, d;
    let n = _.CONSOLE, o = D.debug, r, a;
    t.dataId && (n = Bt(t.type), o = Wt(t.level), r = t), t.id && (n = _.PERF, o = kt(t), a = t);
    const u = {
      type: n,
      level: o,
      createdAt: x(),
      updatedAt: x(),
      data: r,
      perf: a,
      breadcrumbs: this.breadcrumb,
      traceId: ue(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId,
      uid: (s = H(this, M)) == null ? void 0 : s.uid,
      userName: (i = H(this, M)) == null ? void 0 : i.userName,
      email: (c = H(this, M)) == null ? void 0 : c.email,
      phone: (d = H(this, M)) == null ? void 0 : d.phone,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId
    };
    return this.debug && console.log("[setTraceData]traceData: ", u), u;
  }
  saveError(t) {
    const n = t.target || t.srcElement, o = Ft(n);
    let r, a;
    if (!o)
      r = {
        dataId: -1,
        name: "script-error",
        level: b.Error,
        message: t.message,
        time: x(),
        type: m.JAVASCRIPT,
        stack: t.error.stack
      }, a = {
        name: t.error.name,
        type: I.CODE_ERROR,
        category: C.Exception,
        level: b.Error,
        message: t.message,
        stack: t.error.stack,
        time: x()
      };
    else {
      const u = n.nodeName, s = n.getAttribute("src") || n.getAttribute("href");
      r = {
        dataId: k(`${u}${t.message}${s}`),
        name: "resource-load-error",
        level: b.Error,
        message: t.message,
        time: x(),
        type: m.RESOURCE
      }, a = {
        name: r.name,
        type: I.RESOURCE,
        category: C.Exception,
        level: b.Warning,
        message: t.message,
        time: x()
      };
    }
    this.resources.push(r), this.breadcrumb.push(a), this.pushTraceQueue(this.setTraceData(r));
  }
  saveBreadcrumb(t) {
    this.breadcrumb.push(t), this.breadcrumb.length > this.maxBreadcrumbs && this.breadcrumb.shift();
  }
  setUserInfo(t) {
    V(this, M, t);
  }
  clearUserInfo() {
    V(this, M, {});
  }
  clearQueue() {
    V(this, B, []);
  }
  pushTraceQueue(t) {
    H(this, B).push(t), this.runSendAsync();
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
      var s;
      let o = n.target, r = [];
      for (; o.nodeName !== "HTML"; )
        o.id ? r.push(`#${o.id}`) : (s = o.classList) != null && s.length ? r.push(`.${Array.from(o.classList).join(".")}`) : r.push(o.nodeName), o = o.parentNode;
      let a = "";
      for (let i = r.length - 1; i >= 0; i--)
        a += r[i] + (i > 0 ? ">" : "");
      const u = {
        name: "click",
        level: b.Normal,
        type: I.CLICK,
        category: C.User,
        message: a,
        time: x()
      };
      t == null || t(u), this.saveBreadcrumb(u);
    });
  }
  // 初始化 SDK
  static init(t) {
    const n = new ye(t);
    return n.observer.observe({
      entryTypes: ["resource"]
    }), globalThis.$trace = n, globalThis.fetch = Kt($e(n, "fetch")), globalThis.XMLHttpRequest = Jt($e(n, "xhr")), Tt(
      n.createPerfReport({
        perfOnSend: t.perfOnSend,
        perfBeforeSend: t.perfBeforeSend
      })
    ), globalThis.onbeforeunload && (globalThis.onbeforeunload = (o) => Q(this, null, function* () {
      try {
        const a = (yield Be()).transaction("logs", "readwrite").objectStore("logs");
        for (const u of n.traceQueue)
          a.add(u);
      } catch (r) {
        console.error(r);
      }
    })), Be().then((o) => {
      const a = o.transaction("logs", "readwrite").objectStore("logs").getAll();
      a.onsuccess = (u) => {
        const s = u.target.result;
        for (const i of s)
          n.pushTraceQueue(i);
        o.transaction("logs", "readwrite").objectStore("logs").clear();
      };
    }), n;
  }
};
B = new WeakMap(), M = new WeakMap();
let me = ye;
const { fetch: jt } = globalThis, Kt = ({ appId: e, pagePath: t, onError: n, onBefore: o, onAfter: r }) => {
  function a(...u) {
    return Q(this, null, function* () {
      let [s, i] = u;
      const c = x();
      let d;
      u[0] instanceof Request ? s = new URL(s.url) : /^http(s):\/\//.test(u[0]) ? s = new URL(u[0]) : u[0].startsWith("//") ? s = new URL(`${globalThis.location.protocol}${u[0]}`) : (s = new URL(globalThis.location.href), s.pathname = u[0]), i || (i = {}), i.headers || (i.headers = {}), i.headers.sw8 = Ze({
        appId: e,
        herf: s.href,
        pagePath: t
      });
      try {
        o && o({ url: s, method: i.method, options: i }), console.log(s), d = yield jt(s, i), r && r(d);
      } catch (f) {
      }
      if (d)
        return d.ok && d.status >= 200 && d.status < 300 || n({
          url: s,
          status: d.status,
          statusText: d.statusText,
          method: i.method,
          body: i.body,
          elapsedTime: x() - c
        }), d;
    });
  }
  return a;
};
function Gt(e, { method: t, onError: n, onBefore: o, onAfter: r }) {
  const a = (u) => {
    const s = u.target;
    n && n({
      url: s.responseURL,
      status: s.status,
      statusText: s.statusText,
      method: t,
      body: e.body,
      elapsedTime: u.loaded
    });
  };
  e.addEventListener("loadstart", (u) => {
    const s = u.target;
    o && o({
      url: s.responseURL,
      method: s.response.method,
      options: s.getAllResponseHeaders()
    });
  }), e.addEventListener("load", (u) => {
    const s = u.target;
    s.status >= 200 && s.status < 300 || a(u);
  }), e.addEventListener("loadend", (u) => {
    const s = u.target;
    r && r(s.response);
  }), e.addEventListener("error", a), e.addEventListener("abort", a), e.addEventListener("timeout", a);
}
const Jt = ({ appId: e, pagePath: t, onError: n, onBefore: o, onAfter: r }) => {
  const a = XMLHttpRequest.prototype.open, u = XMLHttpRequest.prototype.send;
  return XMLHttpRequest.prototype.open = function(s, i, ...c) {
    let d;
    typeof i == "string" ? /^http(s):\/\//.test(i) ? d = new URL(i) : i.startsWith("//") ? d = new URL(`${globalThis.location.protocol}${i}`) : (d = new URL(globalThis.location.href), d.pathname = i) : d = i, Gt(this, {
      method: s,
      onError: n,
      onBefore: o,
      onAfter: r
    }), a.call(this, s, i, ...c), this.setRequestHeader(
      "sw8",
      Ze({
        appId: e,
        herf: d.href,
        pagePath: t
      })
    );
  }, XMLHttpRequest.prototype.send = function(s) {
    this.body = s, u.call(this, s);
  }, XMLHttpRequest;
};
var _ = /* @__PURE__ */ ((e) => (e.PAGE_VIEW = "PageView", e.EVENT = "EVENT", e.PERF = "Performance", e.RESOURCE = "Resource", e.ACTION = "Action", e.FETCH = "Fetch", e.CODE_ERROR = "CodeError", e.CONSOLE = "Console", e.CUSTOMER = "Customer", e))(_ || {}), K = /* @__PURE__ */ ((e) => (e.MOBILE = "mobile", e.PC = "pc", e.WEBVIEW = "webview", e.MINI_PROGRAM = "miniProgram", e.UNKNOWN = "unknown", e))(K || {}), D = /* @__PURE__ */ ((e) => (e.error = "error", e.warn = "warn", e.info = "info", e.debug = "debug", e))(D || {}), Z = /* @__PURE__ */ ((e) => (e.ANDROID_H5 = "android", e.IOS_H5 = "ios", e.PC_H5 = "pc", e.BROWSER_H5 = "browser", e))(Z || {}), C = /* @__PURE__ */ ((e) => (e.Http = "http", e.User = "user", e.Debug = "debug", e.Exception = "exception", e.Lifecycle = "lifecycle", e))(C || {}), I = /* @__PURE__ */ ((e) => (e.ROUTE = "Route", e.CLICK = "UI.Click", e.CONSOLE = "Console", e.FETCH = "Fetch", e.UNHANDLEDREJECTION = "Unhandledrejection", e.RESOURCE = "Resource", e.CODE_ERROR = "Code Error", e.CUSTOMER = "Customer", e))(I || {}), b = /* @__PURE__ */ ((e) => (e.Else = "else", e.Error = "error", e.Warning = "warning", e.Info = "info", e.Debug = "debug", e.Low = "low", e.Normal = "normal", e.High = "high", e.Critical = "critical", e))(b || {}), m = /* @__PURE__ */ ((e) => (e.UNKNOWN = "UNKNOWN", e.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", e.JAVASCRIPT = "JAVASCRIPT", e.LOG = "LOG", e.HTTP = "HTTP", e.RESOURCE = "RESOURCE", e.PROMISE = "PROMISE", e.ROUTE = "ROUTE", e.PERF = "PERF", e.VUE = "VUE", e.REACT = "REACT", e))(m || {}), w = /* @__PURE__ */ ((e) => (e.GOOD = "good", e.NEEDS_IMPROVEMENT = "needs improvement", e.POOR = "poor", e))(w || {}), Y = /* @__PURE__ */ ((e) => (e.fetch = "fetch", e.xhr = "xhr", e.beacon = "beacon", e.img = "img", e))(Y || {});
let j;
const Qt = (e) => {
  if (!e.appId) {
    console.error(new Error("appId is required"));
    return;
  }
  return j && j.appId === e.appId || (j = me.init(e), e.debug && console.log("instance: ", j)), j;
};
globalThis.$traceInit = Qt;
export {
  Qt as init
};
