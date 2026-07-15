(() => {
  var t = {
      1: (t, e, n) => {
        const r = n(2);
        t.exports = (function () {
          let t = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
            e = /[\/\?<>\\:\*\|"~]/g,
            n = /[\x00-\x1f\x80-\x9f]/g,
            o = /^\.+/,
            a = /^(.+)\.([a-z0-9]{1,4})$/i,
            i = /^[^.!?]+/i,
            c =
              "nbsp,iexcl,cent,pound,curren,yen,brvbar,sect,uml,copy,ordf,laquo,not,shy,reg,macr,deg,plusmn,sup2,sup3,acute,micro,para,middot,cedil,sup1,ordm,raquo,frac14,frac12,frac34,iquest,Agrave,Aacute,Acirc,Atilde,Auml,Aring,AElig,Ccedil,Egrave,Eacute,Ecirc,Euml,Igrave,Iacute,Icirc,Iuml,ETH,Ntilde,Ograve,Oacute,Ocirc,Otilde,Ouml,times,Oslash,Ugrave,Uacute,Ucirc,Uuml,Yacute,THORN,szlig,agrave,aacute,acirc,atilde,auml,aring,aelig,ccedil,egrave,eacute,ecirc,euml,igrave,iacute,icirc,iuml,eth,ntilde,ograve,oacute,ocirc,otilde,ouml,divide,oslash,ugrave,uacute,ucirc,uuml,yacute,thorn,yuml".split(
                ",",
              ),
            s = [
              ["amp", "quot", "lt", "gt"],
              [38, 34, 60, 62],
            ],
            u = /&([^;]{2,6});/g,
            d = /\r?\n/g,
            l = /[\*\?"]/g,
            _ = /</g,
            f = />/g,
            p = /[\s\t\uFEFF\xA0]+/g,
            m = /(\.|!|\?|_|,|\-|:|\+){2,}/g,
            g = /[\.,:;\/\-_\+=']$/g,
            h = 50,
            v = function (e) {
              return e.replace(t, "");
            },
            w = function (t) {
              return t.match(a);
            },
            b = function (t) {
              var e = /\\(\\u[0-9a-f]{4})/g;
              try {
                return JSON.parse(JSON.stringify(t).replace(e, "$1"));
              } catch (e) {
                return t;
              }
            },
            $ = function (t) {
              return t.replace(u, function (t, e) {
                var n = null;
                if ("#" === e[0])
                  return (
                    (n = parseInt(e.substr(1))),
                    isNaN(n) ? "" : String.fromCharCode(n)
                  );
                var r = s[0].indexOf(e);
                return -1 !== r
                  ? ((n = s[1][r]), String.fromCharCode(n))
                  : -1 !== (r = c.indexOf(e))
                    ? ((n = r + 160), String.fromCharCode(n))
                    : "";
              });
            };
          return {
            t: function (t, e, n, r, o) {
              o = o || "";
              const a = r ? ".mp4" : ".jpeg";
              e = e ? `${e}_` : "";
              let i = "_bulk",
                c;
              if ((n = n ? `_${this.i(n)}` : "")) c = this.u(e + n, o) + i + a;
              else if (t)
                try {
                  let n = new URL(t);
                  c =
                    null == n.searchParams.get("br")
                      ? e +
                        n.pathname.split("/")[1] +
                        "_" +
                        (n.pathname.split("/")[3] || "") +
                        i +
                        a
                      : e +
                        n.searchParams.get("br") +
                        "_" +
                        n.searchParams.get("bt") +
                        i +
                        a;
                } catch (t) {}
              return (
                c || (c = e + Math.round(1e5 * Math.random()) + i + a),
                c
              );
            },
            u(t, e) {
              if (t.indexOf(r.l) > 0) {
                let [n, o] = t.split(r.l);
                return n.slice(0, h) + "_" + e + r.l + o;
              }
              return t.slice(0, h) + "_" + e;
            },
            i: function (t) {
              if (!t) return "";
              t = b(t);
              try {
                t = decodeURIComponent(t);
              } catch (e) {
                t = unescape(t);
              }
              return (
                (t = (t = $(t)).replace(d, " ")),
                (t = (t = (t = v(t))
                  .replace(l, "")
                  .replace(_, "(")
                  .replace(f, ")")
                  .replace(p, " ")
                  .replace(m, "$1")
                  .replace(e, "_")
                  .replace(n, "")
                  .replace(o, "")
                  .replace(g, "")).replace(/[^\p{L}\p{N}\p{P}\p{Z}^$\n]/gu, ""))
                  .length <= h
                  ? t
                  : (t = (t = t.match(i)) && t[0])
              );
            },
          };
        })();
      },
      2: (t) => {
        t.exports = (function () {
          return {
            _: "26.1.3",
            p: "260103",
            m: 1,
            h: 2,
            v: 3,
            $: 4,
            C: 5,
            k: 6,
            O: 7,
            F: 1988,
            T: "videos-tab",
            U: "repost-tab",
            P: "favorite-tab",
            M: "liked-tab",
            l: "_SLASH_photo_",
            S: "/photo",
          };
        })();
      },
      12: function (t) {
        var e =
          e ||
          ("undefined" != typeof navigator &&
            navigator.msSaveOrOpenBlob &&
            navigator.msSaveOrOpenBlob.bind(navigator)) ||
          (function (t) {
            if (
              "undefined" == typeof navigator ||
              !/MSIE [1-9]\./.test(navigator.userAgent)
            ) {
              var e = t.document,
                n = function () {
                  return t.URL || t.webkitURL || t;
                },
                r = t.URL || t.webkitURL || t,
                o = e.createElementNS("http://www.w3.org/1999/xhtml", "a"),
                a = !t.externalHost && "download" in o,
                i = function (n) {
                  var r = e.createEvent("MouseEvents");
                  (r.initMouseEvent(
                    "click",
                    !0,
                    !1,
                    t,
                    0,
                    0,
                    0,
                    0,
                    0,
                    !1,
                    !1,
                    !1,
                    !1,
                    0,
                    null,
                  ),
                    n.dispatchEvent(r));
                },
                c = t.webkitRequestFileSystem,
                s = t.requestFileSystem || c || t.mozRequestFileSystem,
                u = function (e) {
                  (t.setImmediate || t.setTimeout)(function () {
                    throw e;
                  }, 0);
                },
                d = "application/octet-stream",
                l = 0,
                _ = [],
                f = function () {
                  for (var t = _.length; t--; ) {
                    var e = _[t];
                    "string" == typeof e ? r.revokeObjectURL(e) : e.remove();
                  }
                  _.length = 0;
                },
                p = function (t, e, n) {
                  for (var r = (e = [].concat(e)).length; r--; ) {
                    var o = t["on" + e[r]];
                    if ("function" == typeof o)
                      try {
                        o.call(t, n || t);
                      } catch (t) {
                        u(t);
                      }
                  }
                },
                m = function (r, i) {
                  var u = this,
                    f = r.type,
                    m = !1,
                    g,
                    h,
                    v = function () {
                      var t = n().createObjectURL(r);
                      return (_.push(t), t);
                    },
                    w = function () {
                      p(u, "writestart progress write writeend".split(" "));
                    },
                    b = function () {
                      ((!m && g) || (g = v(r)),
                        h ? (h.location.href = g) : window.open(g, "_blank"),
                        (u.readyState = u.DONE),
                        w());
                    },
                    $ = function (t) {
                      return function () {
                        if (u.readyState !== u.DONE)
                          return t.apply(this, arguments);
                      };
                    },
                    y = { create: !0, exclusive: !1 },
                    C;
                  if (((u.readyState = u.INIT), i || (i = "download"), a)) {
                    ((g = v(r)),
                      (e = t.document),
                      ((o = e.createElementNS(
                        "http://www.w3.org/1999/xhtml",
                        "a",
                      )).href = g),
                      (o.download = i));
                    var k = e.createEvent("MouseEvents");
                    return (
                      k.initMouseEvent(
                        "click",
                        !0,
                        !1,
                        t,
                        0,
                        0,
                        0,
                        0,
                        0,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null,
                      ),
                      o.dispatchEvent(k),
                      (u.readyState = u.DONE),
                      void w()
                    );
                  }
                  (t.chrome &&
                    f &&
                    f !== d &&
                    ((C = r.slice || r.webkitSlice),
                    (r = C.call(r, 0, r.size, d)),
                    (m = !0)),
                    c && "download" !== i && (i += ".download"),
                    (f === d || c) && (h = t),
                    s
                      ? ((l += r.size),
                        s(
                          t.TEMPORARY,
                          l,
                          $(function (t) {
                            t.root.getDirectory(
                              "saved",
                              y,
                              $(function (t) {
                                var e = function () {
                                  t.getFile(
                                    i,
                                    y,
                                    $(function (t) {
                                      t.createWriter(
                                        $(function (e) {
                                          ((e.onwriteend = function (e) {
                                            ((h.location.href = t.toURL()),
                                              _.push(t),
                                              (u.readyState = u.DONE),
                                              p(u, "writeend", e));
                                          }),
                                            (e.onerror = function () {
                                              var t = e.error;
                                              t.code !== t.ABORT_ERR && b();
                                            }),
                                            "writestart progress write abort"
                                              .split(" ")
                                              .forEach(function (t) {
                                                e["on" + t] = u["on" + t];
                                              }),
                                            e.write(r),
                                            (u.abort = function () {
                                              (e.abort(),
                                                (u.readyState = u.DONE));
                                            }),
                                            (u.readyState = u.WRITING));
                                        }),
                                        b,
                                      );
                                    }),
                                    b,
                                  );
                                };
                                t.getFile(
                                  i,
                                  { create: !1 },
                                  $(function (t) {
                                    (t.remove(), e());
                                  }),
                                  $(function (t) {
                                    t.code === t.NOT_FOUND_ERR ? e() : b();
                                  }),
                                );
                              }),
                              b,
                            );
                          }),
                          b,
                        ))
                      : b());
                },
                g = m.prototype,
                h = function (t, e) {
                  return new m(t, e);
                };
              return (
                (g.abort = function () {
                  var t = this;
                  ((t.readyState = t.DONE), p(t, "abort"));
                }),
                (g.readyState = g.INIT = 0),
                (g.WRITING = 1),
                (g.DONE = 2),
                (g.error =
                  g.onwritestart =
                  g.onprogress =
                  g.onwrite =
                  g.onabort =
                  g.onerror =
                  g.onwriteend =
                    null),
                t.addEventListener("unload", f, !1),
                (h.unload = function () {
                  (f(), t.removeEventListener("unload", f, !1));
                }),
                h
              );
            }
          })(
            ("undefined" != typeof self && self) ||
              ("undefined" != typeof window && window) ||
              this.content,
          );
        t.exports = e;
      },
    },
    e = {};
  function n(r) {
    var o = e[r];
    if (void 0 !== o) return o.exports;
    var a = (e[r] = { exports: {} });
    return (t[r].call(a.exports, a, a.exports, n), a.exports);
  }
  ((() => {
    n.n = (t) => {
      var e = t && t.__esModule ? () => t.default : () => t;
      return (n.d(e, { a: e }), e);
    };
  })(),
    (() => {
      n.d = (t, e) => {
        for (var r in e)
          n.o(e, r) &&
            !n.o(t, r) &&
            Object.defineProperty(t, r, { enumerable: !0, get: e[r] });
      };
    })(),
    (() => {
      n.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e);
    })(),
    (() => {
      var t = n(2),
        e = n.n(t);
      function r(t) {
        t.className = t.dataset.classes;
        let e = Math.floor(1e5 * Math.random());
        t.innerHTML = `<div class="ttbd_download">\n\t\t\t<svg class="base-svg" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">\n\t\t\t\t<path fill="white" d="M0 19.2C0 12.4794 0 9.11905 1.30792 6.55211C2.4584 4.29417 4.29417 2.4584 6.55211 1.30792C9.11905 0 12.4794 0 19.2 0H28.8C35.5206 0 38.8809 0 41.4479 1.30792C43.7058 2.4584 45.5416 4.29417 46.6921 6.55211C48 9.11905 48 12.4794 48 19.2V28.8C48 35.5206 48 38.8809 46.6921 41.4479C45.5416 43.7058 43.7058 45.5416 41.4479 46.6921C38.8809 48 35.5206 48 28.8 48H19.2C12.4794 48 9.11905 48 6.55211 46.6921C4.29417 45.5416 2.4584 43.7058 1.30792 41.4479C0 38.8809 0 35.5206 0 28.8V19.2Z" fill-opacity="0.6"/>\n\t\t\t\t<g clip-path="url(#clip0_623_${e})">\n\t\t\t\t\t<path fill="#ED33AD" d="M42.7774 5.22183C39.5558 2 34.3701 2 23.9993 2C13.6284 2 8.44299 2 5.22118 5.22183C3.5547 6.88829 2.7502 9.08013 2.36182 12.2432C3.52929 10.9437 4.93208 9.86122 6.50728 9.05861C8.22653 8.18259 10.0675 7.82736 12.1058 7.66082C14.0751 7.49993 16.4982 7.49996 19.4611 7.5H28.5375C31.5005 7.49996 33.9235 7.49993 35.8928 7.66082C37.9313 7.82736 39.7722 8.18259 41.4913 9.05861C43.0665 9.86122 44.4695 10.9437 45.6368 12.2432C45.2485 9.08013 44.4439 6.88829 42.7774 5.22183Z"/>\n\t\t\t\t\t<rect fill="white" x="12.8201" y="15.75" width="22" height="24.75" />\n\t\t\t\t\t<path class="paint-blue" fill="url(#paint0_linear_623_${e})" fill-rule="evenodd" clip-rule="evenodd" d="M2 28.4C2 22.2394 2 19.1592 3.19893 16.8061C4.25353 14.7363 5.93633 13.0535 8.00611 11.999C10.3591 10.8 13.4394 10.8 19.6 10.8H28.4C34.5607 10.8 37.6409 10.8 39.994 11.999C42.0638 13.0535 43.7465 14.7363 44.801 16.8061C46 19.1592 46 22.2394 46 28.4C46 34.5607 46 37.6409 44.801 39.994C43.7465 42.0638 42.0638 43.7466 39.994 44.801C37.6409 46 34.5607 46 28.4 46H19.6C13.4394 46 10.3591 46 8.00611 44.801C5.93633 43.7466 4.25353 42.0638 3.19893 39.994C2 37.6409 2 34.5607 2 28.4Z"/>\n\t\t\t\t</g>\n\t\t\t\t<path class="arrow-vert" stroke="white" d="M24.0005 20.4V31.9" stroke-width="3" stroke-linecap="round"/>\n\t\t\t\t<path class="arrow-angel"  stroke="white" d="M18 29L23.7883 34.7879C23.9055 34.905 24.0955 34.905 24.2126 34.7879L30 29" stroke-width="3" stroke-linecap="round"/>\n\t\t\t<defs>\n\t\t\t<linearGradient id="paint0_linear_623_${e}" x1="2" y1="11" x2="46" y2="46" gradientUnits="userSpaceOnUse">\n\t\t\t\t<stop stop-color="#0026FF"/>\n\t\t\t\t<stop offset="1" stop-color="#001DC5"/>\n\t\t\t</linearGradient>\n\t\t\t <linearGradient id="paint0_hover" x1="2" y1="11" x2="46" y2="46" gradientUnits="userSpaceOnUse">\n\t\t\t\t<stop stop-color="#1F41FF" />\n\t\t\t\t<stop offset="1" stop-color="#1638FF" />\n\t\t\t</linearGradient>\n\t\t\t<clipPath id="clip0_623_${e}">\n\t\t\t\t<rect fill="white" width="44" height="44" transform="translate(2 2)"/>\n\t\t\t</clipPath>\n\t\t\t</defs>\n\t\t\t</svg>\n\n\t\t\t\n\t\t\t\n\t\t</div>\n<strong class="bar-item-text engagement-text-v23" title="${chrome.i18n.getMessage("download")}">&nbsp;\n<span class="abs">${chrome.i18n.getMessage("download")}</span>\n</strong>`;
      }
      function o(t) {
        let e = document.createElement("img");
        ((e.src = chrome.runtime.getURL("assets/images/preloader.svg")),
          e.classList.add("preloader-svg"),
          t.querySelector(".ttbd_download").appendChild(e),
          t.classList.add("preload"));
      }
      function a(t) {
        this.addEventListener("click", function (e) {
          (e.stopPropagation(),
            e.preventDefault(),
            this.classList.contains("preload") ||
              this.classList.contains("success") ||
              this.classList.contains("error") ||
              (o(this), t()));
        });
      }
      const i = function (t) {
          let n;
          switch (t) {
            case e().m:
              n = "ttbd_svideo";
              break;
            case e().h:
              n = "ttbd_grid";
              break;
            case e().v:
              n = "ttbd_single";
              break;
            case e().$:
              n = "ttbd_4bvideo";
              break;
            case e().C:
              n = "ttbd_embed";
              break;
            case e().k:
              n = "ttbd_popup";
              break;
            case e().O:
              n = "ttbd_explore";
              break;
          }
          let o = document.createElement("div");
          return (
            (o.dataset.classes = `bar-item-wrapper ${n}`),
            (o.A = a),
            r(o),
            o
          );
        },
        c = function (t) {
          t.classList.add("success");
          let e = document.createElement("img");
          ((e.src = chrome.runtime.getURL("assets/images/success.svg")),
            e.classList.add("success-svg"),
            t.querySelector(".ttbd_download").appendChild(e),
            setTimeout(function (e) {
              document.body.contains(t) && r(t);
            }, 5e3));
        },
        s = function (t) {
          t.classList.add("error");
          let e = document.createElement("img");
          ((e.src = chrome.runtime.getURL("assets/images/error.svg")),
            e.classList.add("error-svg"),
            t.querySelector(".ttbd_download").appendChild(e),
            setTimeout(function (e) {
              document.body.contains(t) && r(t);
            }, 5e3));
        },
        u = function (t) {
          r(t);
          const e = document.createElement("div");
          ((e.className = "open_video_msg"),
            t.querySelector(".ttbd_download").appendChild(e),
            setTimeout(function (e) {
              document.body.contains(t) && r(t);
            }, 5e3));
        },
        d = function (t) {
          r(t);
        };
      var l = n(12),
        _ = n(1),
        f = n.n(_);
      function p(t, e = 16) {
        let n = "",
          r = t.length;
        for (let o = 0; o < e; o++)
          n += t.charAt(Math.floor(Math.random() * r));
        return n;
      }
      const m = {
          N(t) {
            if (
              ((t.filename_by_title = t.filename_by_title
                ? t.filename_by_title
                : f().t(
                    t.video_url || t.photo_url,
                    t.author,
                    t.title,
                    !!t.video_url,
                    t.video_id || t.photo_id,
                  )),
              (t.filename_by_url = t.filename_by_url
                ? t.filename_by_url
                : f().t(
                    t.video_url || t.photo_url,
                    t.author,
                    null,
                    !!t.video_url,
                    t.video_id || t.photo_id,
                  )),
              (t.filename_by_title = t.filename_by_title.replace(e().l, e().S)),
              (t.filename_by_url = t.filename_by_url.replace(e().l, e().S)),
              !t.str_id)
            ) {
              let e = null;
              (t.video_id && "string" == typeof t.video_id
                ? (e = t.video_id)
                : t.video_id && t.video_id[1] && (e = t.video_id[1]),
                (t.str_id = e));
            }
            return (
              (t.fetch_opt = {}),
              t.video_url &&
                t.video_url.match(/webapp-prime\.(\w+\.)?tiktok\./) &&
                ((t.fetch_opt.credentials = "include"),
                t.video_url.includes("TT-vCache") ||
                  (t.video_url += "&__vid=TT-vCache-" + t.str_id)),
              t
            );
          },
          L(t, n, r, o = "aweme/detail") {
            let a = e().B,
              i = "v1",
              c = 1180,
              s = "trill",
              u = Math.round(Date.now() / 1e3),
              d = {
                aweme_id: t,
                version_name: n,
                version_code: r,
                build_number: n,
                manifest_version_code: r,
                update_version_code: r,
                openudid: p("0123456789abcdef", 16),
                uuid: p("0123456789", 16),
                _rticket: 1e3 * u,
                ts: u,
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
                app_name: s,
                app_language: "en",
                language: "en",
                timezone_name: "America/New_York",
                timezone_offset: "-14400",
                channel: "googleplay",
                ac: "wifi",
                mcc_mnc: "310260",
                is_my_cn: 0,
                aid: c,
                ssmix: "a",
                as: "a1qwert123",
                cp: "cbfhckdckkde1",
              };
            return (
              `https://${a}/aweme/${i}/${o}/` +
              Object.keys(d)
                .map((t, e) => `${e > 0 ? "&" : "?"}${t}=${d[t]}`)
                .join("")
            );
          },
          I: (t) =>
            new Promise((e, n) => {
              fetch(t)
                .then((t) => t.json())
                .then((t) => e(t))
                .catch((t) => n(t));
            }),
        },
        g = function (t, e) {
          let n = this;
          Promise.resolve()
            .then(() =>
              t.video_url || t.photo_url
                ? t
                : n
                    .R(t)
                    .then((t) =>
                      t && "error" !== t.status && t.downloadObject
                        ? t.downloadObject
                        : Promise.reject(t),
                    ),
            )
            .then((t) => {
              ((t = m.N(t)), this.j(t, e));
            });
        },
        h = function (t) {
          return new Promise((e, n) => {
            ((t = m.N(t)),
              chrome.runtime.sendMessage(
                { action: "dataWithoutWatermark", videoId: t.str_id },
                function (r) {
                  if (!r.success) return void n();
                  let o = r.data;
                  const a = [
                    "play_addr",
                    "play_addr_h264",
                    "play_addr_bytevc1",
                    "download_addr",
                  ];
                  let i = [],
                    c = !1;
                  if (o && o.aweme_list)
                    for (const e in o.aweme_list) {
                      let n = o.aweme_list[e];
                      if (n.aweme_id === t.str_id)
                        for (const t in a) {
                          if (!0 === c) break;
                          n &&
                            n.video &&
                            n.video[a[t]] &&
                            n.video[a[t]].url_list &&
                            n.video[a[t]].url_list[0] &&
                            ((i = n.video[a[t]].url_list), (c = !0));
                        }
                    }
                  (0 == i.length && n(), (t.video_url = i[0]), e(t));
                },
              ));
          });
        },
        v = function (t, e) {
          chrome.runtime.sendMessage(
            { action: "download", downloadObject: t },
            e,
          );
        },
        w = function (t) {
          return chrome.runtime.sendMessage({
            action: "updateUrl",
            downloadObject: t,
          });
        },
        b = function (t, e) {
          const n = this;
          if (!t || (!t.video_url && !t.photo_url))
            return e({ status: "error" });
          let r = t.video_url || t.photo_url;
          n.D(t)
            .then((e) => ((t = e), fetch(r, t?.fetch_opt)))
            .then((t) => t.blob())
            .then((r) => {
              ((t.blob_force = !0),
                t.video_url
                  ? (t.video_url = URL.createObjectURL(r, {
                      type: "video/mp4",
                    }))
                  : (t.photo_url = URL.createObjectURL(r, {
                      type: "image/jpeg",
                    })),
                n.H(t, e));
            })
            .catch((t) => {
              e({ status: "error" });
            });
        },
        $ = function (t) {
          if (!t.photo_url_list) return Promise.resolve(t);
          const e = t.photo_url_list.map((t) => fetch(t).then((t) => t.blob()));
          return Promise.all(e).then((e) => {
            let n = [];
            return (
              e.forEach((t) => {
                n.push(URL.createObjectURL(t, { type: "image/jpeg" }));
              }),
              (t.photo_blob_list = n),
              t
            );
          });
        };
      var y;
      ({
        G: function () {
          let t = this;
          (t.q(), t.V(), t.W());
        },
        V() {
          chrome.storage.sync.get("download_with_watermark").then((t) => {
            const e = void 0;
            ((t.download_with_watermark ? "checked" : "") &&
              (document.querySelector(
                "#download_with_watermark_input",
              ).checked = !0),
              document
                .querySelector("#download_with_watermark_input")
                .addEventListener("change", (t) => {
                  chrome.storage.sync.set({
                    download_with_watermark: document.querySelector(
                      "#download_with_watermark_input",
                    ).checked,
                  });
                }));
          });
        },
        q: function () {
          let t = this;
          chrome.storage.local.get(["rate"], (e) => {
            e.rate || t.Z();
          });
        },
        Z: function () {
          let t = document.createElement("div");
          (t.classList.add("stars"),
            (t.innerHTML =
              '<span data-star="1"></span><span data-star="2"></span><span data-star="3"></span><span data-star="4"></span><span data-star="5"></span>'),
            document.querySelector(".rate").append(t),
            document
              .querySelectorAll(".rate span[data-star]")
              .forEach(function (t, e) {
                t.addEventListener("click", function (t) {
                  let e = t.target;
                  for (
                    let t = e.parentNode.firstChild;
                    null !== t;
                    t = t.nextSibling
                  )
                    t.classList.remove("select");
                  (e.classList.add("select"),
                    e.parentElement.classList.add("active"),
                    e.dataset.star >= 4 &&
                      chrome.tabs.create({
                        url: `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`,
                      }),
                    chrome.storage.local.set({ rate: e.dataset.star }));
                });
              }));
        },
        W: function () {
          document.querySelectorAll("[data-lang]").forEach((t) => {
            t.innerHTML = chrome.i18n.getMessage(t.dataset.lang);
          });
        },
      }).G();
    })());
})();
