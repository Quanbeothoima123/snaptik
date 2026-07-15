(() => {
  var e = [
      ,
      (e, t, r) => {
        const n = r(2);
        e.exports = (function () {
          let e = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
            t = /[\/\?<>\\:\*\|"~]/g,
            r = /[\x00-\x1f\x80-\x9f]/g,
            o = /^\.+/,
            i = /^(.+)\.([a-z0-9]{1,4})$/i,
            a = /^[^.!?]+/i,
            c =
              "nbsp,iexcl,cent,pound,curren,yen,brvbar,sect,uml,copy,ordf,laquo,not,shy,reg,macr,deg,plusmn,sup2,sup3,acute,micro,para,middot,cedil,sup1,ordm,raquo,frac14,frac12,frac34,iquest,Agrave,Aacute,Acirc,Atilde,Auml,Aring,AElig,Ccedil,Egrave,Eacute,Ecirc,Euml,Igrave,Iacute,Icirc,Iuml,ETH,Ntilde,Ograve,Oacute,Ocirc,Otilde,Ouml,times,Oslash,Ugrave,Uacute,Ucirc,Uuml,Yacute,THORN,szlig,agrave,aacute,acirc,atilde,auml,aring,aelig,ccedil,egrave,eacute,ecirc,euml,igrave,iacute,icirc,iuml,eth,ntilde,ograve,oacute,ocirc,otilde,ouml,divide,oslash,ugrave,uacute,ucirc,uuml,yacute,thorn,yuml".split(
                ",",
              ),
            s = [
              ["amp", "quot", "lt", "gt"],
              [38, 34, 60, 62],
            ],
            u = /&([^;]{2,6});/g,
            l = /\r?\n/g,
            _ = /[\*\?"]/g,
            d = /</g,
            f = />/g,
            m = /[\s\t\uFEFF\xA0]+/g,
            p = /(\.|!|\?|_|,|\-|:|\+){2,}/g,
            h = /[\.,:;\/\-_\+=']$/g,
            g = 50,
            $ = function (t) {
              return t.replace(e, "");
            },
            v = function (e) {
              return e.match(i);
            },
            b = function (e) {
              var t = /\\(\\u[0-9a-f]{4})/g;
              try {
                return JSON.parse(JSON.stringify(e).replace(t, "$1"));
              } catch (t) {
                return e;
              }
            },
            w = function (e) {
              return e.replace(u, function (e, t) {
                var r = null;
                if ("#" === t[0])
                  return (
                    (r = parseInt(t.substr(1))),
                    isNaN(r) ? "" : String.fromCharCode(r)
                  );
                var n = s[0].indexOf(t);
                return -1 !== n
                  ? ((r = s[1][n]), String.fromCharCode(r))
                  : -1 !== (n = c.indexOf(t))
                    ? ((r = n + 160), String.fromCharCode(r))
                    : "";
              });
            };
          return {
            t: function (e, t, r, n, o) {
              o = o || "";
              const i = n ? ".mp4" : ".jpeg";
              t = t ? `${t}_` : "";
              let a = "_bulk",
                c;
              if ((r = r ? `_${this.i(r)}` : "")) c = this.u(t + r, o) + a + i;
              else if (e)
                try {
                  let r = new URL(e);
                  c =
                    null == r.searchParams.get("br")
                      ? t +
                        r.pathname.split("/")[1] +
                        "_" +
                        (r.pathname.split("/")[3] || "") +
                        a +
                        i
                      : t +
                        r.searchParams.get("br") +
                        "_" +
                        r.searchParams.get("bt") +
                        a +
                        i;
                } catch (e) {}
              return (
                c || (c = t + Math.round(1e5 * Math.random()) + a + i),
                c
              );
            },
            u(e, t) {
              if (e.indexOf(n.l) > 0) {
                let [r, o] = e.split(n.l);
                return r.slice(0, g) + "_" + t + n.l + o;
              }
              return e.slice(0, g) + "_" + t;
            },
            i: function (e) {
              if (!e) return "";
              e = b(e);
              try {
                e = decodeURIComponent(e);
              } catch (t) {
                e = unescape(e);
              }
              return (
                (e = (e = w(e)).replace(l, " ")),
                (e = (e = (e = $(e))
                  .replace(_, "")
                  .replace(d, "(")
                  .replace(f, ")")
                  .replace(m, " ")
                  .replace(p, "$1")
                  .replace(t, "_")
                  .replace(r, "")
                  .replace(o, "")
                  .replace(h, "")).replace(/[^\p{L}\p{N}\p{P}\p{Z}^$\n]/gu, ""))
                  .length <= g
                  ? e
                  : (e = (e = e.match(a)) && e[0])
              );
            },
          };
        })();
      },
      (e) => {
        e.exports = (function () {
          return {
            _: "26.1.3",
            m: "260103",
            p: 1,
            h: 2,
            $: 3,
            v: 4,
            k: 5,
            S: 6,
            U: 7,
            O: 1988,
            I: "videos-tab",
            T: "repost-tab",
            P: "favorite-tab",
            F: "liked-tab",
            l: "_SLASH_photo_",
            L: "/photo",
          };
        })();
      },
      (e) => {
        e.exports = (function () {
          return {
            N: function (e, t) {
              t && !Array.isArray(t) && (t = [t]);
              for (
                var r = [],
                  n = { "{": 0, "[": 0 },
                  o = { "}": "{", "]": "[" },
                  i = /[{}\]\[":0-9.,-]/,
                  a = /[\r\n\s\t]/,
                  c = "",
                  s = 0,
                  u;
                (u = e[s]);
                s++
              )
                if ('"' !== u)
                  i.test(u)
                    ? ((c += u),
                      "{" === u || "[" === u
                        ? (n["{"] || n["["] || (c = u), n[u]++)
                        : ("}" !== u && "]" !== u) ||
                          (n[o[u]]--, n["{"] || n["["] || r.push(c)))
                    : "t" === u && "true" === e.substr(s, 4)
                      ? ((c += "true"), (s += 3))
                      : "f" === u && "false" === e.substr(s, 5)
                        ? ((c += "false"), (s += 4))
                        : "n" === u && "null" === e.substr(s, 4)
                          ? ((c += "null"), (s += 3))
                          : a.test(u) || ((n["{"] = 0), (n["["] = 0), (c = ""));
                else {
                  for (var l = s; -1 !== l && (l === s || "\\" === e[l - 1]); )
                    l = e.indexOf('"', l + 1);
                  (-1 === l && (l = e.length - 1),
                    (c += e.substr(s, l - s + 1)),
                    (s = l));
                }
              for (var _ = [], s = 0, d; (d = r[s]); s++)
                if ("{}" !== d && "[]" !== d)
                  try {
                    t
                      ? t.every(function (e) {
                          return e.test(d);
                        }) && _.push(JSON.parse(d))
                      : _.push(JSON.parse(d));
                  } catch (e) {}
              return _;
            },
            A: function () {
              var e,
                t,
                r = "",
                n = "" + parseFloat(navigator.userAgent.match(/\d+\.\d+/)[0]),
                o = navigator.userAgent;
              return (
                -1 !== o.indexOf("Edge") || -1 !== o.indexOf("Edg")
                  ? ((r = "Microsoft Edge"),
                    -1 !== o.indexOf("Edge")
                      ? ((e = o.indexOf("Edge")), (n = o.substring(e + 5)))
                      : ((e = o.indexOf("Edg")), (n = o.substring(e + 4))))
                  : -1 !== (e = o.indexOf("MSIE"))
                    ? ((r = "Microsoft Internet Explorer"),
                      (n = o.substring(e + 5)))
                    : -1 !== o.indexOf("Chrome")
                      ? -1 !== (e = o.indexOf("Chrome")) &&
                        ((r = "Chrome"), (n = o.substring(e + 7)))
                      : -1 !== o.indexOf("Safari")
                        ? -1 !== (e = o.indexOf("Safari")) &&
                          ((r = "Safari"),
                          (n = o.substring(e + 7)),
                          -1 !== (e = o.indexOf("Version")) &&
                            (n = o.substring(e + 8)))
                        : -1 !== (e = o.indexOf("Firefox")) &&
                          ((r = "Firefox"), (n = o.substring(e + 8))),
                -1 !== (t = n.indexOf(";")) && (n = n.substring(0, t)),
                -1 !== (t = n.indexOf(" ")) && (n = n.substring(0, t)),
                -1 !== (t = n.indexOf(")")) && (n = n.substring(0, t)),
                {
                  browser: r,
                  browser_version: n,
                  full_browser_version: navigator.userAgent.match(/\d+\..+/)[0],
                }
              );
            },
            B: () =>
              Promise.resolve().then(function () {
                return navigator.getBattery ? navigator.getBattery() : 1;
              }),
            R: function (e, t, r) {
              function n(e, n) {
                var o = parseInt(e[t]),
                  i = parseInt(n[t]);
                return r
                  ? o < i
                    ? 1
                    : o > i
                      ? -1
                      : 0
                  : o > i
                    ? 1
                    : o < i
                      ? -1
                      : 0;
              }
              e.sort(n);
            },
          };
        })();
      },
      (e, t, r) => {
        const n = r(2);
        e.exports = (function () {
          return {
            j(e) {
              chrome.tabs.get(e.tabId).then(function (t) {
                if (chrome.runtime.lastError || !t || !t.url) return;
                let r = t.url.match(/tiktok\.com\/@([^/?#]+)/);
                r = r && r[1];
                let n = new URLSearchParams(e.url).get("secUid");
                r &&
                  n &&
                  chrome.storage.local.get("secUids").then((e) => {
                    const t = e.secUids || {};
                    ((t[r] = n), chrome.storage.local.set({ secUids: t }));
                  });
              });
            },
            C: (e) =>
              chrome.storage.local.get("secUids").then((t) => {
                const r = void 0;
                return { secUid: (t.secUids || {})[e] };
              }),
          };
        })();
      },
    ],
    t = {};
  function r(n) {
    var o = t[n];
    if (void 0 !== o) return o.exports;
    var i = (t[n] = { exports: {} });
    return (e[n](i, i.exports, r), i.exports);
  }
  ((() => {
    r.n = (e) => {
      var t = e && e.__esModule ? () => e.default : () => e;
      return (r.d(t, { a: t }), t);
    };
  })(),
    (() => {
      r.d = (e, t) => {
        for (var n in t)
          r.o(t, n) &&
            !r.o(e, n) &&
            Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
      };
    })(),
    (() => {
      r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
    })(),
    (() => {
      var e = r(1),
        t = r.n(e),
        n = r(2),
        o = r.n(n);
      function i(e, t = 16) {
        let r = "",
          n = e.length;
        for (let o = 0; o < t; o++)
          r += e.charAt(Math.floor(Math.random() * n));
        return r;
      }
      const a = {
        D(e) {
          if (
            ((e.filename_by_title = e.filename_by_title
              ? e.filename_by_title
              : t().t(
                  e.video_url || e.photo_url,
                  e.author,
                  e.title,
                  !!e.video_url,
                  e.video_id || e.photo_id,
                )),
            (e.filename_by_url = e.filename_by_url
              ? e.filename_by_url
              : t().t(
                  e.video_url || e.photo_url,
                  e.author,
                  null,
                  !!e.video_url,
                  e.video_id || e.photo_id,
                )),
            (e.filename_by_title = e.filename_by_title.replace(o().l, o().L)),
            (e.filename_by_url = e.filename_by_url.replace(o().l, o().L)),
            !e.str_id)
          ) {
            let t = null;
            (e.video_id && "string" == typeof e.video_id
              ? (t = e.video_id)
              : e.video_id && e.video_id[1] && (t = e.video_id[1]),
              (e.str_id = t));
          }
          return (
            (e.fetch_opt = {}),
            e.video_url &&
              e.video_url.match(/webapp-prime\.(\w+\.)?tiktok\./) &&
              ((e.fetch_opt.credentials = "include"),
              e.video_url.includes("TT-vCache") ||
                (e.video_url += "&__vid=TT-vCache-" + e.str_id)),
            e
          );
        },
        M(e, t, r, n = "aweme/detail") {
          let a = o().q,
            c = "v1",
            s = 1180,
            u = "trill",
            l = Math.round(Date.now() / 1e3),
            _ = {
              aweme_id: e,
              version_name: t,
              version_code: r,
              build_number: t,
              manifest_version_code: r,
              update_version_code: r,
              openudid: i("0123456789abcdef", 16),
              uuid: i("0123456789", 16),
              _rticket: 1e3 * l,
              ts: l,
              device_brand: "Google",
              device_type: "Pixel 4",
              device_platform: "android",
              resolution: "1080*1920",
              dpi: 420,
              os_version: "10",
              os_api: "29",
              carrier_region: "US",
              sys_region: "US",
              region: "US",
              app_name: u,
              app_language: "en",
              language: "en",
              timezone_name: "America/New_York",
              timezone_offset: "-14400",
              channel: "googleplay",
              ac: "wifi",
              mcc_mnc: "310260",
              is_my_cn: 0,
              aid: s,
              ssmix: "a",
              as: "a1qwert123",
              cp: "cbfhckdckkde1",
            };
          return (
            `https://${a}/aweme/${c}/${n}/` +
            Object.keys(_)
              .map((e, t) => `${t > 0 ? "&" : "?"}${e}=${_[e]}`)
              .join("")
          );
        },
        J: (e) =>
          new Promise((t, r) => {
            fetch(e)
              .then((e) => e.json())
              .then((e) => t(e))
              .catch((e) => r(e));
          }),
      };
      var c = r(3),
        s = r.n(c);
      const u = {
          W: {},
          G: (e) =>
            new Promise(function (t, r) {
              chrome.downloads.download(e, function (e) {
                if (chrome.runtime.lastError) return r("runtime.lastError");
                e ? t(e) : r("No downloadId");
              });
            }),
          H: function (e, t) {
            let r = this;
            ((e = a.D(e)),
              new Promise(function (t, n) {
                if (!e.filename_by_title) throw "No filename by title";
                r.G({
                  url: e.video_url || e.photo_url,
                  filename: e.filename_by_title
                    ? e.filename_by_title
                    : e.filename_by_url,
                })
                  .then(t)
                  .catch(n);
              })
                .catch(function (t) {
                  if (!e.filename_by_url) throw "No filename by url";
                  return r.G({
                    url: e.video_url || e.photo_url,
                    filename: e.filename_by_title
                      ? e.filename_by_title
                      : e.filename_by_url,
                  });
                })
                .catch(function (t) {
                  return r.G({ url: e.video_url });
                })
                .then(function (n) {
                  r.W[n] = { time: Date.now(), opts: e, callback: t };
                })
                .catch(function () {
                  t({ status: "error", opts: e });
                }));
          },
          V(e, t) {
            let r = new AbortController(),
              n = r.signal,
              o,
              i = setTimeout(() => r.abort(), 3e3),
              a = e.post_url.replace("photo", "video");
            fetch(a, { signal: n })
              .then((e) => (clearTimeout(i), e.text()))
              .then((r) => {
                let n = s().N(r),
                  o = e.post_url.match(/\/video\/(\d+)/);
                o = o && o[1];
                let i = e.post_url.match(/\/photo\/(\d+)/);
                if (((i = i && i[1]), o)) {
                  let t = n.find(function (e) {
                      return e.ItemModule;
                    }),
                    r;
                  (o && (r = t && t.ItemModule[o]),
                    r || (r = t && Object.values(t.ItemModule)[0]),
                    r
                      ? ((e.video_url =
                          r.video &&
                          (r.video.playAddr || r.video.downloadAddr)),
                        (e.title = r.desc))
                      : ((n = n.filter((e) => e.Bitrate)),
                        s().R(n, "Bitrate", !0),
                        (r = n[0]),
                        r &&
                          (e.video_url =
                            r.PlayAddr &&
                            r.PlayAddr.UrlList &&
                            r.PlayAddr.UrlList[0])));
                } else if (i) {
                  let t = n.filter(function (e) {
                      return e.imageURL;
                    }),
                    r = [];
                  (t &&
                    t.forEach((e) => {
                      e?.imageURL?.urlList[0] && r.push(e.imageURL.urlList[0]);
                    }),
                    r.length && (e.photo_url_list = r));
                }
                return t(e);
              })
              .catch((r) => {
                t(e);
              });
          },
          X: function (e, t, r) {
            let n = this;
            if (!e || (!e.photo_url && !e.video_url && !e.post_url))
              return t({ status: "error" });
            n.V(e, function (e) {
              if (!e || (!e.video_url && !e.photo_url))
                return t({ status: "error" });
              if (e.photo_url_list) {
                let n = [],
                  o = e.filename_by_title,
                  i = e.filename_by_url;
                (e.photo_url_list.forEach((t, r) => {
                  const a = {
                    ...e,
                    filename_by_title: o.replace(".jpeg", `_${r + 1}.jpeg`),
                    filename_by_url: i.replace(".jpeg", `_${r + 1}.jpeg`),
                    photo_url: t,
                  };
                  n.push(a);
                }),
                  chrome.tabs.sendMessage(
                    parseInt(r),
                    { action: "downloadListToZip", list: n },
                    (e) => {
                      t({ status: "success" });
                    },
                  ));
              } else n.H(e, t);
            });
          },
          Y() {
            let e = this;
            chrome.downloads.onChanged.addListener(function (t) {
              if (e.W[t.id]) {
                let r;
                if (
                  t.error &&
                  "USER_CANCELED" === t.error.current &&
                  Date.now() > e.W[t.id].time + 300
                )
                  r = "cancelled";
                else if (t.error) r = "error";
                else {
                  if (!t.state || "complete" !== t.state.current) return;
                  r = "success";
                }
                (e.W[t.id].callback({ status: r, opts: e.W[t.id].opts }),
                  delete e.W[t.id]);
              }
            });
          },
        },
        l = {
          Z: !1,
          K: [],
          ee: null,
          te: null,
          re: 0,
          ne: 0,
          oe: function (e) {
            return e(this.Z);
          },
          Y: function (e) {
            let t = this;
            t.Z ||
              ((t.Z = !0),
              (t.ee = e),
              (t.te = e.sender.tab.id),
              this.ie(t.te, "bulkProcessStarted"),
              t.ee.onMessage.addListener(function (e) {
                "ping" === e
                  ? t.ee.postMessage("pong")
                  : "start" === e.action
                    ? t.ae(e.downloadList)
                    : "stop" === e.action && t.ce();
              }),
              t.ee.onDisconnect.addListener(function () {
                t.ce();
              }));
          },
          ae(e) {
            let t = this;
            ((t.K = e),
              (t.re = e.length),
              t.se({
                ue: function () {
                  t.Z &&
                    (t.ne++, t.ee.postMessage({ type: "step", count: t.ne }));
                },
                le: function () {
                  t.Z && (t.ee.postMessage({ type: "finish" }), t.ce());
                },
              }));
          },
          ce: function () {
            (this.ie(this.te, "bulkProcessFinished"),
              (this.Z = !1),
              (this.K = []),
              (this.ee = null),
              (this.te = null),
              (this.re = 0),
              (this.ne = 0));
          },
          se(e) {
            let t = this;
            if (!t.K.length) return e.le();
            let r = t.K.shift();
            ((r = a.D(r)),
              chrome.tabs.sendMessage(
                t.te,
                { action: "downloadByFetch", data: r },
                function (r) {
                  (r && "success" === r.status && e.ue(), t.se(e));
                },
              ));
          },
          ie: function (e, t) {
            chrome.tabs.query({ url: "https://*.tiktok.com/*" }, function (r) {
              r.forEach(function (r) {
                e !== r.id &&
                  chrome.tabs.sendMessage(r.id, { action: t }, function () {
                    if (chrome.runtime.lastError) return !1;
                  });
              });
            });
          },
        };
      var _ = r(4),
        d = r.n(_);
      const f = void 0;
      ({
        Y() {
          const e = this;
          (e._e(), e.de(), u.Y());
        },
        _e() {
          chrome.runtime.onInstalled.addListener((e) => {
            "update" === e.reason &&
              "2.2" === e.previousVersion &&
              chrome.storage.sync.remove("uid");
          });
        },
        de() {
          (this.fe(), this.me(), this.pe(), this.he());
        },
        he() {
          chrome.tabs.onUpdated.addListener((e, t, r) => {
            t.url &&
              t.url.includes("tiktok.com") &&
              "loading" === t.status &&
              chrome.tabs
                .sendMessage(e, { action: "pageUpdated" })
                .catch((e) => {});
          });
        },
        fe() {
          chrome.runtime.onMessage.addListener(function (e, t, r) {
            switch (e.action) {
              case "openStore":
                chrome.tabs.create({
                  url:
                    "https://chromewebstore.google.com/detail/" +
                    chrome.runtime.id +
                    "/reviews",
                });
                break;
              case "download":
                return (u.X(e.downloadObject, r, t.tab.id), !0);
              case "isBulkInProcess":
                l.oe(r);
                break;
              case "goToDownloadsSettings":
                chrome.tabs.create({ url: "chrome://settings/downloads" });
                break;
              case "updateUrl":
                return (
                  u.V(e.downloadObject, function (e) {
                    r({ downloadObject: e });
                  }),
                  !0
                );
              case "getSecUserid":
                return (
                  d()
                    .C(e.uniqueId)
                    .then((e) => r(e)),
                  !0
                );
              case "dataWithoutWatermark":
                let n = a.M(e.videoId, o()._, o().m, "feed");
                return (
                  a
                    .J(n)
                    .then((e) => r({ success: !0, data: e }))
                    .catch((e) => r({ success: !1, data: e })),
                  !0
                );
              case "get_browser":
                r(s().A());
                break;
              case "get_battery_level":
                return (
                  s()
                    .B()
                    .then((e) => {
                      r(e);
                    }),
                  !0
                );
            }
          });
        },
        me() {
          chrome.runtime.onConnect.addListener(function (e) {
            e.sender.id === chrome.runtime.id &&
              e.name.includes("bulk_download") &&
              l.Y(e);
          });
        },
        pe() {
          chrome.webRequest.onCompleted.addListener(d().j, {
            urls: ["https://www.tiktok.com/api/post/item_list/*"],
            types: ["xmlhttprequest"],
          });
        },
      }).Y();
    })());
})();
