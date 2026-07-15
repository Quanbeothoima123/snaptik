(() => {
  var t = [
      ,
      (t, e, n) => {
        const i = n(2);
        t.exports = (function () {
          let t = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
            e = /[\/\?<>\\:\*\|"~]/g,
            n = /[\x00-\x1f\x80-\x9f]/g,
            r = /^\.+/,
            o = /^(.+)\.([a-z0-9]{1,4})$/i,
            s = /^[^.!?]+/i,
            a =
              "nbsp,iexcl,cent,pound,curren,yen,brvbar,sect,uml,copy,ordf,laquo,not,shy,reg,macr,deg,plusmn,sup2,sup3,acute,micro,para,middot,cedil,sup1,ordm,raquo,frac14,frac12,frac34,iquest,Agrave,Aacute,Acirc,Atilde,Auml,Aring,AElig,Ccedil,Egrave,Eacute,Ecirc,Euml,Igrave,Iacute,Icirc,Iuml,ETH,Ntilde,Ograve,Oacute,Ocirc,Otilde,Ouml,times,Oslash,Ugrave,Uacute,Ucirc,Uuml,Yacute,THORN,szlig,agrave,aacute,acirc,atilde,auml,aring,aelig,ccedil,egrave,eacute,ecirc,euml,igrave,iacute,icirc,iuml,eth,ntilde,ograve,oacute,ocirc,otilde,ouml,divide,oslash,ugrave,uacute,ucirc,uuml,yacute,thorn,yuml".split(
                ",",
              ),
            u = [
              ["amp", "quot", "lt", "gt"],
              [38, 34, 60, 62],
            ],
            c = /&([^;]{2,6});/g,
            f = /\r?\n/g,
            l = /[\*\?"]/g,
            d = /</g,
            h = />/g,
            _ = /[\s\t\uFEFF\xA0]+/g,
            p = /(\.|!|\?|_|,|\-|:|\+){2,}/g,
            v = /[\.,:;\/\-_\+=']$/g,
            b = 50,
            m = function (e) {
              return e.replace(t, "");
            },
            w = function (t) {
              return t.match(o);
            },
            g = function (t) {
              var e = /\\(\\u[0-9a-f]{4})/g;
              try {
                return JSON.parse(JSON.stringify(t).replace(e, "$1"));
              } catch (e) {
                return t;
              }
            },
            y = function (t) {
              return t.replace(c, function (t, e) {
                var n = null;
                if ("#" === e[0])
                  return (
                    (n = parseInt(e.substr(1))),
                    isNaN(n) ? "" : String.fromCharCode(n)
                  );
                var i = u[0].indexOf(e);
                return -1 !== i
                  ? ((n = u[1][i]), String.fromCharCode(n))
                  : -1 !== (i = a.indexOf(e))
                    ? ((n = i + 160), String.fromCharCode(n))
                    : "";
              });
            };
          return {
            t: function (t, e, n, i, r) {
              r = r || "";
              const o = i ? ".mp4" : ".jpeg";
              e = e ? `${e}_` : "";
              let s = "_bulk",
                a;
              if ((n = n ? `_${this.i(n)}` : "")) a = this.u(e + n, r) + s + o;
              else if (t)
                try {
                  let n = new URL(t);
                  a =
                    null == n.searchParams.get("br")
                      ? e +
                        n.pathname.split("/")[1] +
                        "_" +
                        (n.pathname.split("/")[3] || "") +
                        s +
                        o
                      : e +
                        n.searchParams.get("br") +
                        "_" +
                        n.searchParams.get("bt") +
                        s +
                        o;
                } catch (t) {}
              return (
                a || (a = e + Math.round(1e5 * Math.random()) + s + o),
                a
              );
            },
            u(t, e) {
              if (t.indexOf(i.h) > 0) {
                let [n, r] = t.split(i.h);
                return n.slice(0, b) + "_" + e + i.h + r;
              }
              return t.slice(0, b) + "_" + e;
            },
            i: function (t) {
              if (!t) return "";
              t = g(t);
              try {
                t = decodeURIComponent(t);
              } catch (e) {
                t = unescape(t);
              }
              return (
                (t = (t = y(t)).replace(f, " ")),
                (t = (t = (t = m(t))
                  .replace(l, "")
                  .replace(d, "(")
                  .replace(h, ")")
                  .replace(_, " ")
                  .replace(p, "$1")
                  .replace(e, "_")
                  .replace(n, "")
                  .replace(r, "")
                  .replace(v, "")).replace(/[^\p{L}\p{N}\p{P}\p{Z}^$\n]/gu, ""))
                  .length <= b
                  ? t
                  : (t = (t = t.match(s)) && t[0])
              );
            },
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          return {
            _: "26.1.3",
            v: "260103",
            m: 1,
            k: 2,
            $: 3,
            C: 4,
            A: 5,
            O: 6,
            I: 7,
            L: 1988,
            j: "videos-tab",
            M: "repost-tab",
            T: "favorite-tab",
            D: "liked-tab",
            h: "_SLASH_photo_",
            N: "/photo",
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          return {
            Z: function (t, e) {
              e && !Array.isArray(e) && (e = [e]);
              for (
                var n = [],
                  i = { "{": 0, "[": 0 },
                  r = { "}": "{", "]": "[" },
                  o = /[{}\]\[":0-9.,-]/,
                  s = /[\r\n\s\t]/,
                  a = "",
                  u = 0,
                  c;
                (c = t[u]);
                u++
              )
                if ('"' !== c)
                  o.test(c)
                    ? ((a += c),
                      "{" === c || "[" === c
                        ? (i["{"] || i["["] || (a = c), i[c]++)
                        : ("}" !== c && "]" !== c) ||
                          (i[r[c]]--, i["{"] || i["["] || n.push(a)))
                    : "t" === c && "true" === t.substr(u, 4)
                      ? ((a += "true"), (u += 3))
                      : "f" === c && "false" === t.substr(u, 5)
                        ? ((a += "false"), (u += 4))
                        : "n" === c && "null" === t.substr(u, 4)
                          ? ((a += "null"), (u += 3))
                          : s.test(c) || ((i["{"] = 0), (i["["] = 0), (a = ""));
                else {
                  for (var f = u; -1 !== f && (f === u || "\\" === t[f - 1]); )
                    f = t.indexOf('"', f + 1);
                  (-1 === f && (f = t.length - 1),
                    (a += t.substr(u, f - u + 1)),
                    (u = f));
                }
              for (var l = [], u = 0, d; (d = n[u]); u++)
                if ("{}" !== d && "[]" !== d)
                  try {
                    e
                      ? e.every(function (t) {
                          return t.test(d);
                        }) && l.push(JSON.parse(d))
                      : l.push(JSON.parse(d));
                  } catch (t) {}
              return l;
            },
            H: function () {
              var t,
                e,
                n = "",
                i = "" + parseFloat(navigator.userAgent.match(/\d+\.\d+/)[0]),
                r = navigator.userAgent;
              return (
                -1 !== r.indexOf("Edge") || -1 !== r.indexOf("Edg")
                  ? ((n = "Microsoft Edge"),
                    -1 !== r.indexOf("Edge")
                      ? ((t = r.indexOf("Edge")), (i = r.substring(t + 5)))
                      : ((t = r.indexOf("Edg")), (i = r.substring(t + 4))))
                  : -1 !== (t = r.indexOf("MSIE"))
                    ? ((n = "Microsoft Internet Explorer"),
                      (i = r.substring(t + 5)))
                    : -1 !== r.indexOf("Chrome")
                      ? -1 !== (t = r.indexOf("Chrome")) &&
                        ((n = "Chrome"), (i = r.substring(t + 7)))
                      : -1 !== r.indexOf("Safari")
                        ? -1 !== (t = r.indexOf("Safari")) &&
                          ((n = "Safari"),
                          (i = r.substring(t + 7)),
                          -1 !== (t = r.indexOf("Version")) &&
                            (i = r.substring(t + 8)))
                        : -1 !== (t = r.indexOf("Firefox")) &&
                          ((n = "Firefox"), (i = r.substring(t + 8))),
                -1 !== (e = i.indexOf(";")) && (i = i.substring(0, e)),
                -1 !== (e = i.indexOf(" ")) && (i = i.substring(0, e)),
                -1 !== (e = i.indexOf(")")) && (i = i.substring(0, e)),
                {
                  browser: n,
                  browser_version: i,
                  full_browser_version: navigator.userAgent.match(/\d+\..+/)[0],
                }
              );
            },
            V: () =>
              Promise.resolve().then(function () {
                return navigator.getBattery ? navigator.getBattery() : 1;
              }),
            J: function (t, e, n) {
              function i(t, i) {
                var r = parseInt(t[e]),
                  o = parseInt(i[e]);
                return n
                  ? r < o
                    ? 1
                    : r > o
                      ? -1
                      : 0
                  : r > o
                    ? 1
                    : r < o
                      ? -1
                      : 0;
              }
              t.sort(i);
            },
          };
        })();
      },
      ,
      ,
      (t) => {
        t.exports = (function () {
          return {
            _bulk_insert_place_side:
              "[class*=Tooltip-reference]+div:not([class*=Tooltip-reference])",
            _bulk_insert_place_1: '[class*="DivButtonPanelWrapper"]',
            _bulk_insert_place_2: '[class*="DivUserTextWrapper"]',
            _bulk_insert_place_3: '[class*="DivHeaderWrapperMain"]',
            _bulk_insert_place_before_child:
              '[class*="DivHeaderCenterContainer"]',
            _feed_page_parent: '[data-e2e="feed-video"]',
            _feed_page_id_container: "[id^=xgwrapper]",
            _feed_page_id_attribute: "id",
            _feed_page_id_regex: "(\\d+)$",
            _feed_page_title_container: '[data-e2e="video-desc"]',
            _player_button: "button",
            _grid_page_parent: 'a[href*="/video/"]',
            _grid_page_title_container: '[class*="MetaCaptionLine"]',
            _single_video_title_container: '[data-e2e="browse-video-desc"]',
            _single_photo_title_container: '[data-e2e="video-desc"]',
            _explore_video_title_container:
              '[data-e2e="explore-card-video-caption"]',
            _explore_video_author_container:
              '[data-e2e="explore-card-user-unique-id"]',
            _embed_title_container:
              '[data-testid="card-component"] .LinesEllipsis',
            _embed_btn_parent: '[data-testid="layer-component"] > div',
            _recommend_list_item_container:
              '[data-e2e="recommend-list-item-container"]',
            K: function (t) {
              let e = this;
              chrome.storage.local.get("selectors", function (n) {
                if (!n.selectors) return t();
                let i = n.selectors;
                ((e._bulk_insert_place_side =
                  i._bulk_insert_place_side || e._bulk_insert_place_side),
                  (e._bulk_insert_place_1 =
                    i.bulk_insert_place_1 || e._bulk_insert_place_1),
                  (e._bulk_insert_place_2_part_1 =
                    i.bulk_insert_place_2_part_1 ||
                    e._bulk_insert_place_2_part_1),
                  (e._bulk_insert_place_2_part_2 =
                    i.bulk_insert_place_2_part_2 ||
                    e._bulk_insert_place_2_part_2),
                  (e._bulk_insert_place_3 =
                    i.bulk_insert_place_3 || e._bulk_insert_place_3),
                  (e._feed_page_parent =
                    i.feed_page_parent || e._feed_page_parent),
                  (e._feed_page_id_container =
                    i.feed_page_id_container || e._feed_page_id_container),
                  (e._feed_page_id_attribute =
                    i.feed_page_id_attribute || e._feed_page_id_attribute),
                  (e._feed_page_id_regex =
                    i.feed_page_id_regex || e._feed_page_id_regex),
                  (e._feed_page_title_container =
                    i.feed_page_title_container ||
                    e._feed_page_title_container),
                  (e._player_button = i.player_button || e._player_button),
                  (e._grid_page_parent =
                    i.grid_page_parent || e._grid_page_parent),
                  (e._grid_page_title_container =
                    i.grid_page_title_container ||
                    e._grid_page_title_container),
                  (e._single_video_title_container =
                    i.single_video_title_container ||
                    e._single_video_title_container),
                  (e._single_photo_title_container =
                    i.single_photo_title_container ||
                    e._single_photo_title_container),
                  (e._explore_video_title_container =
                    i.explore_video_title_container ||
                    e._explore_video_title_container),
                  (e._explore_video_author_container =
                    i.explore_video_author_container ||
                    e._explore_video_author_container),
                  (e._embed_title_container =
                    i.embed_title_container || e._embed_title_container),
                  (e._embed_btn_parent =
                    i.embed_btn_parent || e._embed_btn_parent),
                  t());
              });
            },
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          const t = function () {
              return `\n<span class="base">\n<svg class="base-svg"width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.4303 17.071C11.5877 17.2283 11.7938 17.307 12 17.307C12.2061 17.307 12.4124 17.2284 12.5696 17.071L19.0418 10.5988C19.2722 10.3684 19.3411 10.0219 19.2165 9.72082C19.0918 9.41977 18.798 9.22346 18.4722 9.22346H16.0417V6.77783C16.0417 6.33289 15.681 5.97217 15.2361 5.97217H8.76391C8.31897 5.97217 7.95824 6.33289 7.95824 6.77783V9.22351H5.52782C5.20196 9.22351 4.90816 9.41983 4.7835 9.72087C4.65883 10.0219 4.72774 10.3685 4.95816 10.5989L11.4303 17.071Z" fill="white"/><path d="M19.0419 14.1525C18.7273 13.8379 18.2171 13.8379 17.9025 14.1525L12 20.055L6.09752 14.1525C5.78293 13.8379 5.27279 13.8379 4.95815 14.1525C4.64351 14.4672 4.64351 14.9772 4.95815 15.2919L11.4303 21.7641C11.5876 21.9214 11.7938 22 12 22C12.2062 22 12.4124 21.9214 12.5697 21.764L19.0419 15.2918C19.3565 14.9772 19.3565 14.4671 19.0419 14.1525Z" fill="white"/><path d="M8.76392 4.34741H15.2361C15.681 4.34741 16.0417 3.98669 16.0417 3.54175C16.0417 3.09681 15.681 2.73608 15.2361 2.73608H8.76392C8.31897 2.73608 7.95825 3.09681 7.95825 3.54175C7.95825 3.98669 8.31897 4.34741 8.76392 4.34741Z" fill="white"/></svg>\n<span class="text">${chrome.i18n.getMessage("download_all")}</span>\n</span> \n<span class="msg"></span>`;
            },
            e = function (e) {
              ((e.className = "ttbd_user_download"), (e.innerHTML = t()));
            },
            n = function (t) {
              let n = document.createElement("button");
              return (
                e(n),
                (n.dataset.ttbd_place = t),
                (n.title = chrome.i18n.getMessage("download_all")),
                (n.setAttribute("aria-label", n.title)),
                n
              );
            },
            i = function () {
              ((this.className = "ttbd_user_download preload"),
                (this.innerHTML = `<img class="preloader-svg" src="${chrome.runtime.getURL("assets/images/preloader-user.svg")}" />`));
            },
            r = function (t) {
              ((this.classList = "ttbd_user_download loader"),
                (this.innerHTML = `\n<span class="loader-count" data-count="${t.count}">${chrome.i18n.getMessage("downloading")}  0%</span>\n<span class="loader-loaderCancel">\n<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M6 6L18 18" stroke="#fff" stroke-width="2" stroke-linecap="round"></path>\n<path d="M18 6L6 18" stroke="#fff" stroke-width="2" stroke-linecap="round"></path>\n</svg>\n</span>\n\t`),
                this.querySelector(".loader-loaderCancel").addEventListener(
                  "click",
                  function (e) {
                    (e.stopPropagation(), t.cancelCallback());
                  },
                ));
            },
            o = function (t) {
              let e = this.querySelector(".loader-count");
              if (!e) return;
              let n,
                i = ((t / e.dataset.count) * 100).toFixed(0);
              (i >= 100 && (i = 99),
                (e.innerHTML = `${chrome.i18n.getMessage("downloading")}  ${i}%`));
            },
            s = function () {
              e(this);
            },
            a = function () {
              e(this);
            },
            u = function () {
              ((this.className = "ttbd_user_download success"),
                (this.innerHTML = `<span class="success-text">\n<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M8.58789 20.1957C8.70088 20.2079 8.81476 20.214 8.929 20.2137C8.98466 20.2137 9.04052 20.2123 9.09659 20.2094C10.1027 20.1572 11.0058 19.6433 11.5743 18.7996L11.5802 18.7906L17.4693 9.62268L18.2356 8.43601C18.3649 8.25387 18.5185 8.15438 18.672 8.07986C18.8254 8.00535 18.9623 7.98487 19.1342 7.97408C19.3062 7.96329 19.4787 7.98594 19.6411 8.04064C19.8035 8.09534 19.9525 8.18094 20.079 8.29222C20.5176 8.67816 20.6247 9.32595 20.3242 9.76923L13.24 20.8288L13.2354 20.8357C12.7933 21.4809 12.0909 21.8738 11.3083 21.9138C11.2647 21.9159 11.2213 21.917 11.178 21.917C10.8289 21.9178 10.4842 21.8441 10.1691 21.7013C9.8541 21.5585 9.57682 21.3503 9.35777 21.092L8.58789 20.1957Z" fill="white"/>\n<path d="M7.50827 17.8273C7.20939 17.8279 6.91417 17.7647 6.6444 17.6423C6.37463 17.5199 6.13719 17.3414 5.94962 17.12L2.23112 12.7858C1.89022 12.3883 1.71992 11.8828 1.75437 11.3708C1.78882 10.8589 2.02547 10.3782 2.41685 10.0253C2.80824 9.6724 3.3254 9.47337 3.86458 9.46814C4.40376 9.4629 4.92508 9.65185 5.32395 9.99707L7.65625 12.0164L15.2157 3.88985C15.3099 3.78174 15.4262 3.69304 15.5576 3.62916C15.689 3.56527 15.8327 3.52756 15.98 3.51831C16.1272 3.50906 16.2749 3.52848 16.414 3.57537C16.5531 3.62226 16.6807 3.69565 16.789 3.79104C17.1645 4.1219 17.2563 4.67723 16.9989 5.05724L9.27402 16.8944C9.27274 16.8964 9.27142 16.8983 9.27007 16.9003C8.89147 17.4534 8.28998 17.7902 7.61989 17.8245C7.58255 17.8263 7.54534 17.8273 7.50827 17.8273Z" fill="white"/>\n</svg>\n<span class="text">${chrome.i18n.getMessage("downloaded")}</span>\n</span>`));
              let t = this;
              setTimeout(function () {
                e(t);
              }, 5e3);
            },
            c = function () {
              ((this.className = "ttbd_user_download error"),
                (this.innerHTML = `\n<span class="msg show">${chrome.i18n.getMessage("tryAgainLater")}</span>\n<span class="error-msg">\n\t<svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.25 6L18.25 18" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M18.25 6L6.25 18" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>\n\t<span>${chrome.i18n.getMessage("error")}</span>\n</span>\n\t`));
              let t = this;
              setTimeout(function () {
                e(t);
              }, 1e4);
            },
            f = function () {
              ((this.className = "ttbd_user_download markedProcess"),
                (this.innerHTML = `<span class="base">\n<svg class="base-svg"width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.4303 17.071C11.5877 17.2283 11.7938 17.307 12 17.307C12.2061 17.307 12.4124 17.2284 12.5696 17.071L19.0418 10.5988C19.2722 10.3684 19.3411 10.0219 19.2165 9.72082C19.0918 9.41977 18.798 9.22346 18.4722 9.22346H16.0417V6.77783C16.0417 6.33289 15.681 5.97217 15.2361 5.97217H8.76391C8.31897 5.97217 7.95824 6.33289 7.95824 6.77783V9.22351H5.52782C5.20196 9.22351 4.90816 9.41983 4.7835 9.72087C4.65883 10.0219 4.72774 10.3685 4.95816 10.5989L11.4303 17.071Z" fill="white"/><path d="M19.0419 14.1525C18.7273 13.8379 18.2171 13.8379 17.9025 14.1525L12 20.055L6.09752 14.1525C5.78293 13.8379 5.27279 13.8379 4.95815 14.1525C4.64351 14.4672 4.64351 14.9772 4.95815 15.2919L11.4303 21.7641C11.5876 21.9214 11.7938 22 12 22C12.2062 22 12.4124 21.9214 12.5697 21.764L19.0419 15.2918C19.3565 14.9772 19.3565 14.4671 19.0419 14.1525Z" fill="white"/><path d="M8.76392 4.34741H15.2361C15.681 4.34741 16.0417 3.98669 16.0417 3.54175C16.0417 3.09681 15.681 2.73608 15.2361 2.73608H8.76392C8.31897 2.73608 7.95825 3.09681 7.95825 3.54175C7.95825 3.98669 8.31897 4.34741 8.76392 4.34741Z" fill="white"/></svg>\n<span class="text">${chrome.i18n.getMessage("download_all")}</span> <span class="counter">(0)</span>\n</span>\n\t\t<span class="msg"></span>`));
            },
            l = function () {
              (e(this),
                this.classList.add("disabled"),
                (this.querySelector(".msg").innerText = chrome.i18n.getMessage(
                  "wait_download_in_another_tab",
                )),
                this.querySelector(".msg").classList.add("show"));
            },
            d = function () {
              this.parentElement && this.parentElement.removeChild(this);
            },
            h = function (t) {
              this.addEventListener("click", function (e) {
                if (
                  (e.preventDefault(),
                  e.stopPropagation(),
                  this.classList.contains("disabled") ||
                    this.classList.contains("success") ||
                    this.classList.contains("error") ||
                    this.classList.contains("preload") ||
                    this.classList.contains("loader"))
                )
                  return !1;
                t();
              });
            },
            _ = function (t) {
              this.querySelector(".msg") &&
                ((this.querySelector(".msg").innerText =
                  chrome.i18n.getMessage(t)),
                this.querySelector(".msg").classList.add("show"));
            },
            p = function (t = 3e3) {
              let e = this;
              setTimeout(function () {
                ((e.querySelector(".msg").innerText = ""),
                  e.querySelector(".msg").classList.remove("show"));
              }, t);
            },
            v = function (t, e) {
              if ("side" == t) {
                let t = e.closest('[class*="DivSideNavContainer"]'),
                  n,
                  i = window.getComputedStyle(t).getPropertyValue("width"),
                  r = parseInt(i) / window.innerWidth;
                document.querySelector(".ttbd_user_download").dataset.rem =
                  "" + r;
                let o = new MutationObserver((t) => {
                  t.forEach((t) => {
                    if (
                      "attributes" === t.type &&
                      "class" === t.attributeName
                    ) {
                      let e = t?.target?.parentElement?.querySelector(
                        '[class*="DivSideNavContainer"]',
                      );
                      if (e) {
                        let t,
                          n = window
                            .getComputedStyle(e)
                            .getPropertyValue("width"),
                          i = parseInt(n) / window.innerWidth,
                          r = document.querySelector(".ttbd_user_download")
                            .dataset.rem;
                        const o = void 0,
                          s = (r && i < r) || (!r && i < 0.2);
                        (document
                          .querySelector(".ttbd_user_download")
                          .classList.toggle("ttbd_compact", s),
                          (document.querySelector(
                            ".ttbd_user_download",
                          ).dataset.rem = "" + i));
                      }
                    }
                  });
                });
                o.observe(t, { childList: !0, attributes: !0 });
              }
            };
          return function (t) {
            let e = n(t);
            return (
              (e.X = i),
              (e.Y = r),
              (e.tt = o),
              (e.et = s),
              (e.nt = a),
              (e.it = u),
              (e.rt = c),
              (e.ot = f),
              (e.st = l),
              (e.ut = d),
              (e.ct = h),
              (e.ft = _),
              (e.lt = p),
              (e.dt = v),
              e
            );
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          return {
            ht: function (t) {
              var e = new Date(1e3 * t);
              return {
                year: e.getFullYear(),
                month: e.getMonth() + 1,
                day: e.getDate(),
                hour: e.getHours(),
                min: e.getMinutes(),
                sec: e.getSeconds(),
              };
            },
            _t: function (t) {
              let e = this.ht(t);
              return (
                e.year +
                "-" +
                ("0" + e.month).slice(-2) +
                "-" +
                ("0" + e.day).slice(-2)
              );
            },
            vt: function (t) {
              let e = t.split("-"),
                n;
              return new Date(e[0], e[1] - 1, e[2]).getTime() / 1e3;
            },
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          return {
            bt: function () {
              let t = document.createElement("script"),
                e = chrome.runtime.getURL("/js/bridge_script.js");
              (t.setAttribute("src", e), document.body.appendChild(t));
            },
            wt: function (t) {
              let e, n;
              (void 0 === t.timeout && (t.timeout = 3e3),
                (e = t.args[0]),
                (n = t.args[1]));
              let i = function (e) {
                e.data.action &&
                  "tiktak_response" === e.data.action &&
                  (t.cb && t.cb(e.data.res),
                  window.removeEventListener("message", i, !1),
                  clearTimeout(r));
              };
              window.addEventListener("message", i, !1);
              let r = setTimeout(function () {
                (window.removeEventListener("message", i, !1),
                  t.cb && t.cb(null));
              }, t.timeout);
              window.postMessage(
                {
                  action: "tiktak_query",
                  url: e,
                  options: n,
                  location: window.location.href,
                },
                "*",
              );
            },
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          return {
            gt: function (t) {
              let e = t.parentElement;
              return t.clientHeight !== e.clientHeight ? t : this.gt(e);
            },
            yt: function (t) {
              let e = t.parentElement;
              return t.clientWidth !== e.clientWidth ? t : this.yt(e);
            },
            kt: function (t) {
              let e = t.parentElement;
              return t.clientHeight !== e.clientHeight ||
                t.clientWidth !== e.clientWidth
                ? t
                : this.kt(e);
            },
            $t(t, e) {
              let n = t.querySelectorAll(e),
                i = [];
              return (
                n.forEach(function (t) {
                  i.includes(t.parentElement) || i.push(t.parentElement);
                }),
                1 === i.length
                  ? i[0]
                  : i.find(function (t) {
                      let n = 0;
                      return (
                        t.querySelectorAll(e).forEach(function (e) {
                          e.parentElement === t && n++;
                        }),
                        n >= 2
                      );
                    })
              );
            },
            Ct: function (t, e) {
              return t.querySelectorAll("video") > 1 || t === document.body
                ? null
                : t.querySelectorAll(e).length >= 2
                  ? this.$t(t, e)
                  : this.Ct(t.parentElement, e);
            },
            St: function (t, e) {
              let n = null;
              return (
                t.querySelectorAll(e).forEach((t) => {
                  t.parentElement.querySelectorAll(e).length >= 2 &&
                    (n = t.parentElement);
                }),
                n
              );
            },
            Et: function (t, e) {
              if (t.querySelectorAll("video") > 1 || t === document.body)
                return null;
              let n;
              return t.querySelector(e) || this.Et(t.parentElement, e);
            },
            xt(t) {
              let e = 0,
                n = 0,
                i = null;
              return (
                t.forEach((t) => {
                  (t.imageHeight > 0 || t.imageWidth > 0) &&
                    (i =
                      t.imageURL &&
                      t.imageURL.urlList &&
                      Array.isArray(t.imageURL.urlList) &&
                      t.imageURL.urlList[0]);
                }),
                i
              );
            },
            Pt(t) {
              let e = [];
              return (
                t.forEach((t) => {
                  let n =
                    t.imageURL &&
                    t.imageURL.urlList &&
                    Array.isArray(t.imageURL.urlList) &&
                    t.imageURL.urlList[0];
                  n && e.push(n);
                }),
                e
              );
            },
            J: function (t, e, n) {
              function i(t, i) {
                var r = parseInt(t[e]),
                  o = parseInt(i[e]);
                return n
                  ? r < o
                    ? 1
                    : r > o
                      ? -1
                      : 0
                  : r > o
                    ? 1
                    : r < o
                      ? -1
                      : 0;
              }
              t.sort(i);
            },
          };
        })();
      },
      (t, e, n) => {
        !(function (e) {
          if (1) t.exports = e();
          else var n;
        })(function () {
          var t, e, i;
          return (function t(e, n, i) {
            function r(s, a) {
              if (!n[s]) {
                if (!e[s]) {
                  var u = void 0;
                  if (0) return require(s, !0);
                  if (o) return o(s, !0);
                  var c = new Error("Cannot find module '" + s + "'");
                  throw ((c.code = "MODULE_NOT_FOUND"), c);
                }
                var f = (n[s] = { exports: {} });
                e[s][0].call(
                  f.exports,
                  function (t) {
                    var n;
                    return r(e[s][1][t] || t);
                  },
                  f,
                  f.exports,
                  t,
                  e,
                  n,
                  i,
                );
              }
              return n[s].exports;
            }
            for (var o = void 0, s = 0; s < i.length; s++) r(i[s]);
            return r;
          })(
            {
              1: [
                function (t, e, n) {
                  var i = t("./utils"),
                    r = t("./support"),
                    o =
                      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
                  ((n.encode = function (t) {
                    for (
                      var e = [],
                        n,
                        r,
                        s,
                        a,
                        u,
                        c,
                        f,
                        l = 0,
                        d = t.length,
                        h = d,
                        _ = "string" !== i.getTypeOf(t);
                      l < t.length;
                    )
                      ((h = d - l),
                        _
                          ? ((n = t[l++]),
                            (r = l < d ? t[l++] : 0),
                            (s = l < d ? t[l++] : 0))
                          : ((n = t.charCodeAt(l++)),
                            (r = l < d ? t.charCodeAt(l++) : 0),
                            (s = l < d ? t.charCodeAt(l++) : 0)),
                        (a = n >> 2),
                        (u = ((3 & n) << 4) | (r >> 4)),
                        (c = h > 1 ? ((15 & r) << 2) | (s >> 6) : 64),
                        (f = h > 2 ? 63 & s : 64),
                        e.push(
                          o.charAt(a) + o.charAt(u) + o.charAt(c) + o.charAt(f),
                        ));
                    return e.join("");
                  }),
                    (n.decode = function (t) {
                      var e,
                        n,
                        i,
                        s,
                        a,
                        u,
                        c,
                        f = 0,
                        l = 0,
                        d = "data:";
                      if (t.substr(5) === d)
                        throw new Error(
                          "Invalid base64 input, it looks like a data url.",
                        );
                      var h =
                          (3 *
                            (t = t.replace(/[^A-Za-z0-9\+\/\=]/g, "")).length) /
                          4,
                        _;
                      if (
                        (t.charAt(t.length - 1) === o.charAt(64) && h--,
                        t.charAt(t.length - 2) === o.charAt(64) && h--,
                        h % 1 != 0)
                      )
                        throw new Error(
                          "Invalid base64 input, bad content length.",
                        );
                      for (
                        _ = r.uint8array
                          ? new Uint8Array(0 | h)
                          : new Array(0 | h);
                        f < t.length;
                      )
                        ((e =
                          ((s = o.indexOf(t.charAt(f++))) << 2) |
                          ((a = o.indexOf(t.charAt(f++))) >> 4)),
                          (n =
                            ((15 & a) << 4) |
                            ((u = o.indexOf(t.charAt(f++))) >> 2)),
                          (i = ((3 & u) << 6) | (c = o.indexOf(t.charAt(f++)))),
                          (_[l++] = e),
                          64 !== u && (_[l++] = n),
                          64 !== c && (_[l++] = i));
                      return _;
                    }));
                },
                { "./support": 30, "./utils": 32 },
              ],
              2: [
                function (t, e, n) {
                  var i = t("./external"),
                    r = t("./stream/DataWorker"),
                    o = t("./stream/DataLengthProbe"),
                    s = t("./stream/Crc32Probe"),
                    o = t("./stream/DataLengthProbe");
                  function a(t, e, n, i, r) {
                    ((this.compressedSize = t),
                      (this.uncompressedSize = e),
                      (this.crc32 = n),
                      (this.compression = i),
                      (this.compressedContent = r));
                  }
                  ((a.prototype = {
                    getContentWorker: function () {
                      var t = new r(i.Promise.resolve(this.compressedContent))
                          .pipe(this.compression.uncompressWorker())
                          .pipe(new o("data_length")),
                        e = this;
                      return (
                        t.on("end", function () {
                          if (
                            this.streamInfo.data_length !== e.uncompressedSize
                          )
                            throw new Error(
                              "Bug : uncompressed data size mismatch",
                            );
                        }),
                        t
                      );
                    },
                    getCompressedWorker: function () {
                      return new r(i.Promise.resolve(this.compressedContent))
                        .withStreamInfo("compressedSize", this.compressedSize)
                        .withStreamInfo(
                          "uncompressedSize",
                          this.uncompressedSize,
                        )
                        .withStreamInfo("crc32", this.crc32)
                        .withStreamInfo("compression", this.compression);
                    },
                  }),
                    (a.createWorkerFrom = function (t, e, n) {
                      return t
                        .pipe(new s())
                        .pipe(new o("uncompressedSize"))
                        .pipe(e.compressWorker(n))
                        .pipe(new o("compressedSize"))
                        .withStreamInfo("compression", e);
                    }),
                    (e.exports = a));
                },
                {
                  "./external": 6,
                  "./stream/Crc32Probe": 25,
                  "./stream/DataLengthProbe": 26,
                  "./stream/DataWorker": 27,
                },
              ],
              3: [
                function (t, e, n) {
                  var i = t("./stream/GenericWorker");
                  ((n.STORE = {
                    magic: "\0\0",
                    compressWorker: function (t) {
                      return new i("STORE compression");
                    },
                    uncompressWorker: function () {
                      return new i("STORE decompression");
                    },
                  }),
                    (n.DEFLATE = t("./flate")));
                },
                { "./flate": 7, "./stream/GenericWorker": 28 },
              ],
              4: [
                function (t, e, n) {
                  var i = t("./utils");
                  function r() {
                    for (var t, e = [], n = 0; n < 256; n++) {
                      t = n;
                      for (var i = 0; i < 8; i++)
                        t = 1 & t ? 3988292384 ^ (t >>> 1) : t >>> 1;
                      e[n] = t;
                    }
                    return e;
                  }
                  var o = r();
                  function s(t, e, n, i) {
                    var r = o,
                      s = i + n;
                    t = ~t;
                    for (var a = i; a < s; a++)
                      t = (t >>> 8) ^ r[255 & (t ^ e[a])];
                    return ~t;
                  }
                  function a(t, e, n, i) {
                    var r = o,
                      s = i + n;
                    t = ~t;
                    for (var a = i; a < s; a++)
                      t = (t >>> 8) ^ r[255 & (t ^ e.charCodeAt(a))];
                    return ~t;
                  }
                  e.exports = function t(e, n) {
                    return void 0 !== e && e.length
                      ? "string" !== i.getTypeOf(e)
                        ? s(0 | n, e, e.length, 0)
                        : a(0 | n, e, e.length, 0)
                      : 0;
                    var r;
                  };
                },
                { "./utils": 32 },
              ],
              5: [
                function (t, e, n) {
                  ((n.base64 = !1),
                    (n.binary = !1),
                    (n.dir = !1),
                    (n.createFolders = !0),
                    (n.date = null),
                    (n.compression = null),
                    (n.compressionOptions = null),
                    (n.comment = null),
                    (n.unixPermissions = null),
                    (n.dosPermissions = null));
                },
                {},
              ],
              6: [
                function (t, e, n) {
                  var i = null;
                  ((i = "undefined" != typeof Promise ? Promise : t("lie")),
                    (e.exports = { Promise: i }));
                },
                { lie: 58 },
              ],
              7: [
                function (t, e, n) {
                  var i =
                      "undefined" != typeof Uint8Array &&
                      "undefined" != typeof Uint16Array &&
                      "undefined" != typeof Uint32Array,
                    r = t("pako"),
                    o = t("./utils"),
                    s = t("./stream/GenericWorker"),
                    a = i ? "uint8array" : "array";
                  function u(t, e) {
                    (s.call(this, "FlateWorker/" + t),
                      (this._pako = new r[t]({
                        raw: !0,
                        level: e.level || -1,
                      })),
                      (this.meta = {}));
                    var n = this;
                    this._pako.onData = function (t) {
                      n.push({ data: t, meta: n.meta });
                    };
                  }
                  ((n.magic = "\b\0"),
                    o.inherits(u, s),
                    (u.prototype.processChunk = function (t) {
                      ((this.meta = t.meta),
                        this._pako.push(o.transformTo(a, t.data), !1));
                    }),
                    (u.prototype.flush = function () {
                      (s.prototype.flush.call(this), this._pako.push([], !0));
                    }),
                    (u.prototype.cleanUp = function () {
                      (s.prototype.cleanUp.call(this), (this._pako = null));
                    }),
                    (n.compressWorker = function (t) {
                      return new u("Deflate", t);
                    }),
                    (n.uncompressWorker = function () {
                      return new u("Inflate", {});
                    }));
                },
                { "./stream/GenericWorker": 28, "./utils": 32, pako: 59 },
              ],
              8: [
                function (t, e, n) {
                  var i = t("../utils"),
                    r = t("../stream/GenericWorker"),
                    o = t("../utf8"),
                    s = t("../crc32"),
                    a = t("../signature"),
                    u = function (t, e) {
                      var n = "",
                        i;
                      for (i = 0; i < e; i++)
                        ((n += String.fromCharCode(255 & t)), (t >>>= 8));
                      return n;
                    },
                    c = function (t, e) {
                      var n = t;
                      return (t || (n = e ? 16893 : 33204), (65535 & n) << 16);
                    },
                    f = function (t, e) {
                      return 63 & (t || 0);
                    },
                    l = function (t, e, n, r, l, d) {
                      var h = t.file,
                        _ = t.compression,
                        p = d !== o.utf8encode,
                        v = i.transformTo("string", d(h.name)),
                        b = i.transformTo("string", o.utf8encode(h.name)),
                        m = h.comment,
                        w = i.transformTo("string", d(m)),
                        g = i.transformTo("string", o.utf8encode(m)),
                        y = b.length !== h.name.length,
                        k = g.length !== m.length,
                        $,
                        C,
                        S = "",
                        E = "",
                        x = "",
                        P = h.dir,
                        A = h.date,
                        O = {
                          crc32: 0,
                          compressedSize: 0,
                          uncompressedSize: 0,
                        };
                      (e && !n) ||
                        ((O.crc32 = t.crc32),
                        (O.compressedSize = t.compressedSize),
                        (O.uncompressedSize = t.uncompressedSize));
                      var F = 0;
                      (e && (F |= 8), p || (!y && !k) || (F |= 2048));
                      var I = 0,
                        L = 0;
                      (P && (I |= 16),
                        "UNIX" === l
                          ? ((L = 798), (I |= c(h.unixPermissions, P)))
                          : ((L = 20), (I |= f(h.dosPermissions, P))),
                        ($ = A.getUTCHours()),
                        ($ <<= 6),
                        ($ |= A.getUTCMinutes()),
                        ($ <<= 5),
                        ($ |= A.getUTCSeconds() / 2),
                        (C = A.getUTCFullYear() - 1980),
                        (C <<= 4),
                        (C |= A.getUTCMonth() + 1),
                        (C <<= 5),
                        (C |= A.getUTCDate()),
                        y &&
                          ((E = u(1, 1) + u(s(v), 4) + b),
                          (S += "up" + u(E.length, 2) + E)),
                        k &&
                          ((x = u(1, 1) + u(s(w), 4) + g),
                          (S += "uc" + u(x.length, 2) + x)));
                      var B = "",
                        j,
                        M;
                      return (
                        (B += "\n\0"),
                        (B += u(F, 2)),
                        (B += _.magic),
                        (B += u($, 2)),
                        (B += u(C, 2)),
                        (B += u(O.crc32, 4)),
                        (B += u(O.compressedSize, 4)),
                        (B += u(O.uncompressedSize, 4)),
                        (B += u(v.length, 2)),
                        (B += u(S.length, 2)),
                        {
                          fileRecord: a.LOCAL_FILE_HEADER + B + v + S,
                          dirRecord:
                            a.CENTRAL_FILE_HEADER +
                            u(L, 2) +
                            B +
                            u(w.length, 2) +
                            "\0\0\0\0" +
                            u(I, 4) +
                            u(r, 4) +
                            v +
                            S +
                            w,
                        }
                      );
                    },
                    d = function (t, e, n, r, o) {
                      var s = "",
                        c = i.transformTo("string", o(r));
                      return (s =
                        a.CENTRAL_DIRECTORY_END +
                        "\0\0\0\0" +
                        u(t, 2) +
                        u(t, 2) +
                        u(e, 4) +
                        u(n, 4) +
                        u(c.length, 2) +
                        c);
                    },
                    h = function (t) {
                      var e = "";
                      return (e =
                        a.DATA_DESCRIPTOR +
                        u(t.crc32, 4) +
                        u(t.compressedSize, 4) +
                        u(t.uncompressedSize, 4));
                    };
                  function _(t, e, n, i) {
                    (r.call(this, "ZipFileWorker"),
                      (this.bytesWritten = 0),
                      (this.zipComment = e),
                      (this.zipPlatform = n),
                      (this.encodeFileName = i),
                      (this.streamFiles = t),
                      (this.accumulate = !1),
                      (this.contentBuffer = []),
                      (this.dirRecords = []),
                      (this.currentSourceOffset = 0),
                      (this.entriesCount = 0),
                      (this.currentFile = null),
                      (this._sources = []));
                  }
                  (i.inherits(_, r),
                    (_.prototype.push = function (t) {
                      var e = t.meta.percent || 0,
                        n = this.entriesCount,
                        i = this._sources.length;
                      this.accumulate
                        ? this.contentBuffer.push(t)
                        : ((this.bytesWritten += t.data.length),
                          r.prototype.push.call(this, {
                            data: t.data,
                            meta: {
                              currentFile: this.currentFile,
                              percent: n ? (e + 100 * (n - i - 1)) / n : 100,
                            },
                          }));
                    }),
                    (_.prototype.openedSource = function (t) {
                      ((this.currentSourceOffset = this.bytesWritten),
                        (this.currentFile = t.file.name));
                      var e = this.streamFiles && !t.file.dir;
                      if (e) {
                        var n = l(
                          t,
                          e,
                          !1,
                          this.currentSourceOffset,
                          this.zipPlatform,
                          this.encodeFileName,
                        );
                        this.push({ data: n.fileRecord, meta: { percent: 0 } });
                      } else this.accumulate = !0;
                    }),
                    (_.prototype.closedSource = function (t) {
                      this.accumulate = !1;
                      var e = this.streamFiles && !t.file.dir,
                        n = l(
                          t,
                          e,
                          !0,
                          this.currentSourceOffset,
                          this.zipPlatform,
                          this.encodeFileName,
                        );
                      if ((this.dirRecords.push(n.dirRecord), e))
                        this.push({ data: h(t), meta: { percent: 100 } });
                      else
                        for (
                          this.push({
                            data: n.fileRecord,
                            meta: { percent: 0 },
                          });
                          this.contentBuffer.length;
                        )
                          this.push(this.contentBuffer.shift());
                      this.currentFile = null;
                    }),
                    (_.prototype.flush = function () {
                      for (
                        var t = this.bytesWritten, e = 0;
                        e < this.dirRecords.length;
                        e++
                      )
                        this.push({
                          data: this.dirRecords[e],
                          meta: { percent: 100 },
                        });
                      var n = this.bytesWritten - t,
                        i = d(
                          this.dirRecords.length,
                          n,
                          t,
                          this.zipComment,
                          this.encodeFileName,
                        );
                      this.push({ data: i, meta: { percent: 100 } });
                    }),
                    (_.prototype.prepareNextSource = function () {
                      ((this.previous = this._sources.shift()),
                        this.openedSource(this.previous.streamInfo),
                        this.isPaused
                          ? this.previous.pause()
                          : this.previous.resume());
                    }),
                    (_.prototype.registerPrevious = function (t) {
                      this._sources.push(t);
                      var e = this;
                      return (
                        t.on("data", function (t) {
                          e.processChunk(t);
                        }),
                        t.on("end", function () {
                          (e.closedSource(e.previous.streamInfo),
                            e._sources.length
                              ? e.prepareNextSource()
                              : e.end());
                        }),
                        t.on("error", function (t) {
                          e.error(t);
                        }),
                        this
                      );
                    }),
                    (_.prototype.resume = function () {
                      return (
                        !!r.prototype.resume.call(this) &&
                        (!this.previous && this._sources.length
                          ? (this.prepareNextSource(), !0)
                          : this.previous ||
                              this._sources.length ||
                              this.generatedError
                            ? void 0
                            : (this.end(), !0))
                      );
                    }),
                    (_.prototype.error = function (t) {
                      var e = this._sources;
                      if (!r.prototype.error.call(this, t)) return !1;
                      for (var n = 0; n < e.length; n++)
                        try {
                          e[n].error(t);
                        } catch (t) {}
                      return !0;
                    }),
                    (_.prototype.lock = function () {
                      r.prototype.lock.call(this);
                      for (var t = this._sources, e = 0; e < t.length; e++)
                        t[e].lock();
                    }),
                    (e.exports = _));
                },
                {
                  "../crc32": 4,
                  "../signature": 23,
                  "../stream/GenericWorker": 28,
                  "../utf8": 31,
                  "../utils": 32,
                },
              ],
              9: [
                function (t, e, n) {
                  var i = t("../compressions"),
                    r = t("./ZipFileWorker"),
                    o = function (t, e) {
                      var n = t || e,
                        r = i[n];
                      if (!r)
                        throw new Error(
                          n + " is not a valid compression method !",
                        );
                      return r;
                    };
                  n.generateWorker = function (t, e, n) {
                    var i = new r(
                        e.streamFiles,
                        n,
                        e.platform,
                        e.encodeFileName,
                      ),
                      s = 0;
                    try {
                      (t.forEach(function (t, n) {
                        s++;
                        var r = o(n.options.compression, e.compression),
                          a =
                            n.options.compressionOptions ||
                            e.compressionOptions ||
                            {},
                          u = n.dir,
                          c = n.date;
                        n._compressWorker(r, a)
                          .withStreamInfo("file", {
                            name: t,
                            dir: u,
                            date: c,
                            comment: n.comment || "",
                            unixPermissions: n.unixPermissions,
                            dosPermissions: n.dosPermissions,
                          })
                          .pipe(i);
                      }),
                        (i.entriesCount = s));
                    } catch (t) {
                      i.error(t);
                    }
                    return i;
                  };
                },
                { "../compressions": 3, "./ZipFileWorker": 8 },
              ],
              10: [
                function (t, e, n) {
                  function i() {
                    if (!(this instanceof i)) return new i();
                    if (arguments.length)
                      throw new Error(
                        "The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.",
                      );
                    ((this.files = {}),
                      (this.comment = null),
                      (this.root = ""),
                      (this.clone = function () {
                        var t = new i();
                        for (var e in this)
                          "function" != typeof this[e] && (t[e] = this[e]);
                        return t;
                      }));
                  }
                  ((i.prototype = t("./object")),
                    (i.prototype.loadAsync = t("./load")),
                    (i.support = t("./support")),
                    (i.defaults = t("./defaults")),
                    (i.version = "3.1.2"),
                    (i.loadAsync = function (t, e) {
                      return new i().loadAsync(t, e);
                    }),
                    (i.external = t("./external")),
                    (e.exports = i));
                },
                {
                  "./defaults": 5,
                  "./external": 6,
                  "./load": 11,
                  "./object": 15,
                  "./support": 30,
                },
              ],
              11: [
                function (t, e, n) {
                  var i = t("./utils"),
                    r = t("./external"),
                    o = t("./utf8"),
                    i = t("./utils"),
                    s = t("./zipEntries"),
                    a = t("./stream/Crc32Probe"),
                    u = t("./nodejsUtils");
                  function c(t) {
                    return new r.Promise(function (e, n) {
                      var i = t.decompressed.getContentWorker().pipe(new a());
                      i.on("error", function (t) {
                        n(t);
                      })
                        .on("end", function () {
                          i.streamInfo.crc32 !== t.decompressed.crc32
                            ? n(new Error("Corrupted zip : CRC32 mismatch"))
                            : e();
                        })
                        .resume();
                    });
                  }
                  e.exports = function (t, e) {
                    var n = this;
                    return (
                      (e = i.extend(e || {}, {
                        base64: !1,
                        checkCRC32: !1,
                        optimizedBinaryString: !1,
                        createFolders: !1,
                        decodeFileName: o.utf8decode,
                      })),
                      u.isNode && u.isStream(t)
                        ? r.Promise.reject(
                            new Error(
                              "JSZip can't accept a stream when loading a zip file.",
                            ),
                          )
                        : i
                            .prepareContent(
                              "the loaded zip file",
                              t,
                              !0,
                              e.optimizedBinaryString,
                              e.base64,
                            )
                            .then(function (t) {
                              var n = new s(e);
                              return (n.load(t), n);
                            })
                            .then(function t(n) {
                              var i = [r.Promise.resolve(n)],
                                o = n.files;
                              if (e.checkCRC32)
                                for (var s = 0; s < o.length; s++)
                                  i.push(c(o[s]));
                              return r.Promise.all(i);
                            })
                            .then(function t(i) {
                              for (
                                var r = i.shift(), o = r.files, s = 0;
                                s < o.length;
                                s++
                              ) {
                                var a = o[s];
                                n.file(a.fileNameStr, a.decompressed, {
                                  binary: !0,
                                  optimizedBinaryString: !0,
                                  date: a.date,
                                  dir: a.dir,
                                  comment: a.fileCommentStr.length
                                    ? a.fileCommentStr
                                    : null,
                                  unixPermissions: a.unixPermissions,
                                  dosPermissions: a.dosPermissions,
                                  createFolders: e.createFolders,
                                });
                              }
                              return (
                                r.zipComment.length &&
                                  (n.comment = r.zipComment),
                                n
                              );
                            })
                    );
                  };
                },
                {
                  "./external": 6,
                  "./nodejsUtils": 14,
                  "./stream/Crc32Probe": 25,
                  "./utf8": 31,
                  "./utils": 32,
                  "./zipEntries": 33,
                },
              ],
              12: [
                function (t, e, n) {
                  var i = t("../utils"),
                    r = t("../stream/GenericWorker");
                  function o(t, e) {
                    (r.call(this, "Nodejs stream input adapter for " + t),
                      (this._upstreamEnded = !1),
                      this._bindStream(e));
                  }
                  (i.inherits(o, r),
                    (o.prototype._bindStream = function (t) {
                      var e = this;
                      ((this._stream = t),
                        t.pause(),
                        t
                          .on("data", function (t) {
                            e.push({ data: t, meta: { percent: 0 } });
                          })
                          .on("error", function (t) {
                            e.isPaused ? (this.generatedError = t) : e.error(t);
                          })
                          .on("end", function () {
                            e.isPaused ? (e._upstreamEnded = !0) : e.end();
                          }));
                    }),
                    (o.prototype.pause = function () {
                      return (
                        !!r.prototype.pause.call(this) &&
                        (this._stream.pause(), !0)
                      );
                    }),
                    (o.prototype.resume = function () {
                      return (
                        !!r.prototype.resume.call(this) &&
                        (this._upstreamEnded
                          ? this.end()
                          : this._stream.resume(),
                        !0)
                      );
                    }),
                    (e.exports = o));
                },
                { "../stream/GenericWorker": 28, "../utils": 32 },
              ],
              13: [
                function (t, e, n) {
                  var i = t("readable-stream").Readable,
                    r;
                  function o(t, e, n) {
                    (i.call(this, e), (this._helper = t));
                    var r = this;
                    t.on("data", function (t, e) {
                      (r.push(t) || r._helper.pause(), n && n(e));
                    })
                      .on("error", function (t) {
                        r.emit("error", t);
                      })
                      .on("end", function () {
                        r.push(null);
                      });
                  }
                  (t("util").inherits(o, i),
                    (o.prototype._read = function () {
                      this._helper.resume();
                    }),
                    (e.exports = o));
                },
                { "readable-stream": 16, util: void 0 },
              ],
              14: [
                function (t, e, n) {
                  e.exports = {
                    isNode: "undefined" != typeof Buffer,
                    newBuffer: function (t, e) {
                      return new Buffer(t, e);
                    },
                    isBuffer: function (t) {
                      return Buffer.isBuffer(t);
                    },
                    isStream: function (t) {
                      return (
                        t &&
                        "function" == typeof t.on &&
                        "function" == typeof t.pause &&
                        "function" == typeof t.resume
                      );
                    },
                  };
                },
                {},
              ],
              15: [
                function (t, e, n) {
                  var i = t("./utf8"),
                    r = t("./utils"),
                    o = t("./stream/GenericWorker"),
                    s = t("./stream/StreamHelper"),
                    a = t("./defaults"),
                    u = t("./compressedObject"),
                    c = t("./zipObject"),
                    f = t("./generate"),
                    l = t("./nodejsUtils"),
                    d = t("./nodejs/NodejsStreamInputAdapter"),
                    h = function (t, e, n) {
                      var i = r.getTypeOf(e),
                        s,
                        f = r.extend(n || {}, a);
                      ((f.date = f.date || new Date()),
                        null !== f.compression &&
                          (f.compression = f.compression.toUpperCase()),
                        "string" == typeof f.unixPermissions &&
                          (f.unixPermissions = parseInt(f.unixPermissions, 8)),
                        f.unixPermissions &&
                          16384 & f.unixPermissions &&
                          (f.dir = !0),
                        f.dosPermissions &&
                          16 & f.dosPermissions &&
                          (f.dir = !0),
                        f.dir && (t = p(t)),
                        f.createFolders && (s = _(t)) && v.call(this, s, !0));
                      var h =
                          "string" === i && !1 === f.binary && !1 === f.base64,
                        b;
                      ((n && void 0 !== n.binary) || (f.binary = !h),
                        ((e instanceof u && 0 === e.uncompressedSize) ||
                          f.dir ||
                          !e ||
                          0 === e.length) &&
                          ((f.base64 = !1),
                          (f.binary = !0),
                          (e = ""),
                          (f.compression = "STORE"),
                          (i = "string")));
                      var m = null;
                      m =
                        e instanceof u || e instanceof o
                          ? e
                          : l.isNode && l.isStream(e)
                            ? new d(t, e)
                            : r.prepareContent(
                                t,
                                e,
                                f.binary,
                                f.optimizedBinaryString,
                                f.base64,
                              );
                      var w = new c(t, m, f);
                      this.files[t] = w;
                    },
                    _ = function (t) {
                      "/" === t.slice(-1) && (t = t.substring(0, t.length - 1));
                      var e = t.lastIndexOf("/");
                      return e > 0 ? t.substring(0, e) : "";
                    },
                    p = function (t) {
                      return ("/" !== t.slice(-1) && (t += "/"), t);
                    },
                    v = function (t, e) {
                      return (
                        (e = void 0 !== e ? e : a.createFolders),
                        (t = p(t)),
                        this.files[t] ||
                          h.call(this, t, null, { dir: !0, createFolders: e }),
                        this.files[t]
                      );
                    };
                  function b(t) {
                    return (
                      "[object RegExp]" === Object.prototype.toString.call(t)
                    );
                  }
                  var m = {
                    load: function () {
                      throw new Error(
                        "This method has been removed in JSZip 3.0, please check the upgrade guide.",
                      );
                    },
                    forEach: function (t) {
                      var e, n, i;
                      for (e in this.files)
                        this.files.hasOwnProperty(e) &&
                          ((i = this.files[e]),
                          (n = e.slice(this.root.length, e.length)) &&
                            e.slice(0, this.root.length) === this.root &&
                            t(n, i));
                    },
                    filter: function (t) {
                      var e = [];
                      return (
                        this.forEach(function (n, i) {
                          t(n, i) && e.push(i);
                        }),
                        e
                      );
                    },
                    file: function (t, e, n) {
                      if (1 === arguments.length) {
                        if (b(t)) {
                          var i = t;
                          return this.filter(function (t, e) {
                            return !e.dir && i.test(t);
                          });
                        }
                        var r = this.files[this.root + t];
                        return r && !r.dir ? r : null;
                      }
                      return ((t = this.root + t), h.call(this, t, e, n), this);
                    },
                    folder: function (t) {
                      if (!t) return this;
                      if (b(t))
                        return this.filter(function (e, n) {
                          return n.dir && t.test(e);
                        });
                      var e = this.root + t,
                        n = v.call(this, e),
                        i = this.clone();
                      return ((i.root = n.name), i);
                    },
                    remove: function (t) {
                      t = this.root + t;
                      var e = this.files[t];
                      if (
                        (e ||
                          ("/" !== t.slice(-1) && (t += "/"),
                          (e = this.files[t])),
                        e && !e.dir)
                      )
                        delete this.files[t];
                      else
                        for (
                          var n = this.filter(function (e, n) {
                              return n.name.slice(0, t.length) === t;
                            }),
                            i = 0;
                          i < n.length;
                          i++
                        )
                          delete this.files[n[i].name];
                      return this;
                    },
                    generate: function (t) {
                      throw new Error(
                        "This method has been removed in JSZip 3.0, please check the upgrade guide.",
                      );
                    },
                    generateInternalStream: function (t) {
                      var e,
                        n = {};
                      try {
                        if (
                          (((n = r.extend(t || {}, {
                            streamFiles: !1,
                            compression: "STORE",
                            compressionOptions: null,
                            type: "",
                            platform: "DOS",
                            comment: null,
                            mimeType: "application/zip",
                            encodeFileName: i.utf8encode,
                          })).type = n.type.toLowerCase()),
                          (n.compression = n.compression.toUpperCase()),
                          "binarystring" === n.type && (n.type = "string"),
                          !n.type)
                        )
                          throw new Error("No output type specified.");
                        (r.checkSupport(n.type),
                          ("darwin" !== n.platform &&
                            "freebsd" !== n.platform &&
                            "linux" !== n.platform &&
                            "sunos" !== n.platform) ||
                            (n.platform = "UNIX"),
                          "win32" === n.platform && (n.platform = "DOS"));
                        var a = n.comment || this.comment || "";
                        e = f.generateWorker(this, n, a);
                      } catch (t) {
                        (e = new o("error")).error(t);
                      }
                      return new s(e, n.type || "string", n.mimeType);
                    },
                    generateAsync: function (t, e) {
                      return this.generateInternalStream(t).accumulate(e);
                    },
                    generateNodeStream: function (t, e) {
                      return (
                        (t = t || {}).type || (t.type = "nodebuffer"),
                        this.generateInternalStream(t).toNodejsStream(e)
                      );
                    },
                  };
                  e.exports = m;
                },
                {
                  "./compressedObject": 2,
                  "./defaults": 5,
                  "./generate": 9,
                  "./nodejs/NodejsStreamInputAdapter": 12,
                  "./nodejsUtils": 14,
                  "./stream/GenericWorker": 28,
                  "./stream/StreamHelper": 29,
                  "./utf8": 31,
                  "./utils": 32,
                  "./zipObject": 35,
                },
              ],
              16: [
                function (t, e, n) {
                  e.exports = t("stream");
                },
                { stream: void 0 },
              ],
              17: [
                function (t, e, n) {
                  var i = t("./DataReader"),
                    r;
                  function o(t) {
                    i.call(this, t);
                    for (var e = 0; e < this.data.length; e++)
                      t[e] = 255 & t[e];
                  }
                  (t("../utils").inherits(o, i),
                    (o.prototype.byteAt = function (t) {
                      return this.data[this.zero + t];
                    }),
                    (o.prototype.lastIndexOfSignature = function (t) {
                      for (
                        var e = t.charCodeAt(0),
                          n = t.charCodeAt(1),
                          i = t.charCodeAt(2),
                          r = t.charCodeAt(3),
                          o = this.length - 4;
                        o >= 0;
                        --o
                      )
                        if (
                          this.data[o] === e &&
                          this.data[o + 1] === n &&
                          this.data[o + 2] === i &&
                          this.data[o + 3] === r
                        )
                          return o - this.zero;
                      return -1;
                    }),
                    (o.prototype.readAndCheckSignature = function (t) {
                      var e = t.charCodeAt(0),
                        n = t.charCodeAt(1),
                        i = t.charCodeAt(2),
                        r = t.charCodeAt(3),
                        o = this.readData(4);
                      return (
                        e === o[0] && n === o[1] && i === o[2] && r === o[3]
                      );
                    }),
                    (o.prototype.readData = function (t) {
                      if ((this.checkOffset(t), 0 === t)) return [];
                      var e = this.data.slice(
                        this.zero + this.index,
                        this.zero + this.index + t,
                      );
                      return ((this.index += t), e);
                    }),
                    (e.exports = o));
                },
                { "../utils": 32, "./DataReader": 18 },
              ],
              18: [
                function (t, e, n) {
                  var i = t("../utils");
                  function r(t) {
                    ((this.data = t),
                      (this.length = t.length),
                      (this.index = 0),
                      (this.zero = 0));
                  }
                  ((r.prototype = {
                    checkOffset: function (t) {
                      this.checkIndex(this.index + t);
                    },
                    checkIndex: function (t) {
                      if (this.length < this.zero + t || t < 0)
                        throw new Error(
                          "End of data reached (data length = " +
                            this.length +
                            ", asked index = " +
                            t +
                            "). Corrupted zip ?",
                        );
                    },
                    setIndex: function (t) {
                      (this.checkIndex(t), (this.index = t));
                    },
                    skip: function (t) {
                      this.setIndex(this.index + t);
                    },
                    byteAt: function (t) {},
                    readInt: function (t) {
                      var e = 0,
                        n;
                      for (
                        this.checkOffset(t), n = this.index + t - 1;
                        n >= this.index;
                        n--
                      )
                        e = (e << 8) + this.byteAt(n);
                      return ((this.index += t), e);
                    },
                    readString: function (t) {
                      return i.transformTo("string", this.readData(t));
                    },
                    readData: function (t) {},
                    lastIndexOfSignature: function (t) {},
                    readAndCheckSignature: function (t) {},
                    readDate: function () {
                      var t = this.readInt(4);
                      return new Date(
                        Date.UTC(
                          1980 + ((t >> 25) & 127),
                          ((t >> 21) & 15) - 1,
                          (t >> 16) & 31,
                          (t >> 11) & 31,
                          (t >> 5) & 63,
                          (31 & t) << 1,
                        ),
                      );
                    },
                  }),
                    (e.exports = r));
                },
                { "../utils": 32 },
              ],
              19: [
                function (t, e, n) {
                  var i = t("./Uint8ArrayReader"),
                    r;
                  function o(t) {
                    i.call(this, t);
                  }
                  (t("../utils").inherits(o, i),
                    (o.prototype.readData = function (t) {
                      this.checkOffset(t);
                      var e = this.data.slice(
                        this.zero + this.index,
                        this.zero + this.index + t,
                      );
                      return ((this.index += t), e);
                    }),
                    (e.exports = o));
                },
                { "../utils": 32, "./Uint8ArrayReader": 21 },
              ],
              20: [
                function (t, e, n) {
                  var i = t("./DataReader"),
                    r;
                  function o(t) {
                    i.call(this, t);
                  }
                  (t("../utils").inherits(o, i),
                    (o.prototype.byteAt = function (t) {
                      return this.data.charCodeAt(this.zero + t);
                    }),
                    (o.prototype.lastIndexOfSignature = function (t) {
                      return this.data.lastIndexOf(t) - this.zero;
                    }),
                    (o.prototype.readAndCheckSignature = function (t) {
                      var e;
                      return t === this.readData(4);
                    }),
                    (o.prototype.readData = function (t) {
                      this.checkOffset(t);
                      var e = this.data.slice(
                        this.zero + this.index,
                        this.zero + this.index + t,
                      );
                      return ((this.index += t), e);
                    }),
                    (e.exports = o));
                },
                { "../utils": 32, "./DataReader": 18 },
              ],
              21: [
                function (t, e, n) {
                  var i = t("./ArrayReader"),
                    r;
                  function o(t) {
                    i.call(this, t);
                  }
                  (t("../utils").inherits(o, i),
                    (o.prototype.readData = function (t) {
                      if ((this.checkOffset(t), 0 === t))
                        return new Uint8Array(0);
                      var e = this.data.subarray(
                        this.zero + this.index,
                        this.zero + this.index + t,
                      );
                      return ((this.index += t), e);
                    }),
                    (e.exports = o));
                },
                { "../utils": 32, "./ArrayReader": 17 },
              ],
              22: [
                function (t, e, n) {
                  var i = t("../utils"),
                    r = t("../support"),
                    o = t("./ArrayReader"),
                    s = t("./StringReader"),
                    a = t("./NodeBufferReader"),
                    u = t("./Uint8ArrayReader");
                  e.exports = function (t) {
                    var e = i.getTypeOf(t);
                    return (
                      i.checkSupport(e),
                      "string" !== e || r.uint8array
                        ? "nodebuffer" === e
                          ? new a(t)
                          : r.uint8array
                            ? new u(i.transformTo("uint8array", t))
                            : new o(i.transformTo("array", t))
                        : new s(t)
                    );
                  };
                },
                {
                  "../support": 30,
                  "../utils": 32,
                  "./ArrayReader": 17,
                  "./NodeBufferReader": 19,
                  "./StringReader": 20,
                  "./Uint8ArrayReader": 21,
                },
              ],
              23: [
                function (t, e, n) {
                  ((n.LOCAL_FILE_HEADER = "PK"),
                    (n.CENTRAL_FILE_HEADER = "PK"),
                    (n.CENTRAL_DIRECTORY_END = "PK"),
                    (n.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK"),
                    (n.ZIP64_CENTRAL_DIRECTORY_END = "PK"),
                    (n.DATA_DESCRIPTOR = "PK\b"));
                },
                {},
              ],
              24: [
                function (t, e, n) {
                  var i = t("./GenericWorker"),
                    r = t("../utils");
                  function o(t) {
                    (i.call(this, "ConvertWorker to " + t),
                      (this.destType = t));
                  }
                  (r.inherits(o, i),
                    (o.prototype.processChunk = function (t) {
                      this.push({
                        data: r.transformTo(this.destType, t.data),
                        meta: t.meta,
                      });
                    }),
                    (e.exports = o));
                },
                { "../utils": 32, "./GenericWorker": 28 },
              ],
              25: [
                function (t, e, n) {
                  var i = t("./GenericWorker"),
                    r = t("../crc32"),
                    o;
                  function s() {
                    i.call(this, "Crc32Probe");
                  }
                  (t("../utils").inherits(s, i),
                    (s.prototype.processChunk = function (t) {
                      ((this.streamInfo.crc32 = r(
                        t.data,
                        this.streamInfo.crc32 || 0,
                      )),
                        this.push(t));
                    }),
                    (e.exports = s));
                },
                { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 },
              ],
              26: [
                function (t, e, n) {
                  var i = t("../utils"),
                    r = t("./GenericWorker");
                  function o(t) {
                    (r.call(this, "DataLengthProbe for " + t),
                      (this.propName = t),
                      this.withStreamInfo(t, 0));
                  }
                  (i.inherits(o, r),
                    (o.prototype.processChunk = function (t) {
                      if (t) {
                        var e = this.streamInfo[this.propName] || 0;
                        this.streamInfo[this.propName] = e + t.data.length;
                      }
                      r.prototype.processChunk.call(this, t);
                    }),
                    (e.exports = o));
                },
                { "../utils": 32, "./GenericWorker": 28 },
              ],
              27: [
                function (t, e, n) {
                  var i = t("../utils"),
                    r = t("./GenericWorker"),
                    o = 16384;
                  function s(t) {
                    r.call(this, "DataWorker");
                    var e = this;
                    ((this.dataIsReady = !1),
                      (this.index = 0),
                      (this.max = 0),
                      (this.data = null),
                      (this.type = ""),
                      (this._tickScheduled = !1),
                      t.then(
                        function (t) {
                          ((e.dataIsReady = !0),
                            (e.data = t),
                            (e.max = (t && t.length) || 0),
                            (e.type = i.getTypeOf(t)),
                            e.isPaused || e._tickAndRepeat());
                        },
                        function (t) {
                          e.error(t);
                        },
                      ));
                  }
                  (i.inherits(s, r),
                    (s.prototype.cleanUp = function () {
                      (r.prototype.cleanUp.call(this), (this.data = null));
                    }),
                    (s.prototype.resume = function () {
                      return (
                        !!r.prototype.resume.call(this) &&
                        (!this._tickScheduled &&
                          this.dataIsReady &&
                          ((this._tickScheduled = !0),
                          i.delay(this._tickAndRepeat, [], this)),
                        !0)
                      );
                    }),
                    (s.prototype._tickAndRepeat = function () {
                      ((this._tickScheduled = !1),
                        this.isPaused ||
                          this.isFinished ||
                          (this._tick(),
                          this.isFinished ||
                            (i.delay(this._tickAndRepeat, [], this),
                            (this._tickScheduled = !0))));
                    }),
                    (s.prototype._tick = function () {
                      if (this.isPaused || this.isFinished) return !1;
                      var t = o,
                        e = null,
                        n = Math.min(this.max, this.index + t);
                      if (this.index >= this.max) return this.end();
                      switch (this.type) {
                        case "string":
                          e = this.data.substring(this.index, n);
                          break;
                        case "uint8array":
                          e = this.data.subarray(this.index, n);
                          break;
                        case "array":
                        case "nodebuffer":
                          e = this.data.slice(this.index, n);
                          break;
                      }
                      return (
                        (this.index = n),
                        this.push({
                          data: e,
                          meta: {
                            percent: this.max
                              ? (this.index / this.max) * 100
                              : 0,
                          },
                        })
                      );
                    }),
                    (e.exports = s));
                },
                { "../utils": 32, "./GenericWorker": 28 },
              ],
              28: [
                function (t, e, n) {
                  function i(t) {
                    ((this.name = t || "default"),
                      (this.streamInfo = {}),
                      (this.generatedError = null),
                      (this.extraStreamInfo = {}),
                      (this.isPaused = !0),
                      (this.isFinished = !1),
                      (this.isLocked = !1),
                      (this._listeners = { data: [], end: [], error: [] }),
                      (this.previous = null));
                  }
                  ((i.prototype = {
                    push: function (t) {
                      this.emit("data", t);
                    },
                    end: function () {
                      if (this.isFinished) return !1;
                      this.flush();
                      try {
                        (this.emit("end"),
                          this.cleanUp(),
                          (this.isFinished = !0));
                      } catch (t) {
                        this.emit("error", t);
                      }
                      return !0;
                    },
                    error: function (t) {
                      return (
                        !this.isFinished &&
                        (this.isPaused
                          ? (this.generatedError = t)
                          : ((this.isFinished = !0),
                            this.emit("error", t),
                            this.previous && this.previous.error(t),
                            this.cleanUp()),
                        !0)
                      );
                    },
                    on: function (t, e) {
                      return (this._listeners[t].push(e), this);
                    },
                    cleanUp: function () {
                      ((this.streamInfo =
                        this.generatedError =
                        this.extraStreamInfo =
                          null),
                        (this._listeners = []));
                    },
                    emit: function (t, e) {
                      if (this._listeners[t])
                        for (var n = 0; n < this._listeners[t].length; n++)
                          this._listeners[t][n].call(this, e);
                    },
                    pipe: function (t) {
                      return t.registerPrevious(this);
                    },
                    registerPrevious: function (t) {
                      if (this.isLocked)
                        throw new Error(
                          "The stream '" + this + "' has already been used.",
                        );
                      ((this.streamInfo = t.streamInfo),
                        this.mergeStreamInfo(),
                        (this.previous = t));
                      var e = this;
                      return (
                        t.on("data", function (t) {
                          e.processChunk(t);
                        }),
                        t.on("end", function () {
                          e.end();
                        }),
                        t.on("error", function (t) {
                          e.error(t);
                        }),
                        this
                      );
                    },
                    pause: function () {
                      return (
                        !this.isPaused &&
                        !this.isFinished &&
                        ((this.isPaused = !0),
                        this.previous && this.previous.pause(),
                        !0)
                      );
                    },
                    resume: function () {
                      if (!this.isPaused || this.isFinished) return !1;
                      this.isPaused = !1;
                      var t = !1;
                      return (
                        this.generatedError &&
                          (this.error(this.generatedError), (t = !0)),
                        this.previous && this.previous.resume(),
                        !t
                      );
                    },
                    flush: function () {},
                    processChunk: function (t) {
                      this.push(t);
                    },
                    withStreamInfo: function (t, e) {
                      return (
                        (this.extraStreamInfo[t] = e),
                        this.mergeStreamInfo(),
                        this
                      );
                    },
                    mergeStreamInfo: function () {
                      for (var t in this.extraStreamInfo)
                        this.extraStreamInfo.hasOwnProperty(t) &&
                          (this.streamInfo[t] = this.extraStreamInfo[t]);
                    },
                    lock: function () {
                      if (this.isLocked)
                        throw new Error(
                          "The stream '" + this + "' has already been used.",
                        );
                      ((this.isLocked = !0),
                        this.previous && this.previous.lock());
                    },
                    toString: function () {
                      var t = "Worker " + this.name;
                      return this.previous ? this.previous + " -> " + t : t;
                    },
                  }),
                    (e.exports = i));
                },
                {},
              ],
              29: [
                function (t, e, n) {
                  var i = t("../utils"),
                    r = t("./ConvertWorker"),
                    o = t("./GenericWorker"),
                    s = t("../base64"),
                    a = t("../support"),
                    u = t("../external"),
                    c = null;
                  if (a.nodestream)
                    try {
                      c = t("../nodejs/NodejsStreamOutputAdapter");
                    } catch (t) {}
                  function f(t, e, n) {
                    switch (t) {
                      case "blob":
                        return i.newBlob(i.transformTo("arraybuffer", e), n);
                      case "base64":
                        return s.encode(e);
                      default:
                        return i.transformTo(t, e);
                    }
                  }
                  function l(t, e, n) {
                    var i,
                      r = 0,
                      o = null,
                      s = 0;
                    for (i = 0; i < e.length; i++) s += e[i].length;
                    switch (t) {
                      case "string":
                        return e.join("");
                      case "array":
                        return Array.prototype.concat.apply([], e);
                      case "uint8array":
                        for (o = new Uint8Array(s), i = 0; i < e.length; i++)
                          (o.set(e[i], r), (r += e[i].length));
                        return o;
                      case "nodebuffer":
                        return Buffer.concat(e);
                      default:
                        throw new Error(
                          "concat : unsupported type '" + t + "'",
                        );
                    }
                  }
                  function d(t, e) {
                    return new u.Promise(function (n, i) {
                      var r = [],
                        o = t._internalType,
                        s = t._outputType,
                        a = t._mimeType;
                      t.on("data", function (t, n) {
                        (r.push(t), e && e(n));
                      })
                        .on("error", function (t) {
                          ((r = []), i(t));
                        })
                        .on("end", function () {
                          try {
                            var t = f(s, l(o, r, e), a);
                            n(t);
                          } catch (t) {
                            i(t);
                          }
                          r = [];
                        })
                        .resume();
                    });
                  }
                  function h(t, e, n) {
                    var s = e;
                    switch (e) {
                      case "blob":
                      case "arraybuffer":
                        s = "uint8array";
                        break;
                      case "base64":
                        s = "string";
                        break;
                    }
                    try {
                      ((this._internalType = s),
                        (this._outputType = e),
                        (this._mimeType = n),
                        i.checkSupport(s),
                        (this._worker = t.pipe(new r(s))),
                        t.lock());
                    } catch (t) {
                      ((this._worker = new o("error")), this._worker.error(t));
                    }
                  }
                  ((h.prototype = {
                    accumulate: function (t) {
                      return d(this, t);
                    },
                    on: function (t, e) {
                      var n = this;
                      return (
                        "data" === t
                          ? this._worker.on(t, function (t) {
                              e.call(n, t.data, t.meta);
                            })
                          : this._worker.on(t, function () {
                              i.delay(e, arguments, n);
                            }),
                        this
                      );
                    },
                    resume: function () {
                      return (
                        i.delay(this._worker.resume, [], this._worker),
                        this
                      );
                    },
                    pause: function () {
                      return (this._worker.pause(), this);
                    },
                    toNodejsStream: function (t) {
                      if (
                        (i.checkSupport("nodestream"),
                        "nodebuffer" !== this._outputType)
                      )
                        throw new Error(
                          this._outputType + " is not supported by this method",
                        );
                      return new c(
                        this,
                        { objectMode: "nodebuffer" !== this._outputType },
                        t,
                      );
                    },
                  }),
                    (e.exports = h));
                },
                {
                  "../base64": 1,
                  "../external": 6,
                  "../nodejs/NodejsStreamOutputAdapter": 13,
                  "../support": 30,
                  "../utils": 32,
                  "./ConvertWorker": 24,
                  "./GenericWorker": 28,
                },
              ],
              30: [
                function (t, e, n) {
                  if (
                    ((n.base64 = !0),
                    (n.array = !0),
                    (n.string = !0),
                    (n.arraybuffer =
                      "undefined" != typeof ArrayBuffer &&
                      "undefined" != typeof Uint8Array),
                    (n.nodebuffer = "undefined" != typeof Buffer),
                    (n.uint8array = "undefined" != typeof Uint8Array),
                    "undefined" == typeof ArrayBuffer)
                  )
                    n.blob = !1;
                  else {
                    var i = new ArrayBuffer(0);
                    try {
                      n.blob =
                        0 === new Blob([i], { type: "application/zip" }).size;
                    } catch (t) {
                      try {
                        var r,
                          o = new (
                            window.BlobBuilder ||
                            window.WebKitBlobBuilder ||
                            window.MozBlobBuilder ||
                            window.MSBlobBuilder
                          )();
                        (o.append(i),
                          (n.blob = 0 === o.getBlob("application/zip").size));
                      } catch (t) {
                        n.blob = !1;
                      }
                    }
                  }
                  try {
                    n.nodestream = !!t("readable-stream").Readable;
                  } catch (t) {
                    n.nodestream = !1;
                  }
                },
                { "readable-stream": 16 },
              ],
              31: [
                function (t, e, n) {
                  for (
                    var i = t("./utils"),
                      r = t("./support"),
                      o = t("./nodejsUtils"),
                      s = t("./stream/GenericWorker"),
                      a = new Array(256),
                      u = 0;
                    u < 256;
                    u++
                  )
                    a[u] =
                      u >= 252
                        ? 6
                        : u >= 248
                          ? 5
                          : u >= 240
                            ? 4
                            : u >= 224
                              ? 3
                              : u >= 192
                                ? 2
                                : 1;
                  a[254] = a[254] = 1;
                  var c = function (t) {
                      var e,
                        n,
                        i,
                        o,
                        s,
                        a = t.length,
                        u = 0;
                      for (o = 0; o < a; o++)
                        (55296 == (64512 & (n = t.charCodeAt(o))) &&
                          o + 1 < a &&
                          56320 == (64512 & (i = t.charCodeAt(o + 1))) &&
                          ((n = 65536 + ((n - 55296) << 10) + (i - 56320)),
                          o++),
                          (u +=
                            n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4));
                      for (
                        e = r.uint8array ? new Uint8Array(u) : new Array(u),
                          s = 0,
                          o = 0;
                        s < u;
                        o++
                      )
                        (55296 == (64512 & (n = t.charCodeAt(o))) &&
                          o + 1 < a &&
                          56320 == (64512 & (i = t.charCodeAt(o + 1))) &&
                          ((n = 65536 + ((n - 55296) << 10) + (i - 56320)),
                          o++),
                          n < 128
                            ? (e[s++] = n)
                            : n < 2048
                              ? ((e[s++] = 192 | (n >>> 6)),
                                (e[s++] = 128 | (63 & n)))
                              : n < 65536
                                ? ((e[s++] = 224 | (n >>> 12)),
                                  (e[s++] = 128 | ((n >>> 6) & 63)),
                                  (e[s++] = 128 | (63 & n)))
                                : ((e[s++] = 240 | (n >>> 18)),
                                  (e[s++] = 128 | ((n >>> 12) & 63)),
                                  (e[s++] = 128 | ((n >>> 6) & 63)),
                                  (e[s++] = 128 | (63 & n))));
                      return e;
                    },
                    f = function (t, e) {
                      var n;
                      for (
                        (e = e || t.length) > t.length && (e = t.length),
                          n = e - 1;
                        n >= 0 && 128 == (192 & t[n]);
                      )
                        n--;
                      return n < 0 || 0 === n ? e : n + a[t[n]] > e ? n : e;
                    },
                    l = function (t) {
                      var e,
                        n,
                        r,
                        o,
                        s,
                        u = t.length,
                        c = new Array(2 * u);
                      for (r = 0, n = 0; n < u; )
                        if ((o = t[n++]) < 128) c[r++] = o;
                        else if ((s = a[o]) > 4)
                          ((c[r++] = 65533), (n += s - 1));
                        else {
                          for (
                            o &= 2 === s ? 31 : 3 === s ? 15 : 7;
                            s > 1 && n < u;
                          )
                            ((o = (o << 6) | (63 & t[n++])), s--);
                          s > 1
                            ? (c[r++] = 65533)
                            : o < 65536
                              ? (c[r++] = o)
                              : ((o -= 65536),
                                (c[r++] = 55296 | ((o >> 10) & 1023)),
                                (c[r++] = 56320 | (1023 & o)));
                        }
                      return (
                        c.length !== r &&
                          (c.subarray
                            ? (c = c.subarray(0, r))
                            : (c.length = r)),
                        i.applyFromCharCode(c)
                      );
                    };
                  function d() {
                    (s.call(this, "utf-8 decode"), (this.leftOver = null));
                  }
                  function h() {
                    s.call(this, "utf-8 encode");
                  }
                  ((n.utf8encode = function t(e) {
                    return r.nodebuffer ? o.newBuffer(e, "utf-8") : c(e);
                  }),
                    (n.utf8decode = function t(e) {
                      return r.nodebuffer
                        ? i.transformTo("nodebuffer", e).toString("utf-8")
                        : ((e = i.transformTo(
                            r.uint8array ? "uint8array" : "array",
                            e,
                          )),
                          l(e));
                    }),
                    i.inherits(d, s),
                    (d.prototype.processChunk = function (t) {
                      var e = i.transformTo(
                        r.uint8array ? "uint8array" : "array",
                        t.data,
                      );
                      if (this.leftOver && this.leftOver.length) {
                        if (r.uint8array) {
                          var o = e;
                          ((e = new Uint8Array(
                            o.length + this.leftOver.length,
                          )).set(this.leftOver, 0),
                            e.set(o, this.leftOver.length));
                        } else e = this.leftOver.concat(e);
                        this.leftOver = null;
                      }
                      var s = f(e),
                        a = e;
                      (s !== e.length &&
                        (r.uint8array
                          ? ((a = e.subarray(0, s)),
                            (this.leftOver = e.subarray(s, e.length)))
                          : ((a = e.slice(0, s)),
                            (this.leftOver = e.slice(s, e.length)))),
                        this.push({ data: n.utf8decode(a), meta: t.meta }));
                    }),
                    (d.prototype.flush = function () {
                      this.leftOver &&
                        this.leftOver.length &&
                        (this.push({
                          data: n.utf8decode(this.leftOver),
                          meta: {},
                        }),
                        (this.leftOver = null));
                    }),
                    (n.Utf8DecodeWorker = d),
                    i.inherits(h, s),
                    (h.prototype.processChunk = function (t) {
                      this.push({ data: n.utf8encode(t.data), meta: t.meta });
                    }),
                    (n.Utf8EncodeWorker = h));
                },
                {
                  "./nodejsUtils": 14,
                  "./stream/GenericWorker": 28,
                  "./support": 30,
                  "./utils": 32,
                },
              ],
              32: [
                function (t, e, n) {
                  var i = t("./support"),
                    r = t("./base64"),
                    o = t("./nodejsUtils"),
                    s = t("core-js/library/fn/set-immediate"),
                    a = t("./external");
                  function u(t) {
                    var e = null;
                    return f(
                      t,
                      (e = i.uint8array
                        ? new Uint8Array(t.length)
                        : new Array(t.length)),
                    );
                  }
                  function c(t) {
                    return t;
                  }
                  function f(t, e) {
                    for (var n = 0; n < t.length; ++n)
                      e[n] = 255 & t.charCodeAt(n);
                    return e;
                  }
                  n.newBlob = function (t, e) {
                    n.checkSupport("blob");
                    try {
                      return new Blob([t], { type: e });
                    } catch (n) {
                      try {
                        var i,
                          r = new (
                            window.BlobBuilder ||
                            window.WebKitBlobBuilder ||
                            window.MozBlobBuilder ||
                            window.MSBlobBuilder
                          )();
                        return (r.append(t), r.getBlob(e));
                      } catch (t) {
                        throw new Error("Bug : can't construct the Blob.");
                      }
                    }
                  };
                  var l = {
                    stringifyByChunk: function (t, e, n) {
                      var i = [],
                        r = 0,
                        o = t.length;
                      if (o <= n) return String.fromCharCode.apply(null, t);
                      for (; r < o; )
                        ("array" === e || "nodebuffer" === e
                          ? i.push(
                              String.fromCharCode.apply(
                                null,
                                t.slice(r, Math.min(r + n, o)),
                              ),
                            )
                          : i.push(
                              String.fromCharCode.apply(
                                null,
                                t.subarray(r, Math.min(r + n, o)),
                              ),
                            ),
                          (r += n));
                      return i.join("");
                    },
                    stringifyByChar: function (t) {
                      for (var e = "", n = 0; n < t.length; n++)
                        e += String.fromCharCode(t[n]);
                      return e;
                    },
                    applyCanBeUsed: {
                      uint8array: (function () {
                        try {
                          return (
                            i.uint8array &&
                            1 ===
                              String.fromCharCode.apply(null, new Uint8Array(1))
                                .length
                          );
                        } catch (t) {
                          return !1;
                        }
                      })(),
                      nodebuffer: (function () {
                        try {
                          return (
                            i.nodebuffer &&
                            1 ===
                              String.fromCharCode.apply(null, o.newBuffer(1))
                                .length
                          );
                        } catch (t) {
                          return !1;
                        }
                      })(),
                    },
                  };
                  function d(t) {
                    var e = 65536,
                      i = n.getTypeOf(t),
                      r = !0;
                    if (
                      ("uint8array" === i
                        ? (r = l.applyCanBeUsed.uint8array)
                        : "nodebuffer" === i &&
                          (r = l.applyCanBeUsed.nodebuffer),
                      r)
                    )
                      for (; e > 1; )
                        try {
                          return l.stringifyByChunk(t, i, e);
                        } catch (t) {
                          e = Math.floor(e / 2);
                        }
                    return l.stringifyByChar(t);
                  }
                  function h(t, e) {
                    for (var n = 0; n < t.length; n++) e[n] = t[n];
                    return e;
                  }
                  n.applyFromCharCode = d;
                  var _ = {};
                  ((_.string = {
                    string: c,
                    array: function (t) {
                      return f(t, new Array(t.length));
                    },
                    arraybuffer: function (t) {
                      return _.string.uint8array(t).buffer;
                    },
                    uint8array: function (t) {
                      return f(t, new Uint8Array(t.length));
                    },
                    nodebuffer: function (t) {
                      return f(t, o.newBuffer(t.length));
                    },
                  }),
                    (_.array = {
                      string: d,
                      array: c,
                      arraybuffer: function (t) {
                        return new Uint8Array(t).buffer;
                      },
                      uint8array: function (t) {
                        return new Uint8Array(t);
                      },
                      nodebuffer: function (t) {
                        return o.newBuffer(t);
                      },
                    }),
                    (_.arraybuffer = {
                      string: function (t) {
                        return d(new Uint8Array(t));
                      },
                      array: function (t) {
                        return h(new Uint8Array(t), new Array(t.byteLength));
                      },
                      arraybuffer: c,
                      uint8array: function (t) {
                        return new Uint8Array(t);
                      },
                      nodebuffer: function (t) {
                        return o.newBuffer(new Uint8Array(t));
                      },
                    }),
                    (_.uint8array = {
                      string: d,
                      array: function (t) {
                        return h(t, new Array(t.length));
                      },
                      arraybuffer: function (t) {
                        return t.buffer;
                      },
                      uint8array: c,
                      nodebuffer: function (t) {
                        return o.newBuffer(t);
                      },
                    }),
                    (_.nodebuffer = {
                      string: d,
                      array: function (t) {
                        return h(t, new Array(t.length));
                      },
                      arraybuffer: function (t) {
                        return _.nodebuffer.uint8array(t).buffer;
                      },
                      uint8array: function (t) {
                        return h(t, new Uint8Array(t.length));
                      },
                      nodebuffer: c,
                    }),
                    (n.transformTo = function (t, e) {
                      if ((e || (e = ""), !t)) return e;
                      n.checkSupport(t);
                      var i = n.getTypeOf(e),
                        r;
                      return _[i][t](e);
                    }),
                    (n.getTypeOf = function (t) {
                      return "string" == typeof t
                        ? "string"
                        : "[object Array]" === Object.prototype.toString.call(t)
                          ? "array"
                          : i.nodebuffer && o.isBuffer(t)
                            ? "nodebuffer"
                            : i.uint8array && t instanceof Uint8Array
                              ? "uint8array"
                              : i.arraybuffer && t instanceof ArrayBuffer
                                ? "arraybuffer"
                                : void 0;
                    }),
                    (n.checkSupport = function (t) {
                      var e;
                      if (!i[t.toLowerCase()])
                        throw new Error(
                          t + " is not supported by this platform",
                        );
                    }),
                    (n.MAX_VALUE_16BITS = 65535),
                    (n.MAX_VALUE_32BITS = -1),
                    (n.pretty = function (t) {
                      var e = "",
                        n,
                        i;
                      for (i = 0; i < (t || "").length; i++)
                        e +=
                          "\\x" +
                          ((n = t.charCodeAt(i)) < 16 ? "0" : "") +
                          n.toString(16).toUpperCase();
                      return e;
                    }),
                    (n.delay = function (t, e, n) {
                      s(function () {
                        t.apply(n || null, e || []);
                      });
                    }),
                    (n.inherits = function (t, e) {
                      var n = function () {};
                      ((n.prototype = e.prototype), (t.prototype = new n()));
                    }),
                    (n.extend = function () {
                      var t = {},
                        e,
                        n;
                      for (e = 0; e < arguments.length; e++)
                        for (n in arguments[e])
                          arguments[e].hasOwnProperty(n) &&
                            void 0 === t[n] &&
                            (t[n] = arguments[e][n]);
                      return t;
                    }),
                    (n.prepareContent = function (t, e, o, s, c) {
                      var f;
                      return a.Promise.resolve(e)
                        .then(function (t) {
                          return i.blob &&
                            t instanceof Blob &&
                            "undefined" != typeof FileReader
                            ? new a.Promise(function (e, n) {
                                var i = new FileReader();
                                ((i.onload = function (t) {
                                  e(t.target.result);
                                }),
                                  (i.onerror = function (t) {
                                    n(t.target.error);
                                  }),
                                  i.readAsArrayBuffer(t));
                              })
                            : t;
                        })
                        .then(function (e) {
                          var i = n.getTypeOf(e);
                          return i
                            ? ("arraybuffer" === i
                                ? (e = n.transformTo("uint8array", e))
                                : "string" === i &&
                                  (c
                                    ? (e = r.decode(e))
                                    : o && !0 !== s && (e = u(e))),
                              e)
                            : a.Promise.reject(
                                new Error(
                                  "The data of '" +
                                    t +
                                    "' is in an unsupported format !",
                                ),
                              );
                        });
                    }));
                },
                {
                  "./base64": 1,
                  "./external": 6,
                  "./nodejsUtils": 14,
                  "./support": 30,
                  "core-js/library/fn/set-immediate": 36,
                },
              ],
              33: [
                function (t, e, n) {
                  var i = t("./reader/readerFor"),
                    r = t("./utils"),
                    o = t("./signature"),
                    s = t("./zipEntry"),
                    a = t("./utf8"),
                    u = t("./support");
                  function c(t) {
                    ((this.files = []), (this.loadOptions = t));
                  }
                  ((c.prototype = {
                    checkSignature: function (t) {
                      if (!this.reader.readAndCheckSignature(t)) {
                        this.reader.index -= 4;
                        var e = this.reader.readString(4);
                        throw new Error(
                          "Corrupted zip or bug : unexpected signature (" +
                            r.pretty(e) +
                            ", expected " +
                            r.pretty(t) +
                            ")",
                        );
                      }
                    },
                    isSignature: function (t, e) {
                      var n = this.reader.index;
                      this.reader.setIndex(t);
                      var i,
                        r = this.reader.readString(4) === e;
                      return (this.reader.setIndex(n), r);
                    },
                    readBlockEndOfCentral: function () {
                      ((this.diskNumber = this.reader.readInt(2)),
                        (this.diskWithCentralDirStart = this.reader.readInt(2)),
                        (this.centralDirRecordsOnThisDisk =
                          this.reader.readInt(2)),
                        (this.centralDirRecords = this.reader.readInt(2)),
                        (this.centralDirSize = this.reader.readInt(4)),
                        (this.centralDirOffset = this.reader.readInt(4)),
                        (this.zipCommentLength = this.reader.readInt(2)));
                      var t = this.reader.readData(this.zipCommentLength),
                        e = u.uint8array ? "uint8array" : "array",
                        n = r.transformTo(e, t);
                      this.zipComment = this.loadOptions.decodeFileName(n);
                    },
                    readBlockZip64EndOfCentral: function () {
                      ((this.zip64EndOfCentralSize = this.reader.readInt(8)),
                        this.reader.skip(4),
                        (this.diskNumber = this.reader.readInt(4)),
                        (this.diskWithCentralDirStart = this.reader.readInt(4)),
                        (this.centralDirRecordsOnThisDisk =
                          this.reader.readInt(8)),
                        (this.centralDirRecords = this.reader.readInt(8)),
                        (this.centralDirSize = this.reader.readInt(8)),
                        (this.centralDirOffset = this.reader.readInt(8)),
                        (this.zip64ExtensibleData = {}));
                      for (
                        var t = this.zip64EndOfCentralSize - 44, e = 0, n, i, r;
                        0 < t;
                      )
                        ((n = this.reader.readInt(2)),
                          (i = this.reader.readInt(4)),
                          (r = this.reader.readData(i)),
                          (this.zip64ExtensibleData[n] = {
                            id: n,
                            length: i,
                            value: r,
                          }));
                    },
                    readBlockZip64EndOfCentralLocator: function () {
                      if (
                        ((this.diskWithZip64CentralDirStart =
                          this.reader.readInt(4)),
                        (this.relativeOffsetEndOfZip64CentralDir =
                          this.reader.readInt(8)),
                        (this.disksCount = this.reader.readInt(4)),
                        this.disksCount > 1)
                      )
                        throw new Error("Multi-volumes zip are not supported");
                    },
                    readLocalFiles: function () {
                      var t, e;
                      for (t = 0; t < this.files.length; t++)
                        ((e = this.files[t]),
                          this.reader.setIndex(e.localHeaderOffset),
                          this.checkSignature(o.LOCAL_FILE_HEADER),
                          e.readLocalPart(this.reader),
                          e.handleUTF8(),
                          e.processAttributes());
                    },
                    readCentralDir: function () {
                      var t;
                      for (
                        this.reader.setIndex(this.centralDirOffset);
                        this.reader.readAndCheckSignature(
                          o.CENTRAL_FILE_HEADER,
                        );
                      )
                        ((t = new s(
                          { zip64: this.zip64 },
                          this.loadOptions,
                        )).readCentralPart(this.reader),
                          this.files.push(t));
                      if (
                        this.centralDirRecords !== this.files.length &&
                        0 !== this.centralDirRecords &&
                        0 === this.files.length
                      )
                        throw new Error(
                          "Corrupted zip or bug: expected " +
                            this.centralDirRecords +
                            " records in central dir, got " +
                            this.files.length,
                        );
                    },
                    readEndOfCentral: function () {
                      var t = this.reader.lastIndexOfSignature(
                          o.CENTRAL_DIRECTORY_END,
                        ),
                        e;
                      if (t < 0)
                        throw this.isSignature(0, o.LOCAL_FILE_HEADER)
                          ? new Error(
                              "Corrupted zip : can't find end of central directory",
                            )
                          : new Error(
                              "Can't find end of central directory : is this a zip file ? If it is, see http://stuk.github.io/jszip/documentation/howto/read_zip.html",
                            );
                      this.reader.setIndex(t);
                      var n = t;
                      if (
                        (this.checkSignature(o.CENTRAL_DIRECTORY_END),
                        this.readBlockEndOfCentral(),
                        this.diskNumber === r.MAX_VALUE_16BITS ||
                          this.diskWithCentralDirStart === r.MAX_VALUE_16BITS ||
                          this.centralDirRecordsOnThisDisk ===
                            r.MAX_VALUE_16BITS ||
                          this.centralDirRecords === r.MAX_VALUE_16BITS ||
                          this.centralDirSize === r.MAX_VALUE_32BITS ||
                          this.centralDirOffset === r.MAX_VALUE_32BITS)
                      ) {
                        if (
                          ((this.zip64 = !0),
                          (t = this.reader.lastIndexOfSignature(
                            o.ZIP64_CENTRAL_DIRECTORY_LOCATOR,
                          )) < 0)
                        )
                          throw new Error(
                            "Corrupted zip : can't find the ZIP64 end of central directory locator",
                          );
                        if (
                          (this.reader.setIndex(t),
                          this.checkSignature(
                            o.ZIP64_CENTRAL_DIRECTORY_LOCATOR,
                          ),
                          this.readBlockZip64EndOfCentralLocator(),
                          !this.isSignature(
                            this.relativeOffsetEndOfZip64CentralDir,
                            o.ZIP64_CENTRAL_DIRECTORY_END,
                          ) &&
                            ((this.relativeOffsetEndOfZip64CentralDir =
                              this.reader.lastIndexOfSignature(
                                o.ZIP64_CENTRAL_DIRECTORY_END,
                              )),
                            this.relativeOffsetEndOfZip64CentralDir < 0))
                        )
                          throw new Error(
                            "Corrupted zip : can't find the ZIP64 end of central directory",
                          );
                        (this.reader.setIndex(
                          this.relativeOffsetEndOfZip64CentralDir,
                        ),
                          this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_END),
                          this.readBlockZip64EndOfCentral());
                      }
                      var i = this.centralDirOffset + this.centralDirSize;
                      this.zip64 &&
                        ((i += 20), (i += 12 + this.zip64EndOfCentralSize));
                      var s = n - i;
                      if (s > 0)
                        this.isSignature(n, o.CENTRAL_FILE_HEADER) ||
                          (this.reader.zero = s);
                      else if (s < 0)
                        throw new Error(
                          "Corrupted zip: missing " + Math.abs(s) + " bytes.",
                        );
                    },
                    prepareReader: function (t) {
                      this.reader = i(t);
                    },
                    load: function (t) {
                      (this.prepareReader(t),
                        this.readEndOfCentral(),
                        this.readCentralDir(),
                        this.readLocalFiles());
                    },
                  }),
                    (e.exports = c));
                },
                {
                  "./reader/readerFor": 22,
                  "./signature": 23,
                  "./support": 30,
                  "./utf8": 31,
                  "./utils": 32,
                  "./zipEntry": 34,
                },
              ],
              34: [
                function (t, e, n) {
                  var i = t("./reader/readerFor"),
                    r = t("./utils"),
                    o = t("./compressedObject"),
                    s = t("./crc32"),
                    a = t("./utf8"),
                    u = t("./compressions"),
                    c = t("./support"),
                    f = 0,
                    l = 3,
                    d = function (t) {
                      for (var e in u)
                        if (u.hasOwnProperty(e) && u[e].magic === t)
                          return u[e];
                      return null;
                    };
                  function h(t, e) {
                    ((this.options = t), (this.loadOptions = e));
                  }
                  ((h.prototype = {
                    isEncrypted: function () {
                      return !(1 & ~this.bitFlag);
                    },
                    useUTF8: function () {
                      return !(2048 & ~this.bitFlag);
                    },
                    readLocalPart: function (t) {
                      var e, n;
                      if (
                        (t.skip(22),
                        (this.fileNameLength = t.readInt(2)),
                        (n = t.readInt(2)),
                        (this.fileName = t.readData(this.fileNameLength)),
                        t.skip(n),
                        -1 === this.compressedSize ||
                          -1 === this.uncompressedSize)
                      )
                        throw new Error(
                          "Bug or corrupted zip : didn't get enough informations from the central directory (compressedSize === -1 || uncompressedSize === -1)",
                        );
                      if (null === (e = d(this.compressionMethod)))
                        throw new Error(
                          "Corrupted zip : compression " +
                            r.pretty(this.compressionMethod) +
                            " unknown (inner file : " +
                            r.transformTo("string", this.fileName) +
                            ")",
                        );
                      this.decompressed = new o(
                        this.compressedSize,
                        this.uncompressedSize,
                        this.crc32,
                        e,
                        t.readData(this.compressedSize),
                      );
                    },
                    readCentralPart: function (t) {
                      ((this.versionMadeBy = t.readInt(2)),
                        t.skip(2),
                        (this.bitFlag = t.readInt(2)),
                        (this.compressionMethod = t.readString(2)),
                        (this.date = t.readDate()),
                        (this.crc32 = t.readInt(4)),
                        (this.compressedSize = t.readInt(4)),
                        (this.uncompressedSize = t.readInt(4)));
                      var e = t.readInt(2);
                      if (
                        ((this.extraFieldsLength = t.readInt(2)),
                        (this.fileCommentLength = t.readInt(2)),
                        (this.diskNumberStart = t.readInt(2)),
                        (this.internalFileAttributes = t.readInt(2)),
                        (this.externalFileAttributes = t.readInt(4)),
                        (this.localHeaderOffset = t.readInt(4)),
                        this.isEncrypted())
                      )
                        throw new Error("Encrypted zip are not supported");
                      (t.skip(e),
                        this.readExtraFields(t),
                        this.parseZIP64ExtraField(t),
                        (this.fileComment = t.readData(
                          this.fileCommentLength,
                        )));
                    },
                    processAttributes: function () {
                      ((this.unixPermissions = null),
                        (this.dosPermissions = null));
                      var t = this.versionMadeBy >> 8;
                      ((this.dir = !!(16 & this.externalFileAttributes)),
                        0 === t &&
                          (this.dosPermissions =
                            63 & this.externalFileAttributes),
                        3 === t &&
                          (this.unixPermissions =
                            (this.externalFileAttributes >> 16) & 65535),
                        this.dir ||
                          "/" !== this.fileNameStr.slice(-1) ||
                          (this.dir = !0));
                    },
                    parseZIP64ExtraField: function (t) {
                      if (this.extraFields[1]) {
                        var e = i(this.extraFields[1].value);
                        (this.uncompressedSize === r.MAX_VALUE_32BITS &&
                          (this.uncompressedSize = e.readInt(8)),
                          this.compressedSize === r.MAX_VALUE_32BITS &&
                            (this.compressedSize = e.readInt(8)),
                          this.localHeaderOffset === r.MAX_VALUE_32BITS &&
                            (this.localHeaderOffset = e.readInt(8)),
                          this.diskNumberStart === r.MAX_VALUE_32BITS &&
                            (this.diskNumberStart = e.readInt(4)));
                      }
                    },
                    readExtraFields: function (t) {
                      var e = t.index + this.extraFieldsLength,
                        n,
                        i,
                        r;
                      for (
                        this.extraFields || (this.extraFields = {});
                        t.index < e;
                      )
                        ((n = t.readInt(2)),
                          (i = t.readInt(2)),
                          (r = t.readData(i)),
                          (this.extraFields[n] = {
                            id: n,
                            length: i,
                            value: r,
                          }));
                    },
                    handleUTF8: function () {
                      var t = c.uint8array ? "uint8array" : "array";
                      if (this.useUTF8())
                        ((this.fileNameStr = a.utf8decode(this.fileName)),
                          (this.fileCommentStr = a.utf8decode(
                            this.fileComment,
                          )));
                      else {
                        var e = this.findExtraFieldUnicodePath();
                        if (null !== e) this.fileNameStr = e;
                        else {
                          var n = r.transformTo(t, this.fileName);
                          this.fileNameStr = this.loadOptions.decodeFileName(n);
                        }
                        var i = this.findExtraFieldUnicodeComment();
                        if (null !== i) this.fileCommentStr = i;
                        else {
                          var o = r.transformTo(t, this.fileComment);
                          this.fileCommentStr =
                            this.loadOptions.decodeFileName(o);
                        }
                      }
                    },
                    findExtraFieldUnicodePath: function () {
                      var t = this.extraFields[28789];
                      if (t) {
                        var e = i(t.value);
                        return 1 !== e.readInt(1) ||
                          s(this.fileName) !== e.readInt(4)
                          ? null
                          : a.utf8decode(e.readData(t.length - 5));
                      }
                      return null;
                    },
                    findExtraFieldUnicodeComment: function () {
                      var t = this.extraFields[25461];
                      if (t) {
                        var e = i(t.value);
                        return 1 !== e.readInt(1) ||
                          s(this.fileComment) !== e.readInt(4)
                          ? null
                          : a.utf8decode(e.readData(t.length - 5));
                      }
                      return null;
                    },
                  }),
                    (e.exports = h));
                },
                {
                  "./compressedObject": 2,
                  "./compressions": 3,
                  "./crc32": 4,
                  "./reader/readerFor": 22,
                  "./support": 30,
                  "./utf8": 31,
                  "./utils": 32,
                },
              ],
              35: [
                function (t, e, n) {
                  var i = t("./stream/StreamHelper"),
                    r = t("./stream/DataWorker"),
                    o = t("./utf8"),
                    s = t("./compressedObject"),
                    a = t("./stream/GenericWorker"),
                    u = function (t, e, n) {
                      ((this.name = t),
                        (this.dir = n.dir),
                        (this.date = n.date),
                        (this.comment = n.comment),
                        (this.unixPermissions = n.unixPermissions),
                        (this.dosPermissions = n.dosPermissions),
                        (this._data = e),
                        (this._dataBinary = n.binary),
                        (this.options = {
                          compression: n.compression,
                          compressionOptions: n.compressionOptions,
                        }));
                    };
                  u.prototype = {
                    internalStream: function (t) {
                      var e = t.toLowerCase(),
                        n = "string" === e || "text" === e;
                      ("binarystring" !== e && "text" !== e) || (e = "string");
                      var r = this._decompressWorker(),
                        s = !this._dataBinary;
                      return (
                        s && !n && (r = r.pipe(new o.Utf8EncodeWorker())),
                        !s && n && (r = r.pipe(new o.Utf8DecodeWorker())),
                        new i(r, e, "")
                      );
                    },
                    async: function (t, e) {
                      return this.internalStream(t).accumulate(e);
                    },
                    nodeStream: function (t, e) {
                      return this.internalStream(
                        t || "nodebuffer",
                      ).toNodejsStream(e);
                    },
                    _compressWorker: function (t, e) {
                      if (
                        this._data instanceof s &&
                        this._data.compression.magic === t.magic
                      )
                        return this._data.getCompressedWorker();
                      var n = this._decompressWorker();
                      return (
                        this._dataBinary ||
                          (n = n.pipe(new o.Utf8EncodeWorker())),
                        s.createWorkerFrom(n, t, e)
                      );
                    },
                    _decompressWorker: function () {
                      return this._data instanceof s
                        ? this._data.getContentWorker()
                        : this._data instanceof a
                          ? this._data
                          : new r(this._data);
                    },
                  };
                  for (
                    var c = [
                        "asText",
                        "asBinary",
                        "asNodeBuffer",
                        "asUint8Array",
                        "asArrayBuffer",
                      ],
                      f = function () {
                        throw new Error(
                          "This method has been removed in JSZip 3.0, please check the upgrade guide.",
                        );
                      },
                      l = 0;
                    l < c.length;
                    l++
                  )
                    u.prototype[c[l]] = f;
                  e.exports = u;
                },
                {
                  "./compressedObject": 2,
                  "./stream/DataWorker": 27,
                  "./stream/GenericWorker": 28,
                  "./stream/StreamHelper": 29,
                  "./utf8": 31,
                },
              ],
              36: [
                function (t, e, n) {
                  (t("../modules/web.immediate"),
                    (e.exports = t("../modules/_core").setImmediate));
                },
                { "../modules/_core": 40, "../modules/web.immediate": 56 },
              ],
              37: [
                function (t, e, n) {
                  e.exports = function (t) {
                    if ("function" != typeof t)
                      throw TypeError(t + " is not a function!");
                    return t;
                  };
                },
                {},
              ],
              38: [
                function (t, e, n) {
                  var i = t("./_is-object");
                  e.exports = function (t) {
                    if (!i(t)) throw TypeError(t + " is not an object!");
                    return t;
                  };
                },
                { "./_is-object": 51 },
              ],
              39: [
                function (t, e, n) {
                  var i = {}.toString;
                  e.exports = function (t) {
                    return i.call(t).slice(8, -1);
                  };
                },
                {},
              ],
              40: [
                function (t, e, n) {
                  var i = (e.exports = { version: "2.3.0" });
                  "number" == typeof __e && (__e = i);
                },
                {},
              ],
              41: [
                function (t, e, n) {
                  var i = t("./_a-function");
                  e.exports = function (t, e, n) {
                    if ((i(t), void 0 === e)) return t;
                    switch (n) {
                      case 1:
                        return function (n) {
                          return t.call(e, n);
                        };
                      case 2:
                        return function (n, i) {
                          return t.call(e, n, i);
                        };
                      case 3:
                        return function (n, i, r) {
                          return t.call(e, n, i, r);
                        };
                    }
                    return function () {
                      return t.apply(e, arguments);
                    };
                  };
                },
                { "./_a-function": 37 },
              ],
              42: [
                function (t, e, n) {
                  e.exports = !t("./_fails")(function () {
                    return (
                      7 !=
                      Object.defineProperty({}, "a", {
                        get: function () {
                          return 7;
                        },
                      }).a
                    );
                  });
                },
                { "./_fails": 45 },
              ],
              43: [
                function (t, e, n) {
                  var i = t("./_is-object"),
                    r = t("./_global").document,
                    o = i(r) && i(r.createElement);
                  e.exports = function (t) {
                    return o ? r.createElement(t) : {};
                  };
                },
                { "./_global": 46, "./_is-object": 51 },
              ],
              44: [
                function (t, e, n) {
                  var i = t("./_global"),
                    r = t("./_core"),
                    o = t("./_ctx"),
                    s = t("./_hide"),
                    a = "prototype",
                    u = function (t, e, n) {
                      var c = t & u.F,
                        f = t & u.G,
                        l = t & u.S,
                        d = t & u.P,
                        h = t & u.B,
                        _ = t & u.W,
                        p = f ? r : r[e] || (r[e] = {}),
                        v = p[a],
                        b = f ? i : l ? i[e] : (i[e] || {})[a],
                        m,
                        w,
                        g;
                      for (m in (f && (n = e), n))
                        ((w = !c && b && void 0 !== b[m]) && m in p) ||
                          ((g = w ? b[m] : n[m]),
                          (p[m] =
                            f && "function" != typeof b[m]
                              ? n[m]
                              : h && w
                                ? o(g, i)
                                : _ && b[m] == g
                                  ? (function (t) {
                                      var e = function (e, n, i) {
                                        if (this instanceof t) {
                                          switch (arguments.length) {
                                            case 0:
                                              return new t();
                                            case 1:
                                              return new t(e);
                                            case 2:
                                              return new t(e, n);
                                          }
                                          return new t(e, n, i);
                                        }
                                        return t.apply(this, arguments);
                                      };
                                      return ((e[a] = t[a]), e);
                                    })(g)
                                  : d && "function" == typeof g
                                    ? o(Function.call, g)
                                    : g),
                          d &&
                            (((p.virtual || (p.virtual = {}))[m] = g),
                            t & u.R && v && !v[m] && s(v, m, g)));
                    };
                  ((u.F = 1),
                    (u.G = 2),
                    (u.S = 4),
                    (u.P = 8),
                    (u.B = 16),
                    (u.W = 32),
                    (u.U = 64),
                    (u.R = 128),
                    (e.exports = u));
                },
                { "./_core": 40, "./_ctx": 41, "./_global": 46, "./_hide": 47 },
              ],
              45: [
                function (t, e, n) {
                  e.exports = function (t) {
                    try {
                      return !!t();
                    } catch (t) {
                      return !0;
                    }
                  };
                },
                {},
              ],
              46: [
                function (t, e, n) {
                  var i = (e.exports =
                    "undefined" != typeof window && window.Math == Math
                      ? window
                      : "undefined" != typeof self && self.Math == Math
                        ? self
                        : Function("return this")());
                  "number" == typeof __g && (__g = i);
                },
                {},
              ],
              47: [
                function (t, e, n) {
                  var i = t("./_object-dp"),
                    r = t("./_property-desc");
                  e.exports = t("./_descriptors")
                    ? function (t, e, n) {
                        return i.f(t, e, r(1, n));
                      }
                    : function (t, e, n) {
                        return ((t[e] = n), t);
                      };
                },
                {
                  "./_descriptors": 42,
                  "./_object-dp": 52,
                  "./_property-desc": 53,
                },
              ],
              48: [
                function (t, e, n) {
                  e.exports =
                    t("./_global").document && document.documentElement;
                },
                { "./_global": 46 },
              ],
              49: [
                function (t, e, n) {
                  e.exports =
                    !t("./_descriptors") &&
                    !t("./_fails")(function () {
                      return (
                        7 !=
                        Object.defineProperty(t("./_dom-create")("div"), "a", {
                          get: function () {
                            return 7;
                          },
                        }).a
                      );
                    });
                },
                { "./_descriptors": 42, "./_dom-create": 43, "./_fails": 45 },
              ],
              50: [
                function (t, e, n) {
                  e.exports = function (t, e, n) {
                    var i = void 0 === n;
                    switch (e.length) {
                      case 0:
                        return i ? t() : t.call(n);
                      case 1:
                        return i ? t(e[0]) : t.call(n, e[0]);
                      case 2:
                        return i ? t(e[0], e[1]) : t.call(n, e[0], e[1]);
                      case 3:
                        return i
                          ? t(e[0], e[1], e[2])
                          : t.call(n, e[0], e[1], e[2]);
                      case 4:
                        return i
                          ? t(e[0], e[1], e[2], e[3])
                          : t.call(n, e[0], e[1], e[2], e[3]);
                    }
                    return t.apply(n, e);
                  };
                },
                {},
              ],
              51: [
                function (t, e, n) {
                  e.exports = function (t) {
                    return "object" == typeof t
                      ? null !== t
                      : "function" == typeof t;
                  };
                },
                {},
              ],
              52: [
                function (t, e, n) {
                  var i = t("./_an-object"),
                    r = t("./_ie8-dom-define"),
                    o = t("./_to-primitive"),
                    s = Object.defineProperty;
                  n.f = t("./_descriptors")
                    ? Object.defineProperty
                    : function t(e, n, a) {
                        if ((i(e), (n = o(n, !0)), i(a), r))
                          try {
                            return s(e, n, a);
                          } catch (t) {}
                        if ("get" in a || "set" in a)
                          throw TypeError("Accessors not supported!");
                        return ("value" in a && (e[n] = a.value), e);
                      };
                },
                {
                  "./_an-object": 38,
                  "./_descriptors": 42,
                  "./_ie8-dom-define": 49,
                  "./_to-primitive": 55,
                },
              ],
              53: [
                function (t, e, n) {
                  e.exports = function (t, e) {
                    return {
                      enumerable: !(1 & t),
                      configurable: !(2 & t),
                      writable: !(4 & t),
                      value: e,
                    };
                  };
                },
                {},
              ],
              54: [
                function (t, e, n) {
                  var i = t("./_ctx"),
                    r = t("./_invoke"),
                    o = t("./_html"),
                    s = t("./_dom-create"),
                    a = t("./_global"),
                    u = a.process,
                    c = a.setImmediate,
                    f = a.clearImmediate,
                    l = a.MessageChannel,
                    d = 0,
                    h = {},
                    _ = "onreadystatechange",
                    p,
                    v,
                    b,
                    m = function () {
                      var t = +this;
                      if (h.hasOwnProperty(t)) {
                        var e = h[t];
                        (delete h[t], e());
                      }
                    },
                    w = function (t) {
                      m.call(t.data);
                    };
                  ((c && f) ||
                    ((c = function t(e) {
                      for (var n = [], i = 1; arguments.length > i; )
                        n.push(arguments[i++]);
                      return (
                        (h[++d] = function () {
                          r("function" == typeof e ? e : Function(e), n);
                        }),
                        p(d),
                        d
                      );
                    }),
                    (f = function t(e) {
                      delete h[e];
                    }),
                    "process" == t("./_cof")(u)
                      ? (p = function (t) {
                          u.nextTick(i(m, t, 1));
                        })
                      : l
                        ? ((b = (v = new l()).port2),
                          (v.port1.onmessage = w),
                          (p = i(b.postMessage, b, 1)))
                        : a.addEventListener &&
                            "function" == typeof postMessage &&
                            !a.importScripts
                          ? ((p = function (t) {
                              a.postMessage(t + "", "*");
                            }),
                            a.addEventListener("message", w, !1))
                          : (p =
                              _ in s("script")
                                ? function (t) {
                                    o.appendChild(s("script"))[_] =
                                      function () {
                                        (o.removeChild(this), m.call(t));
                                      };
                                  }
                                : function (t) {
                                    setTimeout(i(m, t, 1), 0);
                                  })),
                    (e.exports = { set: c, clear: f }));
                },
                {
                  "./_cof": 39,
                  "./_ctx": 41,
                  "./_dom-create": 43,
                  "./_global": 46,
                  "./_html": 48,
                  "./_invoke": 50,
                },
              ],
              55: [
                function (t, e, n) {
                  var i = t("./_is-object");
                  e.exports = function (t, e) {
                    if (!i(t)) return t;
                    var n, r;
                    if (
                      e &&
                      "function" == typeof (n = t.toString) &&
                      !i((r = n.call(t)))
                    )
                      return r;
                    if (
                      "function" == typeof (n = t.valueOf) &&
                      !i((r = n.call(t)))
                    )
                      return r;
                    if (
                      !e &&
                      "function" == typeof (n = t.toString) &&
                      !i((r = n.call(t)))
                    )
                      return r;
                    throw TypeError("Can't convert object to primitive value");
                  };
                },
                { "./_is-object": 51 },
              ],
              56: [
                function (t, e, n) {
                  var i = t("./_export"),
                    r = t("./_task");
                  i(i.G + i.B, {
                    setImmediate: r.set,
                    clearImmediate: r.clear,
                  });
                },
                { "./_export": 44, "./_task": 54 },
              ],
              57: [
                function (t, e, i) {
                  (function (t) {
                    var n = t.MutationObserver || t.WebKitMutationObserver,
                      i,
                      r;
                    if (n) {
                      var o = 0,
                        s = new n(f),
                        a = t.document.createTextNode("");
                      (s.observe(a, { characterData: !0 }),
                        (i = function () {
                          a.data = o = ++o % 2;
                        }));
                    } else if (t.setImmediate || void 0 === t.MessageChannel)
                      i =
                        "document" in t &&
                        "onreadystatechange" in
                          t.document.createElement("script")
                          ? function () {
                              var e = t.document.createElement("script");
                              ((e.onreadystatechange = function () {
                                (f(),
                                  (e.onreadystatechange = null),
                                  e.parentNode.removeChild(e),
                                  (e = null));
                              }),
                                t.document.documentElement.appendChild(e));
                            }
                          : function () {
                              setTimeout(f, 0);
                            };
                    else {
                      var u = new t.MessageChannel();
                      ((u.port1.onmessage = f),
                        (i = function () {
                          u.port2.postMessage(0);
                        }));
                    }
                    var c = [];
                    function f() {
                      var t, e;
                      r = !0;
                      for (var n = c.length; n; ) {
                        for (e = c, c = [], t = -1; ++t < n; ) e[t]();
                        n = c.length;
                      }
                      r = !1;
                    }
                    function l(t) {
                      1 !== c.push(t) || r || i();
                    }
                    e.exports = l;
                  }).call(
                    this,
                    void 0 !== n.g
                      ? n.g
                      : "undefined" != typeof self
                        ? self
                        : "undefined" != typeof window
                          ? window
                          : {},
                  );
                },
                {},
              ],
              58: [
                function (t, e, n) {
                  var i = t("immediate");
                  function r() {}
                  var o = {},
                    s = ["REJECTED"],
                    a = ["FULFILLED"],
                    u = ["PENDING"];
                  function c(t) {
                    if ("function" != typeof t)
                      throw new TypeError("resolver must be a function");
                    ((this.state = u),
                      (this.queue = []),
                      (this.outcome = void 0),
                      t !== r && h(this, t));
                  }
                  function f(t, e, n) {
                    ((this.promise = t),
                      "function" == typeof e &&
                        ((this.onFulfilled = e),
                        (this.callFulfilled = this.otherCallFulfilled)),
                      "function" == typeof n &&
                        ((this.onRejected = n),
                        (this.callRejected = this.otherCallRejected)));
                  }
                  function l(t, e, n) {
                    i(function () {
                      var i;
                      try {
                        i = e(n);
                      } catch (e) {
                        return o.reject(t, e);
                      }
                      i === t
                        ? o.reject(
                            t,
                            new TypeError("Cannot resolve promise with itself"),
                          )
                        : o.resolve(t, i);
                    });
                  }
                  function d(t) {
                    var e = t && t.then;
                    if (t && "object" == typeof t && "function" == typeof e)
                      return function n() {
                        e.apply(t, arguments);
                      };
                  }
                  function h(t, e) {
                    var n = !1;
                    function i(e) {
                      n || ((n = !0), o.reject(t, e));
                    }
                    function r(e) {
                      n || ((n = !0), o.resolve(t, e));
                    }
                    function s() {
                      e(r, i);
                    }
                    var a = _(s);
                    "error" === a.status && i(a.value);
                  }
                  function _(t, e) {
                    var n = {};
                    try {
                      ((n.value = t(e)), (n.status = "success"));
                    } catch (t) {
                      ((n.status = "error"), (n.value = t));
                    }
                    return n;
                  }
                  function p(t) {
                    return t instanceof this ? t : o.resolve(new this(r), t);
                  }
                  function v(t) {
                    var e = new this(r);
                    return o.reject(e, t);
                  }
                  function b(t) {
                    var e = this;
                    if ("[object Array]" !== Object.prototype.toString.call(t))
                      return this.reject(new TypeError("must be an array"));
                    var n = t.length,
                      i = !1;
                    if (!n) return this.resolve([]);
                    for (
                      var s = new Array(n), a = 0, u = -1, c = new this(r);
                      ++u < n;
                    )
                      f(t[u], u);
                    return c;
                    function f(t, r) {
                      function u(t) {
                        ((s[r] = t),
                          ++a !== n || i || ((i = !0), o.resolve(c, s)));
                      }
                      e.resolve(t).then(u, function (t) {
                        i || ((i = !0), o.reject(c, t));
                      });
                    }
                  }
                  function m(t) {
                    var e = this;
                    if ("[object Array]" !== Object.prototype.toString.call(t))
                      return this.reject(new TypeError("must be an array"));
                    var n = t.length,
                      i = !1;
                    if (!n) return this.resolve([]);
                    for (var s = -1, a = new this(r); ++s < n; ) u(t[s]);
                    return a;
                    function u(t) {
                      e.resolve(t).then(
                        function (t) {
                          i || ((i = !0), o.resolve(a, t));
                        },
                        function (t) {
                          i || ((i = !0), o.reject(a, t));
                        },
                      );
                    }
                  }
                  ((e.exports = c),
                    (c.prototype.catch = function (t) {
                      return this.then(null, t);
                    }),
                    (c.prototype.then = function (t, e) {
                      if (
                        ("function" != typeof t && this.state === a) ||
                        ("function" != typeof e && this.state === s)
                      )
                        return this;
                      var n = new this.constructor(r),
                        i;
                      return (
                        this.state !== u
                          ? l(n, this.state === a ? t : e, this.outcome)
                          : this.queue.push(new f(n, t, e)),
                        n
                      );
                    }),
                    (f.prototype.callFulfilled = function (t) {
                      o.resolve(this.promise, t);
                    }),
                    (f.prototype.otherCallFulfilled = function (t) {
                      l(this.promise, this.onFulfilled, t);
                    }),
                    (f.prototype.callRejected = function (t) {
                      o.reject(this.promise, t);
                    }),
                    (f.prototype.otherCallRejected = function (t) {
                      l(this.promise, this.onRejected, t);
                    }),
                    (o.resolve = function (t, e) {
                      var n = _(d, e);
                      if ("error" === n.status) return o.reject(t, n.value);
                      var i = n.value;
                      if (i) h(t, i);
                      else {
                        ((t.state = a), (t.outcome = e));
                        for (var r = -1, s = t.queue.length; ++r < s; )
                          t.queue[r].callFulfilled(e);
                      }
                      return t;
                    }),
                    (o.reject = function (t, e) {
                      ((t.state = s), (t.outcome = e));
                      for (var n = -1, i = t.queue.length; ++n < i; )
                        t.queue[n].callRejected(e);
                      return t;
                    }),
                    (c.resolve = p),
                    (c.reject = v),
                    (c.all = b),
                    (c.race = m));
                },
                { immediate: 57 },
              ],
              59: [
                function (t, e, n) {
                  var i,
                    r,
                    o,
                    s,
                    a = {};
                  ((0, t("./lib/utils/common").assign)(
                    a,
                    t("./lib/deflate"),
                    t("./lib/inflate"),
                    t("./lib/zlib/constants"),
                  ),
                    (e.exports = a));
                },
                {
                  "./lib/deflate": 60,
                  "./lib/inflate": 61,
                  "./lib/utils/common": 62,
                  "./lib/zlib/constants": 65,
                },
              ],
              60: [
                function (t, e, n) {
                  var i = t("./zlib/deflate"),
                    r = t("./utils/common"),
                    o = t("./utils/strings"),
                    s = t("./zlib/messages"),
                    a = t("./zlib/zstream"),
                    u = Object.prototype.toString,
                    c = 0,
                    f = 4,
                    l = 0,
                    d = 1,
                    h = 2,
                    _ = -1,
                    p = 0,
                    v = 8;
                  function b(t) {
                    if (!(this instanceof b)) return new b(t);
                    this.options = r.assign(
                      {
                        level: _,
                        method: 8,
                        chunkSize: 16384,
                        windowBits: 15,
                        memLevel: 8,
                        strategy: 0,
                        to: "",
                      },
                      t || {},
                    );
                    var e = this.options;
                    (e.raw && e.windowBits > 0
                      ? (e.windowBits = -e.windowBits)
                      : e.gzip &&
                        e.windowBits > 0 &&
                        e.windowBits < 16 &&
                        (e.windowBits += 16),
                      (this.err = 0),
                      (this.msg = ""),
                      (this.ended = !1),
                      (this.chunks = []),
                      (this.strm = new a()),
                      (this.strm.avail_out = 0));
                    var n = i.deflateInit2(
                      this.strm,
                      e.level,
                      e.method,
                      e.windowBits,
                      e.memLevel,
                      e.strategy,
                    );
                    if (0 !== n) throw new Error(s[n]);
                    if (
                      (e.header && i.deflateSetHeader(this.strm, e.header),
                      e.dictionary)
                    ) {
                      var c;
                      if (
                        ((c =
                          "string" == typeof e.dictionary
                            ? o.string2buf(e.dictionary)
                            : "[object ArrayBuffer]" === u.call(e.dictionary)
                              ? new Uint8Array(e.dictionary)
                              : e.dictionary),
                        0 !== (n = i.deflateSetDictionary(this.strm, c)))
                      )
                        throw new Error(s[n]);
                      this._dict_set = !0;
                    }
                  }
                  function m(t, e) {
                    var n = new b(e);
                    if ((n.push(t, !0), n.err)) throw n.msg;
                    return n.result;
                  }
                  function w(t, e) {
                    return (((e = e || {}).raw = !0), m(t, e));
                  }
                  function g(t, e) {
                    return (((e = e || {}).gzip = !0), m(t, e));
                  }
                  ((b.prototype.push = function (t, e) {
                    var n = this.strm,
                      s = this.options.chunkSize,
                      a,
                      c;
                    if (this.ended) return !1;
                    ((c = e === ~~e ? e : !0 === e ? 4 : 0),
                      "string" == typeof t
                        ? (n.input = o.string2buf(t))
                        : "[object ArrayBuffer]" === u.call(t)
                          ? (n.input = new Uint8Array(t))
                          : (n.input = t),
                      (n.next_in = 0),
                      (n.avail_in = n.input.length));
                    do {
                      if (
                        (0 === n.avail_out &&
                          ((n.output = new r.Buf8(s)),
                          (n.next_out = 0),
                          (n.avail_out = s)),
                        1 !== (a = i.deflate(n, c)) && 0 !== a)
                      )
                        return (this.onEnd(a), (this.ended = !0), !1);
                      (0 !== n.avail_out &&
                        (0 !== n.avail_in || (4 !== c && 2 !== c))) ||
                        ("string" === this.options.to
                          ? this.onData(
                              o.buf2binstring(
                                r.shrinkBuf(n.output, n.next_out),
                              ),
                            )
                          : this.onData(r.shrinkBuf(n.output, n.next_out)));
                    } while ((n.avail_in > 0 || 0 === n.avail_out) && 1 !== a);
                    return 4 === c
                      ? ((a = i.deflateEnd(this.strm)),
                        this.onEnd(a),
                        (this.ended = !0),
                        0 === a)
                      : 2 !== c || (this.onEnd(0), (n.avail_out = 0), !0);
                  }),
                    (b.prototype.onData = function (t) {
                      this.chunks.push(t);
                    }),
                    (b.prototype.onEnd = function (t) {
                      (0 === t &&
                        ("string" === this.options.to
                          ? (this.result = this.chunks.join(""))
                          : (this.result = r.flattenChunks(this.chunks))),
                        (this.chunks = []),
                        (this.err = t),
                        (this.msg = this.strm.msg));
                    }),
                    (n.Deflate = b),
                    (n.deflate = m),
                    (n.deflateRaw = w),
                    (n.gzip = g));
                },
                {
                  "./utils/common": 62,
                  "./utils/strings": 63,
                  "./zlib/deflate": 67,
                  "./zlib/messages": 72,
                  "./zlib/zstream": 74,
                },
              ],
              61: [
                function (t, e, n) {
                  var i = t("./zlib/inflate"),
                    r = t("./utils/common"),
                    o = t("./utils/strings"),
                    s = t("./zlib/constants"),
                    a = t("./zlib/messages"),
                    u = t("./zlib/zstream"),
                    c = t("./zlib/gzheader"),
                    f = Object.prototype.toString;
                  function l(t) {
                    if (!(this instanceof l)) return new l(t);
                    this.options = r.assign(
                      { chunkSize: 16384, windowBits: 0, to: "" },
                      t || {},
                    );
                    var e = this.options;
                    (e.raw &&
                      e.windowBits >= 0 &&
                      e.windowBits < 16 &&
                      ((e.windowBits = -e.windowBits),
                      0 === e.windowBits && (e.windowBits = -15)),
                      !(e.windowBits >= 0 && e.windowBits < 16) ||
                        (t && t.windowBits) ||
                        (e.windowBits += 32),
                      e.windowBits > 15 &&
                        e.windowBits < 48 &&
                        (15 & e.windowBits || (e.windowBits |= 15)),
                      (this.err = 0),
                      (this.msg = ""),
                      (this.ended = !1),
                      (this.chunks = []),
                      (this.strm = new u()),
                      (this.strm.avail_out = 0));
                    var n = i.inflateInit2(this.strm, e.windowBits);
                    if (n !== s.Z_OK) throw new Error(a[n]);
                    ((this.header = new c()),
                      i.inflateGetHeader(this.strm, this.header));
                  }
                  function d(t, e) {
                    var n = new l(e);
                    if ((n.push(t, !0), n.err)) throw n.msg;
                    return n.result;
                  }
                  function h(t, e) {
                    return (((e = e || {}).raw = !0), d(t, e));
                  }
                  ((l.prototype.push = function (t, e) {
                    var n = this.strm,
                      a = this.options.chunkSize,
                      u = this.options.dictionary,
                      c,
                      l,
                      d,
                      h,
                      _,
                      p,
                      v = !1;
                    if (this.ended) return !1;
                    ((l = e === ~~e ? e : !0 === e ? s.Z_FINISH : s.Z_NO_FLUSH),
                      "string" == typeof t
                        ? (n.input = o.binstring2buf(t))
                        : "[object ArrayBuffer]" === f.call(t)
                          ? (n.input = new Uint8Array(t))
                          : (n.input = t),
                      (n.next_in = 0),
                      (n.avail_in = n.input.length));
                    do {
                      if (
                        (0 === n.avail_out &&
                          ((n.output = new r.Buf8(a)),
                          (n.next_out = 0),
                          (n.avail_out = a)),
                        (c = i.inflate(n, s.Z_NO_FLUSH)) === s.Z_NEED_DICT &&
                          u &&
                          ((p =
                            "string" == typeof u
                              ? o.string2buf(u)
                              : "[object ArrayBuffer]" === f.call(u)
                                ? new Uint8Array(u)
                                : u),
                          (c = i.inflateSetDictionary(this.strm, p))),
                        c === s.Z_BUF_ERROR &&
                          !0 === v &&
                          ((c = s.Z_OK), (v = !1)),
                        c !== s.Z_STREAM_END && c !== s.Z_OK)
                      )
                        return (this.onEnd(c), (this.ended = !0), !1);
                      (n.next_out &&
                        ((0 !== n.avail_out &&
                          c !== s.Z_STREAM_END &&
                          (0 !== n.avail_in ||
                            (l !== s.Z_FINISH && l !== s.Z_SYNC_FLUSH))) ||
                          ("string" === this.options.to
                            ? ((d = o.utf8border(n.output, n.next_out)),
                              (h = n.next_out - d),
                              (_ = o.buf2string(n.output, d)),
                              (n.next_out = h),
                              (n.avail_out = a - h),
                              h && r.arraySet(n.output, n.output, d, h, 0),
                              this.onData(_))
                            : this.onData(r.shrinkBuf(n.output, n.next_out)))),
                        0 === n.avail_in && 0 === n.avail_out && (v = !0));
                    } while (
                      (n.avail_in > 0 || 0 === n.avail_out) &&
                      c !== s.Z_STREAM_END
                    );
                    return (
                      c === s.Z_STREAM_END && (l = s.Z_FINISH),
                      l === s.Z_FINISH
                        ? ((c = i.inflateEnd(this.strm)),
                          this.onEnd(c),
                          (this.ended = !0),
                          c === s.Z_OK)
                        : l !== s.Z_SYNC_FLUSH ||
                          (this.onEnd(s.Z_OK), (n.avail_out = 0), !0)
                    );
                  }),
                    (l.prototype.onData = function (t) {
                      this.chunks.push(t);
                    }),
                    (l.prototype.onEnd = function (t) {
                      (t === s.Z_OK &&
                        ("string" === this.options.to
                          ? (this.result = this.chunks.join(""))
                          : (this.result = r.flattenChunks(this.chunks))),
                        (this.chunks = []),
                        (this.err = t),
                        (this.msg = this.strm.msg));
                    }),
                    (n.Inflate = l),
                    (n.inflate = d),
                    (n.inflateRaw = h),
                    (n.ungzip = d));
                },
                {
                  "./utils/common": 62,
                  "./utils/strings": 63,
                  "./zlib/constants": 65,
                  "./zlib/gzheader": 68,
                  "./zlib/inflate": 70,
                  "./zlib/messages": 72,
                  "./zlib/zstream": 74,
                },
              ],
              62: [
                function (t, e, n) {
                  var i =
                    "undefined" != typeof Uint8Array &&
                    "undefined" != typeof Uint16Array &&
                    "undefined" != typeof Int32Array;
                  ((n.assign = function (t) {
                    for (
                      var e = Array.prototype.slice.call(arguments, 1);
                      e.length;
                    ) {
                      var n = e.shift();
                      if (n) {
                        if ("object" != typeof n)
                          throw new TypeError(n + "must be non-object");
                        for (var i in n) n.hasOwnProperty(i) && (t[i] = n[i]);
                      }
                    }
                    return t;
                  }),
                    (n.shrinkBuf = function (t, e) {
                      return t.length === e
                        ? t
                        : t.subarray
                          ? t.subarray(0, e)
                          : ((t.length = e), t);
                    }));
                  var r = {
                      arraySet: function (t, e, n, i, r) {
                        if (e.subarray && t.subarray)
                          t.set(e.subarray(n, n + i), r);
                        else for (var o = 0; o < i; o++) t[r + o] = e[n + o];
                      },
                      flattenChunks: function (t) {
                        var e, n, i, r, o, s;
                        for (i = 0, e = 0, n = t.length; e < n; e++)
                          i += t[e].length;
                        for (
                          s = new Uint8Array(i), r = 0, e = 0, n = t.length;
                          e < n;
                          e++
                        )
                          ((o = t[e]), s.set(o, r), (r += o.length));
                        return s;
                      },
                    },
                    o = {
                      arraySet: function (t, e, n, i, r) {
                        for (var o = 0; o < i; o++) t[r + o] = e[n + o];
                      },
                      flattenChunks: function (t) {
                        return [].concat.apply([], t);
                      },
                    };
                  ((n.setTyped = function (t) {
                    t
                      ? ((n.Buf8 = Uint8Array),
                        (n.Buf16 = Uint16Array),
                        (n.Buf32 = Int32Array),
                        n.assign(n, r))
                      : ((n.Buf8 = Array),
                        (n.Buf16 = Array),
                        (n.Buf32 = Array),
                        n.assign(n, o));
                  }),
                    n.setTyped(i));
                },
                {},
              ],
              63: [
                function (t, e, n) {
                  var i = t("./common"),
                    r = !0,
                    o = !0;
                  try {
                    String.fromCharCode.apply(null, [0]);
                  } catch (t) {
                    r = !1;
                  }
                  try {
                    String.fromCharCode.apply(null, new Uint8Array(1));
                  } catch (t) {
                    o = !1;
                  }
                  for (var s = new i.Buf8(256), a = 0; a < 256; a++)
                    s[a] =
                      a >= 252
                        ? 6
                        : a >= 248
                          ? 5
                          : a >= 240
                            ? 4
                            : a >= 224
                              ? 3
                              : a >= 192
                                ? 2
                                : 1;
                  function u(t, e) {
                    if (e < 65537 && ((t.subarray && o) || (!t.subarray && r)))
                      return String.fromCharCode.apply(null, i.shrinkBuf(t, e));
                    for (var n = "", s = 0; s < e; s++)
                      n += String.fromCharCode(t[s]);
                    return n;
                  }
                  ((s[254] = s[254] = 1),
                    (n.string2buf = function (t) {
                      var e,
                        n,
                        r,
                        o,
                        s,
                        a = t.length,
                        u = 0;
                      for (o = 0; o < a; o++)
                        (55296 == (64512 & (n = t.charCodeAt(o))) &&
                          o + 1 < a &&
                          56320 == (64512 & (r = t.charCodeAt(o + 1))) &&
                          ((n = 65536 + ((n - 55296) << 10) + (r - 56320)),
                          o++),
                          (u +=
                            n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4));
                      for (e = new i.Buf8(u), s = 0, o = 0; s < u; o++)
                        (55296 == (64512 & (n = t.charCodeAt(o))) &&
                          o + 1 < a &&
                          56320 == (64512 & (r = t.charCodeAt(o + 1))) &&
                          ((n = 65536 + ((n - 55296) << 10) + (r - 56320)),
                          o++),
                          n < 128
                            ? (e[s++] = n)
                            : n < 2048
                              ? ((e[s++] = 192 | (n >>> 6)),
                                (e[s++] = 128 | (63 & n)))
                              : n < 65536
                                ? ((e[s++] = 224 | (n >>> 12)),
                                  (e[s++] = 128 | ((n >>> 6) & 63)),
                                  (e[s++] = 128 | (63 & n)))
                                : ((e[s++] = 240 | (n >>> 18)),
                                  (e[s++] = 128 | ((n >>> 12) & 63)),
                                  (e[s++] = 128 | ((n >>> 6) & 63)),
                                  (e[s++] = 128 | (63 & n))));
                      return e;
                    }),
                    (n.buf2binstring = function (t) {
                      return u(t, t.length);
                    }),
                    (n.binstring2buf = function (t) {
                      for (
                        var e = new i.Buf8(t.length), n = 0, r = e.length;
                        n < r;
                        n++
                      )
                        e[n] = t.charCodeAt(n);
                      return e;
                    }),
                    (n.buf2string = function (t, e) {
                      var n,
                        i,
                        r,
                        o,
                        a = e || t.length,
                        c = new Array(2 * a);
                      for (i = 0, n = 0; n < a; )
                        if ((r = t[n++]) < 128) c[i++] = r;
                        else if ((o = s[r]) > 4)
                          ((c[i++] = 65533), (n += o - 1));
                        else {
                          for (
                            r &= 2 === o ? 31 : 3 === o ? 15 : 7;
                            o > 1 && n < a;
                          )
                            ((r = (r << 6) | (63 & t[n++])), o--);
                          o > 1
                            ? (c[i++] = 65533)
                            : r < 65536
                              ? (c[i++] = r)
                              : ((r -= 65536),
                                (c[i++] = 55296 | ((r >> 10) & 1023)),
                                (c[i++] = 56320 | (1023 & r)));
                        }
                      return u(c, i);
                    }),
                    (n.utf8border = function (t, e) {
                      var n;
                      for (
                        (e = e || t.length) > t.length && (e = t.length),
                          n = e - 1;
                        n >= 0 && 128 == (192 & t[n]);
                      )
                        n--;
                      return n < 0 || 0 === n ? e : n + s[t[n]] > e ? n : e;
                    }));
                },
                { "./common": 62 },
              ],
              64: [
                function (t, e, n) {
                  function i(t, e, n, i) {
                    for (
                      var r = 65535 & t, o = (t >>> 16) & 65535, s = 0;
                      0 !== n;
                    ) {
                      n -= s = n > 2e3 ? 2e3 : n;
                      do {
                        o = (o + (r = (r + e[i++]) | 0)) | 0;
                      } while (--s);
                      ((r %= 65521), (o %= 65521));
                    }
                    return r | (o << 16);
                  }
                  e.exports = i;
                },
                {},
              ],
              65: [
                function (t, e, n) {
                  e.exports = {
                    Z_NO_FLUSH: 0,
                    Z_PARTIAL_FLUSH: 1,
                    Z_SYNC_FLUSH: 2,
                    Z_FULL_FLUSH: 3,
                    Z_FINISH: 4,
                    Z_BLOCK: 5,
                    Z_TREES: 6,
                    Z_OK: 0,
                    Z_STREAM_END: 1,
                    Z_NEED_DICT: 2,
                    Z_ERRNO: -1,
                    Z_STREAM_ERROR: -2,
                    Z_DATA_ERROR: -3,
                    Z_BUF_ERROR: -5,
                    Z_NO_COMPRESSION: 0,
                    Z_BEST_SPEED: 1,
                    Z_BEST_COMPRESSION: 9,
                    Z_DEFAULT_COMPRESSION: -1,
                    Z_FILTERED: 1,
                    Z_HUFFMAN_ONLY: 2,
                    Z_RLE: 3,
                    Z_FIXED: 4,
                    Z_DEFAULT_STRATEGY: 0,
                    Z_BINARY: 0,
                    Z_TEXT: 1,
                    Z_UNKNOWN: 2,
                    Z_DEFLATED: 8,
                  };
                },
                {},
              ],
              66: [
                function (t, e, n) {
                  function i() {
                    for (var t, e = [], n = 0; n < 256; n++) {
                      t = n;
                      for (var i = 0; i < 8; i++)
                        t = 1 & t ? 3988292384 ^ (t >>> 1) : t >>> 1;
                      e[n] = t;
                    }
                    return e;
                  }
                  var r = i();
                  function o(t, e, n, i) {
                    var o = r,
                      s = i + n;
                    t ^= -1;
                    for (var a = i; a < s; a++)
                      t = (t >>> 8) ^ o[255 & (t ^ e[a])];
                    return ~t;
                  }
                  e.exports = o;
                },
                {},
              ],
              67: [
                function (t, e, n) {
                  var i = t("../utils/common"),
                    r = t("./trees"),
                    o = t("./adler32"),
                    s = t("./crc32"),
                    a = t("./messages"),
                    u = 0,
                    c = 1,
                    f = 3,
                    l = 4,
                    d = 5,
                    h = 0,
                    _ = 1,
                    p = -2,
                    v = -3,
                    b = -5,
                    m = -1,
                    w = 1,
                    g = 2,
                    y = 3,
                    k = 4,
                    $ = 0,
                    C = 2,
                    S = 8,
                    E = 9,
                    x = 15,
                    P = 8,
                    A = 29,
                    O = 256,
                    F = 286,
                    I = 30,
                    L = 19,
                    B = 573,
                    j = 15,
                    M = 3,
                    T = 258,
                    D = 262,
                    U = 32,
                    z = 42,
                    R = 69,
                    N = 73,
                    Z = 91,
                    W = 103,
                    H = 113,
                    G = 666,
                    V = 1,
                    J = 2,
                    q = 3,
                    K = 4,
                    X = 3,
                    Y;
                  function Q(t, e) {
                    return ((t.msg = a[e]), e);
                  }
                  function tt(t) {
                    return (t << 1) - (t > 4 ? 9 : 0);
                  }
                  function et(t) {
                    for (var e = t.length; --e >= 0; ) t[e] = 0;
                  }
                  function nt(t) {
                    var e = t.state,
                      n = e.pending;
                    (n > t.avail_out && (n = t.avail_out),
                      0 !== n &&
                        (i.arraySet(
                          t.output,
                          e.pending_buf,
                          e.pending_out,
                          n,
                          t.next_out,
                        ),
                        (t.next_out += n),
                        (e.pending_out += n),
                        (t.total_out += n),
                        (t.avail_out -= n),
                        (e.pending -= n),
                        0 === e.pending && (e.pending_out = 0)));
                  }
                  function it(t, e) {
                    (r._tr_flush_block(
                      t,
                      t.block_start >= 0 ? t.block_start : -1,
                      t.strstart - t.block_start,
                      e,
                    ),
                      (t.block_start = t.strstart),
                      nt(t.strm));
                  }
                  function rt(t, e) {
                    t.pending_buf[t.pending++] = e;
                  }
                  function ot(t, e) {
                    ((t.pending_buf[t.pending++] = (e >>> 8) & 255),
                      (t.pending_buf[t.pending++] = 255 & e));
                  }
                  function st(t, e, n, r) {
                    var a = t.avail_in;
                    return (
                      a > r && (a = r),
                      0 === a
                        ? 0
                        : ((t.avail_in -= a),
                          i.arraySet(e, t.input, t.next_in, a, n),
                          1 === t.state.wrap
                            ? (t.adler = o(t.adler, e, a, n))
                            : 2 === t.state.wrap &&
                              (t.adler = s(t.adler, e, a, n)),
                          (t.next_in += a),
                          (t.total_in += a),
                          a)
                    );
                  }
                  function at(t, e) {
                    var n = t.max_chain_length,
                      i = t.strstart,
                      r,
                      o,
                      s = t.prev_length,
                      a = t.nice_match,
                      u =
                        t.strstart > t.w_size - D
                          ? t.strstart - (t.w_size - D)
                          : 0,
                      c = t.window,
                      f = t.w_mask,
                      l = t.prev,
                      d = t.strstart + T,
                      h = c[i + s - 1],
                      _ = c[i + s];
                    (t.prev_length >= t.good_match && (n >>= 2),
                      a > t.lookahead && (a = t.lookahead));
                    do {
                      if (
                        c[(r = e) + s] === _ &&
                        c[r + s - 1] === h &&
                        c[r] === c[i] &&
                        c[++r] === c[i + 1]
                      ) {
                        ((i += 2), r++);
                        do {} while (
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          c[++i] === c[++r] &&
                          i < d
                        );
                        if (((o = T - (d - i)), (i = d - T), o > s)) {
                          if (((t.match_start = e), (s = o), o >= a)) break;
                          ((h = c[i + s - 1]), (_ = c[i + s]));
                        }
                      }
                    } while ((e = l[e & f]) > u && 0 != --n);
                    return s <= t.lookahead ? s : t.lookahead;
                  }
                  function ut(t) {
                    var e = t.w_size,
                      n,
                      r,
                      o,
                      s,
                      a;
                    do {
                      if (
                        ((s = t.window_size - t.lookahead - t.strstart),
                        t.strstart >= e + (e - D))
                      ) {
                        (i.arraySet(t.window, t.window, e, e, 0),
                          (t.match_start -= e),
                          (t.strstart -= e),
                          (t.block_start -= e),
                          (n = r = t.hash_size));
                        do {
                          ((o = t.head[--n]), (t.head[n] = o >= e ? o - e : 0));
                        } while (--r);
                        n = r = e;
                        do {
                          ((o = t.prev[--n]), (t.prev[n] = o >= e ? o - e : 0));
                        } while (--r);
                        s += e;
                      }
                      if (0 === t.strm.avail_in) break;
                      if (
                        ((r = st(
                          t.strm,
                          t.window,
                          t.strstart + t.lookahead,
                          s,
                        )),
                        (t.lookahead += r),
                        t.lookahead + t.insert >= 3)
                      )
                        for (
                          a = t.strstart - t.insert,
                            t.ins_h = t.window[a],
                            t.ins_h =
                              ((t.ins_h << t.hash_shift) ^ t.window[a + 1]) &
                              t.hash_mask;
                          t.insert &&
                          ((t.ins_h =
                            ((t.ins_h << t.hash_shift) ^ t.window[a + 3 - 1]) &
                            t.hash_mask),
                          (t.prev[a & t.w_mask] = t.head[t.ins_h]),
                          (t.head[t.ins_h] = a),
                          a++,
                          t.insert--,
                          !(t.lookahead + t.insert < 3));
                        );
                    } while (t.lookahead < D && 0 !== t.strm.avail_in);
                  }
                  function ct(t, e) {
                    var n = 65535;
                    for (
                      n > t.pending_buf_size - 5 &&
                      (n = t.pending_buf_size - 5);
                      ;
                    ) {
                      if (t.lookahead <= 1) {
                        if ((ut(t), 0 === t.lookahead && 0 === e)) return 1;
                        if (0 === t.lookahead) break;
                      }
                      ((t.strstart += t.lookahead), (t.lookahead = 0));
                      var i = t.block_start + n;
                      if (
                        (0 === t.strstart || t.strstart >= i) &&
                        ((t.lookahead = t.strstart - i),
                        (t.strstart = i),
                        it(t, !1),
                        0 === t.strm.avail_out)
                      )
                        return 1;
                      if (
                        t.strstart - t.block_start >= t.w_size - D &&
                        (it(t, !1), 0 === t.strm.avail_out)
                      )
                        return 1;
                    }
                    return (
                      (t.insert = 0),
                      4 === e
                        ? (it(t, !0), 0 === t.strm.avail_out ? 3 : 4)
                        : (t.strstart > t.block_start &&
                            (it(t, !1), t.strm.avail_out),
                          1)
                    );
                  }
                  function ft(t, e) {
                    for (var n, i; ; ) {
                      if (t.lookahead < D) {
                        if ((ut(t), t.lookahead < D && 0 === e)) return 1;
                        if (0 === t.lookahead) break;
                      }
                      if (
                        ((n = 0),
                        t.lookahead >= 3 &&
                          ((t.ins_h =
                            ((t.ins_h << t.hash_shift) ^
                              t.window[t.strstart + 3 - 1]) &
                            t.hash_mask),
                          (n = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h]),
                          (t.head[t.ins_h] = t.strstart)),
                        0 !== n &&
                          t.strstart - n <= t.w_size - D &&
                          (t.match_length = at(t, n)),
                        t.match_length >= 3)
                      )
                        if (
                          ((i = r._tr_tally(
                            t,
                            t.strstart - t.match_start,
                            t.match_length - 3,
                          )),
                          (t.lookahead -= t.match_length),
                          t.match_length <= t.max_lazy_match &&
                            t.lookahead >= 3)
                        ) {
                          t.match_length--;
                          do {
                            (t.strstart++,
                              (t.ins_h =
                                ((t.ins_h << t.hash_shift) ^
                                  t.window[t.strstart + 3 - 1]) &
                                t.hash_mask),
                              (n = t.prev[t.strstart & t.w_mask] =
                                t.head[t.ins_h]),
                              (t.head[t.ins_h] = t.strstart));
                          } while (0 != --t.match_length);
                          t.strstart++;
                        } else
                          ((t.strstart += t.match_length),
                            (t.match_length = 0),
                            (t.ins_h = t.window[t.strstart]),
                            (t.ins_h =
                              ((t.ins_h << t.hash_shift) ^
                                t.window[t.strstart + 1]) &
                              t.hash_mask));
                      else
                        ((i = r._tr_tally(t, 0, t.window[t.strstart])),
                          t.lookahead--,
                          t.strstart++);
                      if (i && (it(t, !1), 0 === t.strm.avail_out)) return 1;
                    }
                    return (
                      (t.insert = t.strstart < 2 ? t.strstart : 2),
                      4 === e
                        ? (it(t, !0), 0 === t.strm.avail_out ? 3 : 4)
                        : t.last_lit && (it(t, !1), 0 === t.strm.avail_out)
                          ? 1
                          : 2
                    );
                  }
                  function lt(t, e) {
                    for (var n, i, o; ; ) {
                      if (t.lookahead < D) {
                        if ((ut(t), t.lookahead < D && 0 === e)) return 1;
                        if (0 === t.lookahead) break;
                      }
                      if (
                        ((n = 0),
                        t.lookahead >= 3 &&
                          ((t.ins_h =
                            ((t.ins_h << t.hash_shift) ^
                              t.window[t.strstart + 3 - 1]) &
                            t.hash_mask),
                          (n = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h]),
                          (t.head[t.ins_h] = t.strstart)),
                        (t.prev_length = t.match_length),
                        (t.prev_match = t.match_start),
                        (t.match_length = 2),
                        0 !== n &&
                          t.prev_length < t.max_lazy_match &&
                          t.strstart - n <= t.w_size - D &&
                          ((t.match_length = at(t, n)),
                          t.match_length <= 5 &&
                            (1 === t.strategy ||
                              (3 === t.match_length &&
                                t.strstart - t.match_start > 4096)) &&
                            (t.match_length = 2)),
                        t.prev_length >= 3 && t.match_length <= t.prev_length)
                      ) {
                        ((o = t.strstart + t.lookahead - 3),
                          (i = r._tr_tally(
                            t,
                            t.strstart - 1 - t.prev_match,
                            t.prev_length - 3,
                          )),
                          (t.lookahead -= t.prev_length - 1),
                          (t.prev_length -= 2));
                        do {
                          ++t.strstart <= o &&
                            ((t.ins_h =
                              ((t.ins_h << t.hash_shift) ^
                                t.window[t.strstart + 3 - 1]) &
                              t.hash_mask),
                            (n = t.prev[t.strstart & t.w_mask] =
                              t.head[t.ins_h]),
                            (t.head[t.ins_h] = t.strstart));
                        } while (0 != --t.prev_length);
                        if (
                          ((t.match_available = 0),
                          (t.match_length = 2),
                          t.strstart++,
                          i && (it(t, !1), 0 === t.strm.avail_out))
                        )
                          return 1;
                      } else if (t.match_available) {
                        if (
                          ((i = r._tr_tally(t, 0, t.window[t.strstart - 1])) &&
                            it(t, !1),
                          t.strstart++,
                          t.lookahead--,
                          0 === t.strm.avail_out)
                        )
                          return 1;
                      } else
                        ((t.match_available = 1), t.strstart++, t.lookahead--);
                    }
                    return (
                      t.match_available &&
                        ((i = r._tr_tally(t, 0, t.window[t.strstart - 1])),
                        (t.match_available = 0)),
                      (t.insert = t.strstart < 2 ? t.strstart : 2),
                      4 === e
                        ? (it(t, !0), 0 === t.strm.avail_out ? 3 : 4)
                        : t.last_lit && (it(t, !1), 0 === t.strm.avail_out)
                          ? 1
                          : 2
                    );
                  }
                  function dt(t, e) {
                    for (var n, i, o, s, a = t.window; ; ) {
                      if (t.lookahead <= T) {
                        if ((ut(t), t.lookahead <= T && 0 === e)) return 1;
                        if (0 === t.lookahead) break;
                      }
                      if (
                        ((t.match_length = 0),
                        t.lookahead >= 3 &&
                          t.strstart > 0 &&
                          (i = a[(o = t.strstart - 1)]) === a[++o] &&
                          i === a[++o] &&
                          i === a[++o])
                      ) {
                        s = t.strstart + T;
                        do {} while (
                          i === a[++o] &&
                          i === a[++o] &&
                          i === a[++o] &&
                          i === a[++o] &&
                          i === a[++o] &&
                          i === a[++o] &&
                          i === a[++o] &&
                          i === a[++o] &&
                          o < s
                        );
                        ((t.match_length = T - (s - o)),
                          t.match_length > t.lookahead &&
                            (t.match_length = t.lookahead));
                      }
                      if (
                        (t.match_length >= 3
                          ? ((n = r._tr_tally(t, 1, t.match_length - 3)),
                            (t.lookahead -= t.match_length),
                            (t.strstart += t.match_length),
                            (t.match_length = 0))
                          : ((n = r._tr_tally(t, 0, t.window[t.strstart])),
                            t.lookahead--,
                            t.strstart++),
                        n && (it(t, !1), 0 === t.strm.avail_out))
                      )
                        return 1;
                    }
                    return (
                      (t.insert = 0),
                      4 === e
                        ? (it(t, !0), 0 === t.strm.avail_out ? 3 : 4)
                        : t.last_lit && (it(t, !1), 0 === t.strm.avail_out)
                          ? 1
                          : 2
                    );
                  }
                  function ht(t, e) {
                    for (var n; ; ) {
                      if (0 === t.lookahead && (ut(t), 0 === t.lookahead)) {
                        if (0 === e) return 1;
                        break;
                      }
                      if (
                        ((t.match_length = 0),
                        (n = r._tr_tally(t, 0, t.window[t.strstart])),
                        t.lookahead--,
                        t.strstart++,
                        n && (it(t, !1), 0 === t.strm.avail_out))
                      )
                        return 1;
                    }
                    return (
                      (t.insert = 0),
                      4 === e
                        ? (it(t, !0), 0 === t.strm.avail_out ? 3 : 4)
                        : t.last_lit && (it(t, !1), 0 === t.strm.avail_out)
                          ? 1
                          : 2
                    );
                  }
                  function _t(t, e, n, i, r) {
                    ((this.good_length = t),
                      (this.max_lazy = e),
                      (this.nice_length = n),
                      (this.max_chain = i),
                      (this.func = r));
                  }
                  function pt(t) {
                    ((t.window_size = 2 * t.w_size),
                      et(t.head),
                      (t.max_lazy_match = Y[t.level].max_lazy),
                      (t.good_match = Y[t.level].good_length),
                      (t.nice_match = Y[t.level].nice_length),
                      (t.max_chain_length = Y[t.level].max_chain),
                      (t.strstart = 0),
                      (t.block_start = 0),
                      (t.lookahead = 0),
                      (t.insert = 0),
                      (t.match_length = t.prev_length = 2),
                      (t.match_available = 0),
                      (t.ins_h = 0));
                  }
                  function vt() {
                    ((this.strm = null),
                      (this.status = 0),
                      (this.pending_buf = null),
                      (this.pending_buf_size = 0),
                      (this.pending_out = 0),
                      (this.pending = 0),
                      (this.wrap = 0),
                      (this.gzhead = null),
                      (this.gzindex = 0),
                      (this.method = 8),
                      (this.last_flush = -1),
                      (this.w_size = 0),
                      (this.w_bits = 0),
                      (this.w_mask = 0),
                      (this.window = null),
                      (this.window_size = 0),
                      (this.prev = null),
                      (this.head = null),
                      (this.ins_h = 0),
                      (this.hash_size = 0),
                      (this.hash_bits = 0),
                      (this.hash_mask = 0),
                      (this.hash_shift = 0),
                      (this.block_start = 0),
                      (this.match_length = 0),
                      (this.prev_match = 0),
                      (this.match_available = 0),
                      (this.strstart = 0),
                      (this.match_start = 0),
                      (this.lookahead = 0),
                      (this.prev_length = 0),
                      (this.max_chain_length = 0),
                      (this.max_lazy_match = 0),
                      (this.level = 0),
                      (this.strategy = 0),
                      (this.good_match = 0),
                      (this.nice_match = 0),
                      (this.dyn_ltree = new i.Buf16(1146)),
                      (this.dyn_dtree = new i.Buf16(122)),
                      (this.bl_tree = new i.Buf16(78)),
                      et(this.dyn_ltree),
                      et(this.dyn_dtree),
                      et(this.bl_tree),
                      (this.l_desc = null),
                      (this.d_desc = null),
                      (this.bl_desc = null),
                      (this.bl_count = new i.Buf16(16)),
                      (this.heap = new i.Buf16(573)),
                      et(this.heap),
                      (this.heap_len = 0),
                      (this.heap_max = 0),
                      (this.depth = new i.Buf16(573)),
                      et(this.depth),
                      (this.l_buf = 0),
                      (this.lit_bufsize = 0),
                      (this.last_lit = 0),
                      (this.d_buf = 0),
                      (this.opt_len = 0),
                      (this.static_len = 0),
                      (this.matches = 0),
                      (this.insert = 0),
                      (this.bi_buf = 0),
                      (this.bi_valid = 0));
                  }
                  function bt(t) {
                    var e;
                    return t && t.state
                      ? ((t.total_in = t.total_out = 0),
                        (t.data_type = 2),
                        ((e = t.state).pending = 0),
                        (e.pending_out = 0),
                        e.wrap < 0 && (e.wrap = -e.wrap),
                        (e.status = e.wrap ? z : H),
                        (t.adler = 2 === e.wrap ? 0 : 1),
                        (e.last_flush = 0),
                        r._tr_init(e),
                        0)
                      : Q(t, p);
                  }
                  function mt(t) {
                    var e = bt(t);
                    return (0 === e && pt(t.state), e);
                  }
                  function wt(t, e) {
                    return t && t.state
                      ? 2 !== t.state.wrap
                        ? p
                        : ((t.state.gzhead = e), 0)
                      : p;
                  }
                  function gt(t, e, n, r, o, s) {
                    if (!t) return p;
                    var a = 1;
                    if (
                      (e === m && (e = 6),
                      r < 0
                        ? ((a = 0), (r = -r))
                        : r > 15 && ((a = 2), (r -= 16)),
                      o < 1 ||
                        o > 9 ||
                        8 !== n ||
                        r < 8 ||
                        r > 15 ||
                        e < 0 ||
                        e > 9 ||
                        s < 0 ||
                        s > 4)
                    )
                      return Q(t, p);
                    8 === r && (r = 9);
                    var u = new vt();
                    return (
                      (t.state = u),
                      (u.strm = t),
                      (u.wrap = a),
                      (u.gzhead = null),
                      (u.w_bits = r),
                      (u.w_size = 1 << u.w_bits),
                      (u.w_mask = u.w_size - 1),
                      (u.hash_bits = o + 7),
                      (u.hash_size = 1 << u.hash_bits),
                      (u.hash_mask = u.hash_size - 1),
                      (u.hash_shift = ~~((u.hash_bits + 3 - 1) / 3)),
                      (u.window = new i.Buf8(2 * u.w_size)),
                      (u.head = new i.Buf16(u.hash_size)),
                      (u.prev = new i.Buf16(u.w_size)),
                      (u.lit_bufsize = 1 << (o + 6)),
                      (u.pending_buf_size = 4 * u.lit_bufsize),
                      (u.pending_buf = new i.Buf8(u.pending_buf_size)),
                      (u.d_buf = 1 * u.lit_bufsize),
                      (u.l_buf = 3 * u.lit_bufsize),
                      (u.level = e),
                      (u.strategy = s),
                      (u.method = n),
                      mt(t)
                    );
                  }
                  function yt(t, e) {
                    return gt(t, e, 8, x, 8, 0);
                  }
                  function kt(t, e) {
                    var n, i, o, a;
                    if (!t || !t.state || e > 5 || e < 0)
                      return t ? Q(t, p) : p;
                    if (
                      ((i = t.state),
                      !t.output ||
                        (!t.input && 0 !== t.avail_in) ||
                        (i.status === G && 4 !== e))
                    )
                      return Q(t, 0 === t.avail_out ? b : p);
                    if (
                      ((i.strm = t),
                      (n = i.last_flush),
                      (i.last_flush = e),
                      i.status === z)
                    )
                      if (2 === i.wrap)
                        ((t.adler = 0),
                          rt(i, 31),
                          rt(i, 139),
                          rt(i, 8),
                          i.gzhead
                            ? (rt(
                                i,
                                (i.gzhead.text ? 1 : 0) +
                                  (i.gzhead.hcrc ? 2 : 0) +
                                  (i.gzhead.extra ? 4 : 0) +
                                  (i.gzhead.name ? 8 : 0) +
                                  (i.gzhead.comment ? 16 : 0),
                              ),
                              rt(i, 255 & i.gzhead.time),
                              rt(i, (i.gzhead.time >> 8) & 255),
                              rt(i, (i.gzhead.time >> 16) & 255),
                              rt(i, (i.gzhead.time >> 24) & 255),
                              rt(
                                i,
                                9 === i.level
                                  ? 2
                                  : i.strategy >= 2 || i.level < 2
                                    ? 4
                                    : 0,
                              ),
                              rt(i, 255 & i.gzhead.os),
                              i.gzhead.extra &&
                                i.gzhead.extra.length &&
                                (rt(i, 255 & i.gzhead.extra.length),
                                rt(i, (i.gzhead.extra.length >> 8) & 255)),
                              i.gzhead.hcrc &&
                                (t.adler = s(
                                  t.adler,
                                  i.pending_buf,
                                  i.pending,
                                  0,
                                )),
                              (i.gzindex = 0),
                              (i.status = R))
                            : (rt(i, 0),
                              rt(i, 0),
                              rt(i, 0),
                              rt(i, 0),
                              rt(i, 0),
                              rt(
                                i,
                                9 === i.level
                                  ? 2
                                  : i.strategy >= 2 || i.level < 2
                                    ? 4
                                    : 0,
                              ),
                              rt(i, 3),
                              (i.status = H)));
                      else {
                        var u = (8 + ((i.w_bits - 8) << 4)) << 8,
                          c = -1;
                        ((u |=
                          (c =
                            i.strategy >= 2 || i.level < 2
                              ? 0
                              : i.level < 6
                                ? 1
                                : 6 === i.level
                                  ? 2
                                  : 3) << 6),
                          0 !== i.strstart && (u |= U),
                          (u += 31 - (u % 31)),
                          (i.status = H),
                          ot(i, u),
                          0 !== i.strstart &&
                            (ot(i, t.adler >>> 16), ot(i, 65535 & t.adler)),
                          (t.adler = 1));
                      }
                    if (i.status === R)
                      if (i.gzhead.extra) {
                        for (
                          o = i.pending;
                          i.gzindex < (65535 & i.gzhead.extra.length) &&
                          (i.pending !== i.pending_buf_size ||
                            (i.gzhead.hcrc &&
                              i.pending > o &&
                              (t.adler = s(
                                t.adler,
                                i.pending_buf,
                                i.pending - o,
                                o,
                              )),
                            nt(t),
                            (o = i.pending),
                            i.pending !== i.pending_buf_size));
                        )
                          (rt(i, 255 & i.gzhead.extra[i.gzindex]), i.gzindex++);
                        (i.gzhead.hcrc &&
                          i.pending > o &&
                          (t.adler = s(
                            t.adler,
                            i.pending_buf,
                            i.pending - o,
                            o,
                          )),
                          i.gzindex === i.gzhead.extra.length &&
                            ((i.gzindex = 0), (i.status = N)));
                      } else i.status = N;
                    if (i.status === N)
                      if (i.gzhead.name) {
                        o = i.pending;
                        do {
                          if (
                            i.pending === i.pending_buf_size &&
                            (i.gzhead.hcrc &&
                              i.pending > o &&
                              (t.adler = s(
                                t.adler,
                                i.pending_buf,
                                i.pending - o,
                                o,
                              )),
                            nt(t),
                            (o = i.pending),
                            i.pending === i.pending_buf_size)
                          ) {
                            a = 1;
                            break;
                          }
                          ((a =
                            i.gzindex < i.gzhead.name.length
                              ? 255 & i.gzhead.name.charCodeAt(i.gzindex++)
                              : 0),
                            rt(i, a));
                        } while (0 !== a);
                        (i.gzhead.hcrc &&
                          i.pending > o &&
                          (t.adler = s(
                            t.adler,
                            i.pending_buf,
                            i.pending - o,
                            o,
                          )),
                          0 === a && ((i.gzindex = 0), (i.status = Z)));
                      } else i.status = Z;
                    if (i.status === Z)
                      if (i.gzhead.comment) {
                        o = i.pending;
                        do {
                          if (
                            i.pending === i.pending_buf_size &&
                            (i.gzhead.hcrc &&
                              i.pending > o &&
                              (t.adler = s(
                                t.adler,
                                i.pending_buf,
                                i.pending - o,
                                o,
                              )),
                            nt(t),
                            (o = i.pending),
                            i.pending === i.pending_buf_size)
                          ) {
                            a = 1;
                            break;
                          }
                          ((a =
                            i.gzindex < i.gzhead.comment.length
                              ? 255 & i.gzhead.comment.charCodeAt(i.gzindex++)
                              : 0),
                            rt(i, a));
                        } while (0 !== a);
                        (i.gzhead.hcrc &&
                          i.pending > o &&
                          (t.adler = s(
                            t.adler,
                            i.pending_buf,
                            i.pending - o,
                            o,
                          )),
                          0 === a && (i.status = W));
                      } else i.status = W;
                    if (
                      (i.status === W &&
                        (i.gzhead.hcrc
                          ? (i.pending + 2 > i.pending_buf_size && nt(t),
                            i.pending + 2 <= i.pending_buf_size &&
                              (rt(i, 255 & t.adler),
                              rt(i, (t.adler >> 8) & 255),
                              (t.adler = 0),
                              (i.status = H)))
                          : (i.status = H)),
                      0 !== i.pending)
                    ) {
                      if ((nt(t), 0 === t.avail_out))
                        return ((i.last_flush = -1), 0);
                    } else if (0 === t.avail_in && tt(e) <= tt(n) && 4 !== e)
                      return Q(t, b);
                    if (i.status === G && 0 !== t.avail_in) return Q(t, b);
                    if (
                      0 !== t.avail_in ||
                      0 !== i.lookahead ||
                      (0 !== e && i.status !== G)
                    ) {
                      var f =
                        2 === i.strategy
                          ? ht(i, e)
                          : 3 === i.strategy
                            ? dt(i, e)
                            : Y[i.level].func(i, e);
                      if (
                        ((3 !== f && 4 !== f) || (i.status = G),
                        1 === f || 3 === f)
                      )
                        return (0 === t.avail_out && (i.last_flush = -1), 0);
                      if (
                        2 === f &&
                        (1 === e
                          ? r._tr_align(i)
                          : 5 !== e &&
                            (r._tr_stored_block(i, 0, 0, !1),
                            3 === e &&
                              (et(i.head),
                              0 === i.lookahead &&
                                ((i.strstart = 0),
                                (i.block_start = 0),
                                (i.insert = 0)))),
                        nt(t),
                        0 === t.avail_out)
                      )
                        return ((i.last_flush = -1), 0);
                    }
                    return 4 !== e
                      ? 0
                      : i.wrap <= 0
                        ? 1
                        : (2 === i.wrap
                            ? (rt(i, 255 & t.adler),
                              rt(i, (t.adler >> 8) & 255),
                              rt(i, (t.adler >> 16) & 255),
                              rt(i, (t.adler >> 24) & 255),
                              rt(i, 255 & t.total_in),
                              rt(i, (t.total_in >> 8) & 255),
                              rt(i, (t.total_in >> 16) & 255),
                              rt(i, (t.total_in >> 24) & 255))
                            : (ot(i, t.adler >>> 16), ot(i, 65535 & t.adler)),
                          nt(t),
                          i.wrap > 0 && (i.wrap = -i.wrap),
                          0 !== i.pending ? 0 : 1);
                  }
                  function $t(t) {
                    var e;
                    return t && t.state
                      ? (e = t.state.status) !== z &&
                        e !== R &&
                        e !== N &&
                        e !== Z &&
                        e !== W &&
                        e !== H &&
                        e !== G
                        ? Q(t, p)
                        : ((t.state = null), e === H ? Q(t, v) : 0)
                      : p;
                  }
                  function Ct(t, e) {
                    var n = e.length,
                      r,
                      s,
                      a,
                      u,
                      c,
                      f,
                      l,
                      d;
                    if (!t || !t.state) return p;
                    if (
                      2 === (u = (r = t.state).wrap) ||
                      (1 === u && r.status !== z) ||
                      r.lookahead
                    )
                      return p;
                    for (
                      1 === u && (t.adler = o(t.adler, e, n, 0)),
                        r.wrap = 0,
                        n >= r.w_size &&
                          (0 === u &&
                            (et(r.head),
                            (r.strstart = 0),
                            (r.block_start = 0),
                            (r.insert = 0)),
                          (d = new i.Buf8(r.w_size)),
                          i.arraySet(d, e, n - r.w_size, r.w_size, 0),
                          (e = d),
                          (n = r.w_size)),
                        c = t.avail_in,
                        f = t.next_in,
                        l = t.input,
                        t.avail_in = n,
                        t.next_in = 0,
                        t.input = e,
                        ut(r);
                      r.lookahead >= 3;
                    ) {
                      ((s = r.strstart), (a = r.lookahead - 2));
                      do {
                        ((r.ins_h =
                          ((r.ins_h << r.hash_shift) ^ r.window[s + 3 - 1]) &
                          r.hash_mask),
                          (r.prev[s & r.w_mask] = r.head[r.ins_h]),
                          (r.head[r.ins_h] = s),
                          s++);
                      } while (--a);
                      ((r.strstart = s), (r.lookahead = 2), ut(r));
                    }
                    return (
                      (r.strstart += r.lookahead),
                      (r.block_start = r.strstart),
                      (r.insert = r.lookahead),
                      (r.lookahead = 0),
                      (r.match_length = r.prev_length = 2),
                      (r.match_available = 0),
                      (t.next_in = f),
                      (t.input = l),
                      (t.avail_in = c),
                      (r.wrap = u),
                      0
                    );
                  }
                  ((Y = [
                    new _t(0, 0, 0, 0, ct),
                    new _t(4, 4, 8, 4, ft),
                    new _t(4, 5, 16, 8, ft),
                    new _t(4, 6, 32, 32, ft),
                    new _t(4, 4, 16, 16, lt),
                    new _t(8, 16, 32, 32, lt),
                    new _t(8, 16, 128, 128, lt),
                    new _t(8, 32, 128, 256, lt),
                    new _t(32, 128, 258, 1024, lt),
                    new _t(32, 258, 258, 4096, lt),
                  ]),
                    (n.deflateInit = yt),
                    (n.deflateInit2 = gt),
                    (n.deflateReset = mt),
                    (n.deflateResetKeep = bt),
                    (n.deflateSetHeader = wt),
                    (n.deflate = kt),
                    (n.deflateEnd = $t),
                    (n.deflateSetDictionary = Ct),
                    (n.deflateInfo = "pako deflate (from Nodeca project)"));
                },
                {
                  "../utils/common": 62,
                  "./adler32": 64,
                  "./crc32": 66,
                  "./messages": 72,
                  "./trees": 73,
                },
              ],
              68: [
                function (t, e, n) {
                  function i() {
                    ((this.text = 0),
                      (this.time = 0),
                      (this.xflags = 0),
                      (this.os = 0),
                      (this.extra = null),
                      (this.extra_len = 0),
                      (this.name = ""),
                      (this.comment = ""),
                      (this.hcrc = 0),
                      (this.done = !1));
                  }
                  e.exports = i;
                },
                {},
              ],
              69: [
                function (t, e, n) {
                  var i = 30,
                    r = 12;
                  e.exports = function t(e, n) {
                    var o,
                      s,
                      a,
                      u,
                      c,
                      f,
                      l,
                      d,
                      h,
                      _,
                      p,
                      v,
                      b,
                      m,
                      w,
                      g,
                      y,
                      k,
                      $,
                      C,
                      S,
                      E,
                      x,
                      P,
                      A;
                    ((o = e.state),
                      (s = e.next_in),
                      (P = e.input),
                      (a = s + (e.avail_in - 5)),
                      (u = e.next_out),
                      (A = e.output),
                      (c = u - (n - e.avail_out)),
                      (f = u + (e.avail_out - 257)),
                      (l = o.dmax),
                      (d = o.wsize),
                      (h = o.whave),
                      (_ = o.wnext),
                      (p = o.window),
                      (v = o.hold),
                      (b = o.bits),
                      (m = o.lencode),
                      (w = o.distcode),
                      (g = (1 << o.lenbits) - 1),
                      (y = (1 << o.distbits) - 1));
                    t: do {
                      (b < 15 &&
                        ((v += P[s++] << b),
                        (b += 8),
                        (v += P[s++] << b),
                        (b += 8)),
                        (k = m[v & g]));
                      e: for (;;) {
                        if (
                          ((v >>>= $ = k >>> 24),
                          (b -= $),
                          0 == ($ = (k >>> 16) & 255))
                        )
                          A[u++] = 65535 & k;
                        else {
                          if (!(16 & $)) {
                            if (64 & $) {
                              if (32 & $) {
                                o.mode = r;
                                break t;
                              }
                              ((e.msg = "invalid literal/length code"),
                                (o.mode = i));
                              break t;
                            }
                            k = m[(65535 & k) + (v & ((1 << $) - 1))];
                            continue e;
                          }
                          for (
                            C = 65535 & k,
                              ($ &= 15) &&
                                (b < $ && ((v += P[s++] << b), (b += 8)),
                                (C += v & ((1 << $) - 1)),
                                (v >>>= $),
                                (b -= $)),
                              b < 15 &&
                                ((v += P[s++] << b),
                                (b += 8),
                                (v += P[s++] << b),
                                (b += 8)),
                              k = w[v & y];
                            ;
                          ) {
                            if (
                              ((v >>>= $ = k >>> 24),
                              (b -= $),
                              16 & ($ = (k >>> 16) & 255))
                            ) {
                              if (
                                ((S = 65535 & k),
                                b < ($ &= 15) &&
                                  ((v += P[s++] << b),
                                  (b += 8) < $ &&
                                    ((v += P[s++] << b), (b += 8))),
                                (S += v & ((1 << $) - 1)) > l)
                              ) {
                                ((e.msg = "invalid distance too far back"),
                                  (o.mode = i));
                                break t;
                              }
                              if (((v >>>= $), (b -= $), S > ($ = u - c))) {
                                if (($ = S - $) > h && o.sane) {
                                  ((e.msg = "invalid distance too far back"),
                                    (o.mode = i));
                                  break t;
                                }
                                if (((E = 0), (x = p), 0 === _)) {
                                  if (((E += d - $), $ < C)) {
                                    C -= $;
                                    do {
                                      A[u++] = p[E++];
                                    } while (--$);
                                    ((E = u - S), (x = A));
                                  }
                                } else if (_ < $) {
                                  if (((E += d + _ - $), ($ -= _) < C)) {
                                    C -= $;
                                    do {
                                      A[u++] = p[E++];
                                    } while (--$);
                                    if (((E = 0), _ < C)) {
                                      C -= $ = _;
                                      do {
                                        A[u++] = p[E++];
                                      } while (--$);
                                      ((E = u - S), (x = A));
                                    }
                                  }
                                } else if (((E += _ - $), $ < C)) {
                                  C -= $;
                                  do {
                                    A[u++] = p[E++];
                                  } while (--$);
                                  ((E = u - S), (x = A));
                                }
                                for (; C > 2; )
                                  ((A[u++] = x[E++]),
                                    (A[u++] = x[E++]),
                                    (A[u++] = x[E++]),
                                    (C -= 3));
                                C &&
                                  ((A[u++] = x[E++]),
                                  C > 1 && (A[u++] = x[E++]));
                              } else {
                                E = u - S;
                                do {
                                  ((A[u++] = A[E++]),
                                    (A[u++] = A[E++]),
                                    (A[u++] = A[E++]),
                                    (C -= 3));
                                } while (C > 2);
                                C &&
                                  ((A[u++] = A[E++]),
                                  C > 1 && (A[u++] = A[E++]));
                              }
                              break;
                            }
                            if (64 & $) {
                              ((e.msg = "invalid distance code"), (o.mode = i));
                              break t;
                            }
                            k = w[(65535 & k) + (v & ((1 << $) - 1))];
                          }
                        }
                        break;
                      }
                    } while (s < a && u < f);
                    ((s -= C = b >> 3),
                      (v &= (1 << (b -= C << 3)) - 1),
                      (e.next_in = s),
                      (e.next_out = u),
                      (e.avail_in = s < a ? a - s + 5 : 5 - (s - a)),
                      (e.avail_out = u < f ? f - u + 257 : 257 - (u - f)),
                      (o.hold = v),
                      (o.bits = b));
                  };
                },
                {},
              ],
              70: [
                function (t, e, n) {
                  var i = t("../utils/common"),
                    r = t("./adler32"),
                    o = t("./crc32"),
                    s = t("./inffast"),
                    a = t("./inftrees"),
                    u = 0,
                    c = 1,
                    f = 2,
                    l = 4,
                    d = 5,
                    h = 6,
                    _ = 0,
                    p = 1,
                    v = 2,
                    b = -2,
                    m = -3,
                    w = -4,
                    g = -5,
                    y = 8,
                    k = 1,
                    $ = 2,
                    C = 3,
                    S = 4,
                    E = 5,
                    x = 6,
                    P = 7,
                    A = 8,
                    O = 9,
                    F = 10,
                    I = 11,
                    L = 12,
                    B = 13,
                    j = 14,
                    M = 15,
                    T = 16,
                    D = 17,
                    U = 18,
                    z = 19,
                    R = 20,
                    N = 21,
                    Z = 22,
                    W = 23,
                    H = 24,
                    G = 25,
                    V = 26,
                    J = 27,
                    q = 28,
                    K = 29,
                    X = 30,
                    Y = 31,
                    Q = 32,
                    tt = 852,
                    et = 592,
                    nt,
                    it = 15;
                  function rt(t) {
                    return (
                      ((t >>> 24) & 255) +
                      ((t >>> 8) & 65280) +
                      ((65280 & t) << 8) +
                      ((255 & t) << 24)
                    );
                  }
                  function ot() {
                    ((this.mode = 0),
                      (this.last = !1),
                      (this.wrap = 0),
                      (this.havedict = !1),
                      (this.flags = 0),
                      (this.dmax = 0),
                      (this.check = 0),
                      (this.total = 0),
                      (this.head = null),
                      (this.wbits = 0),
                      (this.wsize = 0),
                      (this.whave = 0),
                      (this.wnext = 0),
                      (this.window = null),
                      (this.hold = 0),
                      (this.bits = 0),
                      (this.length = 0),
                      (this.offset = 0),
                      (this.extra = 0),
                      (this.lencode = null),
                      (this.distcode = null),
                      (this.lenbits = 0),
                      (this.distbits = 0),
                      (this.ncode = 0),
                      (this.nlen = 0),
                      (this.ndist = 0),
                      (this.have = 0),
                      (this.next = null),
                      (this.lens = new i.Buf16(320)),
                      (this.work = new i.Buf16(288)),
                      (this.lendyn = null),
                      (this.distdyn = null),
                      (this.sane = 0),
                      (this.back = 0),
                      (this.was = 0));
                  }
                  function st(t) {
                    var e;
                    return t && t.state
                      ? ((e = t.state),
                        (t.total_in = t.total_out = e.total = 0),
                        (t.msg = ""),
                        e.wrap && (t.adler = 1 & e.wrap),
                        (e.mode = 1),
                        (e.last = 0),
                        (e.havedict = 0),
                        (e.dmax = 32768),
                        (e.head = null),
                        (e.hold = 0),
                        (e.bits = 0),
                        (e.lencode = e.lendyn = new i.Buf32(tt)),
                        (e.distcode = e.distdyn = new i.Buf32(et)),
                        (e.sane = 1),
                        (e.back = -1),
                        0)
                      : b;
                  }
                  function at(t) {
                    var e;
                    return t && t.state
                      ? (((e = t.state).wsize = 0),
                        (e.whave = 0),
                        (e.wnext = 0),
                        st(t))
                      : b;
                  }
                  function ut(t, e) {
                    var n, i;
                    return t && t.state
                      ? ((i = t.state),
                        e < 0
                          ? ((n = 0), (e = -e))
                          : ((n = 1 + (e >> 4)), e < 48 && (e &= 15)),
                        e && (e < 8 || e > 15)
                          ? b
                          : (null !== i.window &&
                              i.wbits !== e &&
                              (i.window = null),
                            (i.wrap = n),
                            (i.wbits = e),
                            at(t)))
                      : b;
                  }
                  function ct(t, e) {
                    var n, i;
                    return t
                      ? ((i = new ot()),
                        (t.state = i),
                        (i.window = null),
                        0 !== (n = ut(t, e)) && (t.state = null),
                        n)
                      : b;
                  }
                  function ft(t) {
                    return ct(t, it);
                  }
                  var lt = !0,
                    dt,
                    ht;
                  function _t(t) {
                    if (lt) {
                      var e;
                      for (
                        dt = new i.Buf32(512), ht = new i.Buf32(32), e = 0;
                        e < 144;
                      )
                        t.lens[e++] = 8;
                      for (; e < 256; ) t.lens[e++] = 9;
                      for (; e < 280; ) t.lens[e++] = 7;
                      for (; e < 288; ) t.lens[e++] = 8;
                      for (
                        a(1, t.lens, 0, 288, dt, 0, t.work, { bits: 9 }), e = 0;
                        e < 32;
                      )
                        t.lens[e++] = 5;
                      (a(2, t.lens, 0, 32, ht, 0, t.work, { bits: 5 }),
                        (lt = !1));
                    }
                    ((t.lencode = dt),
                      (t.lenbits = 9),
                      (t.distcode = ht),
                      (t.distbits = 5));
                  }
                  function pt(t, e, n, r) {
                    var o,
                      s = t.state;
                    return (
                      null === s.window &&
                        ((s.wsize = 1 << s.wbits),
                        (s.wnext = 0),
                        (s.whave = 0),
                        (s.window = new i.Buf8(s.wsize))),
                      r >= s.wsize
                        ? (i.arraySet(s.window, e, n - s.wsize, s.wsize, 0),
                          (s.wnext = 0),
                          (s.whave = s.wsize))
                        : ((o = s.wsize - s.wnext) > r && (o = r),
                          i.arraySet(s.window, e, n - r, o, s.wnext),
                          (r -= o)
                            ? (i.arraySet(s.window, e, n - r, r, 0),
                              (s.wnext = r),
                              (s.whave = s.wsize))
                            : ((s.wnext += o),
                              s.wnext === s.wsize && (s.wnext = 0),
                              s.whave < s.wsize && (s.whave += o))),
                      0
                    );
                  }
                  function vt(t, e) {
                    var n,
                      u,
                      c,
                      f,
                      l,
                      d,
                      h,
                      _,
                      p,
                      v,
                      y,
                      k,
                      $,
                      C,
                      S = 0,
                      E,
                      x,
                      P,
                      A,
                      O,
                      tt,
                      et,
                      nt,
                      it = new i.Buf8(4),
                      ot,
                      st,
                      at = [
                        16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2,
                        14, 1, 15,
                      ];
                    if (
                      !t ||
                      !t.state ||
                      !t.output ||
                      (!t.input && 0 !== t.avail_in)
                    )
                      return b;
                    ((n = t.state).mode === L && (n.mode = B),
                      (l = t.next_out),
                      (c = t.output),
                      (h = t.avail_out),
                      (f = t.next_in),
                      (u = t.input),
                      (d = t.avail_in),
                      (_ = n.hold),
                      (p = n.bits),
                      (v = d),
                      (y = h),
                      (nt = 0));
                    t: for (;;)
                      switch (n.mode) {
                        case 1:
                          if (0 === n.wrap) {
                            n.mode = B;
                            break;
                          }
                          for (; p < 16; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          if (2 & n.wrap && 35615 === _) {
                            ((n.check = 0),
                              (it[0] = 255 & _),
                              (it[1] = (_ >>> 8) & 255),
                              (n.check = o(n.check, it, 2, 0)),
                              (_ = 0),
                              (p = 0),
                              (n.mode = 2));
                            break;
                          }
                          if (
                            ((n.flags = 0),
                            n.head && (n.head.done = !1),
                            !(1 & n.wrap) || (((255 & _) << 8) + (_ >> 8)) % 31)
                          ) {
                            ((t.msg = "incorrect header check"), (n.mode = X));
                            break;
                          }
                          if (8 != (15 & _)) {
                            ((t.msg = "unknown compression method"),
                              (n.mode = X));
                            break;
                          }
                          if (
                            ((p -= 4),
                            (et = 8 + (15 & (_ >>>= 4))),
                            0 === n.wbits)
                          )
                            n.wbits = et;
                          else if (et > n.wbits) {
                            ((t.msg = "invalid window size"), (n.mode = X));
                            break;
                          }
                          ((n.dmax = 1 << et),
                            (t.adler = n.check = 1),
                            (n.mode = 512 & _ ? F : L),
                            (_ = 0),
                            (p = 0));
                          break;
                        case 2:
                          for (; p < 16; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          if (((n.flags = _), 8 != (255 & n.flags))) {
                            ((t.msg = "unknown compression method"),
                              (n.mode = X));
                            break;
                          }
                          if (57344 & n.flags) {
                            ((t.msg = "unknown header flags set"),
                              (n.mode = X));
                            break;
                          }
                          (n.head && (n.head.text = (_ >> 8) & 1),
                            512 & n.flags &&
                              ((it[0] = 255 & _),
                              (it[1] = (_ >>> 8) & 255),
                              (n.check = o(n.check, it, 2, 0))),
                            (_ = 0),
                            (p = 0),
                            (n.mode = 3));
                        case 3:
                          for (; p < 32; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          (n.head && (n.head.time = _),
                            512 & n.flags &&
                              ((it[0] = 255 & _),
                              (it[1] = (_ >>> 8) & 255),
                              (it[2] = (_ >>> 16) & 255),
                              (it[3] = (_ >>> 24) & 255),
                              (n.check = o(n.check, it, 4, 0))),
                            (_ = 0),
                            (p = 0),
                            (n.mode = 4));
                        case 4:
                          for (; p < 16; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          (n.head &&
                            ((n.head.xflags = 255 & _), (n.head.os = _ >> 8)),
                            512 & n.flags &&
                              ((it[0] = 255 & _),
                              (it[1] = (_ >>> 8) & 255),
                              (n.check = o(n.check, it, 2, 0))),
                            (_ = 0),
                            (p = 0),
                            (n.mode = 5));
                        case 5:
                          if (1024 & n.flags) {
                            for (; p < 16; ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            ((n.length = _),
                              n.head && (n.head.extra_len = _),
                              512 & n.flags &&
                                ((it[0] = 255 & _),
                                (it[1] = (_ >>> 8) & 255),
                                (n.check = o(n.check, it, 2, 0))),
                              (_ = 0),
                              (p = 0));
                          } else n.head && (n.head.extra = null);
                          n.mode = 6;
                        case 6:
                          if (
                            1024 & n.flags &&
                            ((k = n.length) > d && (k = d),
                            k &&
                              (n.head &&
                                ((et = n.head.extra_len - n.length),
                                n.head.extra ||
                                  (n.head.extra = new Array(n.head.extra_len)),
                                i.arraySet(n.head.extra, u, f, k, et)),
                              512 & n.flags && (n.check = o(n.check, u, k, f)),
                              (d -= k),
                              (f += k),
                              (n.length -= k)),
                            n.length)
                          )
                            break t;
                          ((n.length = 0), (n.mode = 7));
                        case 7:
                          if (2048 & n.flags) {
                            if (0 === d) break t;
                            k = 0;
                            do {
                              ((et = u[f + k++]),
                                n.head &&
                                  et &&
                                  n.length < 65536 &&
                                  (n.head.name += String.fromCharCode(et)));
                            } while (et && k < d);
                            if (
                              (512 & n.flags && (n.check = o(n.check, u, k, f)),
                              (d -= k),
                              (f += k),
                              et)
                            )
                              break t;
                          } else n.head && (n.head.name = null);
                          ((n.length = 0), (n.mode = 8));
                        case 8:
                          if (4096 & n.flags) {
                            if (0 === d) break t;
                            k = 0;
                            do {
                              ((et = u[f + k++]),
                                n.head &&
                                  et &&
                                  n.length < 65536 &&
                                  (n.head.comment += String.fromCharCode(et)));
                            } while (et && k < d);
                            if (
                              (512 & n.flags && (n.check = o(n.check, u, k, f)),
                              (d -= k),
                              (f += k),
                              et)
                            )
                              break t;
                          } else n.head && (n.head.comment = null);
                          n.mode = 9;
                        case 9:
                          if (512 & n.flags) {
                            for (; p < 16; ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            if (_ !== (65535 & n.check)) {
                              ((t.msg = "header crc mismatch"), (n.mode = X));
                              break;
                            }
                            ((_ = 0), (p = 0));
                          }
                          (n.head &&
                            ((n.head.hcrc = (n.flags >> 9) & 1),
                            (n.head.done = !0)),
                            (t.adler = n.check = 0),
                            (n.mode = L));
                          break;
                        case F:
                          for (; p < 32; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          ((t.adler = n.check = rt(_)),
                            (_ = 0),
                            (p = 0),
                            (n.mode = I));
                        case I:
                          if (0 === n.havedict)
                            return (
                              (t.next_out = l),
                              (t.avail_out = h),
                              (t.next_in = f),
                              (t.avail_in = d),
                              (n.hold = _),
                              (n.bits = p),
                              2
                            );
                          ((t.adler = n.check = 1), (n.mode = L));
                        case L:
                          if (5 === e || 6 === e) break t;
                        case B:
                          if (n.last) {
                            ((_ >>>= 7 & p), (p -= 7 & p), (n.mode = J));
                            break;
                          }
                          for (; p < 3; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          switch (
                            ((n.last = 1 & _), (p -= 1), 3 & (_ >>>= 1))
                          ) {
                            case 0:
                              n.mode = j;
                              break;
                            case 1:
                              if ((_t(n), (n.mode = R), 6 === e)) {
                                ((_ >>>= 2), (p -= 2));
                                break t;
                              }
                              break;
                            case 2:
                              n.mode = D;
                              break;
                            case 3:
                              ((t.msg = "invalid block type"), (n.mode = X));
                          }
                          ((_ >>>= 2), (p -= 2));
                          break;
                        case j:
                          for (_ >>>= 7 & p, p -= 7 & p; p < 32; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          if ((65535 & _) != ((_ >>> 16) ^ 65535)) {
                            ((t.msg = "invalid stored block lengths"),
                              (n.mode = X));
                            break;
                          }
                          if (
                            ((n.length = 65535 & _),
                            (_ = 0),
                            (p = 0),
                            (n.mode = M),
                            6 === e)
                          )
                            break t;
                        case M:
                          n.mode = T;
                        case T:
                          if ((k = n.length)) {
                            if ((k > d && (k = d), k > h && (k = h), 0 === k))
                              break t;
                            (i.arraySet(c, u, f, k, l),
                              (d -= k),
                              (f += k),
                              (h -= k),
                              (l += k),
                              (n.length -= k));
                            break;
                          }
                          n.mode = L;
                          break;
                        case D:
                          for (; p < 14; ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          if (
                            ((n.nlen = 257 + (31 & _)),
                            (_ >>>= 5),
                            (p -= 5),
                            (n.ndist = 1 + (31 & _)),
                            (_ >>>= 5),
                            (p -= 5),
                            (n.ncode = 4 + (15 & _)),
                            (_ >>>= 4),
                            (p -= 4),
                            n.nlen > 286 || n.ndist > 30)
                          ) {
                            ((t.msg = "too many length or distance symbols"),
                              (n.mode = X));
                            break;
                          }
                          ((n.have = 0), (n.mode = U));
                        case U:
                          for (; n.have < n.ncode; ) {
                            for (; p < 3; ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            ((n.lens[at[n.have++]] = 7 & _),
                              (_ >>>= 3),
                              (p -= 3));
                          }
                          for (; n.have < 19; ) n.lens[at[n.have++]] = 0;
                          if (
                            ((n.lencode = n.lendyn),
                            (n.lenbits = 7),
                            (ot = { bits: n.lenbits }),
                            (nt = a(
                              0,
                              n.lens,
                              0,
                              19,
                              n.lencode,
                              0,
                              n.work,
                              ot,
                            )),
                            (n.lenbits = ot.bits),
                            nt)
                          ) {
                            ((t.msg = "invalid code lengths set"),
                              (n.mode = X));
                            break;
                          }
                          ((n.have = 0), (n.mode = z));
                        case z:
                          for (; n.have < n.nlen + n.ndist; ) {
                            for (
                              ;
                              (x =
                                ((S = n.lencode[_ & ((1 << n.lenbits) - 1)]) >>>
                                  16) &
                                255),
                                (P = 65535 & S),
                                !((E = S >>> 24) <= p);
                            ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            if (P < 16)
                              ((_ >>>= E), (p -= E), (n.lens[n.have++] = P));
                            else {
                              if (16 === P) {
                                for (st = E + 2; p < st; ) {
                                  if (0 === d) break t;
                                  (d--, (_ += u[f++] << p), (p += 8));
                                }
                                if (((_ >>>= E), (p -= E), 0 === n.have)) {
                                  ((t.msg = "invalid bit length repeat"),
                                    (n.mode = X));
                                  break;
                                }
                                ((et = n.lens[n.have - 1]),
                                  (k = 3 + (3 & _)),
                                  (_ >>>= 2),
                                  (p -= 2));
                              } else if (17 === P) {
                                for (st = E + 3; p < st; ) {
                                  if (0 === d) break t;
                                  (d--, (_ += u[f++] << p), (p += 8));
                                }
                                ((p -= E),
                                  (et = 0),
                                  (k = 3 + (7 & (_ >>>= E))),
                                  (_ >>>= 3),
                                  (p -= 3));
                              } else {
                                for (st = E + 7; p < st; ) {
                                  if (0 === d) break t;
                                  (d--, (_ += u[f++] << p), (p += 8));
                                }
                                ((p -= E),
                                  (et = 0),
                                  (k = 11 + (127 & (_ >>>= E))),
                                  (_ >>>= 7),
                                  (p -= 7));
                              }
                              if (n.have + k > n.nlen + n.ndist) {
                                ((t.msg = "invalid bit length repeat"),
                                  (n.mode = X));
                                break;
                              }
                              for (; k--; ) n.lens[n.have++] = et;
                            }
                          }
                          if (n.mode === X) break;
                          if (0 === n.lens[256]) {
                            ((t.msg = "invalid code -- missing end-of-block"),
                              (n.mode = X));
                            break;
                          }
                          if (
                            ((n.lenbits = 9),
                            (ot = { bits: n.lenbits }),
                            (nt = a(
                              1,
                              n.lens,
                              0,
                              n.nlen,
                              n.lencode,
                              0,
                              n.work,
                              ot,
                            )),
                            (n.lenbits = ot.bits),
                            nt)
                          ) {
                            ((t.msg = "invalid literal/lengths set"),
                              (n.mode = X));
                            break;
                          }
                          if (
                            ((n.distbits = 6),
                            (n.distcode = n.distdyn),
                            (ot = { bits: n.distbits }),
                            (nt = a(
                              2,
                              n.lens,
                              n.nlen,
                              n.ndist,
                              n.distcode,
                              0,
                              n.work,
                              ot,
                            )),
                            (n.distbits = ot.bits),
                            nt)
                          ) {
                            ((t.msg = "invalid distances set"), (n.mode = X));
                            break;
                          }
                          if (((n.mode = R), 6 === e)) break t;
                        case R:
                          n.mode = N;
                        case N:
                          if (d >= 6 && h >= 258) {
                            ((t.next_out = l),
                              (t.avail_out = h),
                              (t.next_in = f),
                              (t.avail_in = d),
                              (n.hold = _),
                              (n.bits = p),
                              s(t, y),
                              (l = t.next_out),
                              (c = t.output),
                              (h = t.avail_out),
                              (f = t.next_in),
                              (u = t.input),
                              (d = t.avail_in),
                              (_ = n.hold),
                              (p = n.bits),
                              n.mode === L && (n.back = -1));
                            break;
                          }
                          for (
                            n.back = 0;
                            (x =
                              ((S = n.lencode[_ & ((1 << n.lenbits) - 1)]) >>>
                                16) &
                              255),
                              (P = 65535 & S),
                              !((E = S >>> 24) <= p);
                          ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          if (x && !(240 & x)) {
                            for (
                              A = E, O = x, tt = P;
                              (x =
                                ((S =
                                  n.lencode[
                                    tt + ((_ & ((1 << (A + O)) - 1)) >> A)
                                  ]) >>>
                                  16) &
                                255),
                                (P = 65535 & S),
                                !(A + (E = S >>> 24) <= p);
                            ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            ((_ >>>= A), (p -= A), (n.back += A));
                          }
                          if (
                            ((_ >>>= E),
                            (p -= E),
                            (n.back += E),
                            (n.length = P),
                            0 === x)
                          ) {
                            n.mode = V;
                            break;
                          }
                          if (32 & x) {
                            ((n.back = -1), (n.mode = L));
                            break;
                          }
                          if (64 & x) {
                            ((t.msg = "invalid literal/length code"),
                              (n.mode = X));
                            break;
                          }
                          ((n.extra = 15 & x), (n.mode = Z));
                        case Z:
                          if (n.extra) {
                            for (st = n.extra; p < st; ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            ((n.length += _ & ((1 << n.extra) - 1)),
                              (_ >>>= n.extra),
                              (p -= n.extra),
                              (n.back += n.extra));
                          }
                          ((n.was = n.length), (n.mode = W));
                        case W:
                          for (
                            ;
                            (x =
                              ((S = n.distcode[_ & ((1 << n.distbits) - 1)]) >>>
                                16) &
                              255),
                              (P = 65535 & S),
                              !((E = S >>> 24) <= p);
                          ) {
                            if (0 === d) break t;
                            (d--, (_ += u[f++] << p), (p += 8));
                          }
                          if (!(240 & x)) {
                            for (
                              A = E, O = x, tt = P;
                              (x =
                                ((S =
                                  n.distcode[
                                    tt + ((_ & ((1 << (A + O)) - 1)) >> A)
                                  ]) >>>
                                  16) &
                                255),
                                (P = 65535 & S),
                                !(A + (E = S >>> 24) <= p);
                            ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            ((_ >>>= A), (p -= A), (n.back += A));
                          }
                          if (((_ >>>= E), (p -= E), (n.back += E), 64 & x)) {
                            ((t.msg = "invalid distance code"), (n.mode = X));
                            break;
                          }
                          ((n.offset = P), (n.extra = 15 & x), (n.mode = H));
                        case H:
                          if (n.extra) {
                            for (st = n.extra; p < st; ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            ((n.offset += _ & ((1 << n.extra) - 1)),
                              (_ >>>= n.extra),
                              (p -= n.extra),
                              (n.back += n.extra));
                          }
                          if (n.offset > n.dmax) {
                            ((t.msg = "invalid distance too far back"),
                              (n.mode = X));
                            break;
                          }
                          n.mode = G;
                        case G:
                          if (0 === h) break t;
                          if (((k = y - h), n.offset > k)) {
                            if ((k = n.offset - k) > n.whave && n.sane) {
                              ((t.msg = "invalid distance too far back"),
                                (n.mode = X));
                              break;
                            }
                            (k > n.wnext
                              ? ((k -= n.wnext), ($ = n.wsize - k))
                              : ($ = n.wnext - k),
                              k > n.length && (k = n.length),
                              (C = n.window));
                          } else ((C = c), ($ = l - n.offset), (k = n.length));
                          (k > h && (k = h), (h -= k), (n.length -= k));
                          do {
                            c[l++] = C[$++];
                          } while (--k);
                          0 === n.length && (n.mode = N);
                          break;
                        case V:
                          if (0 === h) break t;
                          ((c[l++] = n.length), h--, (n.mode = N));
                          break;
                        case J:
                          if (n.wrap) {
                            for (; p < 32; ) {
                              if (0 === d) break t;
                              (d--, (_ |= u[f++] << p), (p += 8));
                            }
                            if (
                              ((y -= h),
                              (t.total_out += y),
                              (n.total += y),
                              y &&
                                (t.adler = n.check =
                                  n.flags
                                    ? o(n.check, c, y, l - y)
                                    : r(n.check, c, y, l - y)),
                              (y = h),
                              (n.flags ? _ : rt(_)) !== n.check)
                            ) {
                              ((t.msg = "incorrect data check"), (n.mode = X));
                              break;
                            }
                            ((_ = 0), (p = 0));
                          }
                          n.mode = q;
                        case q:
                          if (n.wrap && n.flags) {
                            for (; p < 32; ) {
                              if (0 === d) break t;
                              (d--, (_ += u[f++] << p), (p += 8));
                            }
                            if (_ !== (4294967295 & n.total)) {
                              ((t.msg = "incorrect length check"),
                                (n.mode = X));
                              break;
                            }
                            ((_ = 0), (p = 0));
                          }
                          n.mode = K;
                        case K:
                          nt = 1;
                          break t;
                        case X:
                          nt = m;
                          break t;
                        case Y:
                          return w;
                        case Q:
                        default:
                          return b;
                      }
                    return (
                      (t.next_out = l),
                      (t.avail_out = h),
                      (t.next_in = f),
                      (t.avail_in = d),
                      (n.hold = _),
                      (n.bits = p),
                      (n.wsize ||
                        (y !== t.avail_out &&
                          n.mode < X &&
                          (n.mode < J || 4 !== e))) &&
                      pt(t, t.output, t.next_out, y - t.avail_out)
                        ? ((n.mode = Y), w)
                        : ((v -= t.avail_in),
                          (y -= t.avail_out),
                          (t.total_in += v),
                          (t.total_out += y),
                          (n.total += y),
                          n.wrap &&
                            y &&
                            (t.adler = n.check =
                              n.flags
                                ? o(n.check, c, y, t.next_out - y)
                                : r(n.check, c, y, t.next_out - y)),
                          (t.data_type =
                            n.bits +
                            (n.last ? 64 : 0) +
                            (n.mode === L ? 128 : 0) +
                            (n.mode === R || n.mode === M ? 256 : 0)),
                          ((0 === v && 0 === y) || 4 === e) &&
                            0 === nt &&
                            (nt = g),
                          nt)
                    );
                  }
                  function bt(t) {
                    if (!t || !t.state) return b;
                    var e = t.state;
                    return (e.window && (e.window = null), (t.state = null), 0);
                  }
                  function mt(t, e) {
                    var n;
                    return t && t.state && 2 & (n = t.state).wrap
                      ? ((n.head = e), (e.done = !1), 0)
                      : b;
                  }
                  function wt(t, e) {
                    var n = e.length,
                      i,
                      o,
                      s;
                    return t && t.state
                      ? 0 !== (i = t.state).wrap && i.mode !== I
                        ? b
                        : i.mode === I && (o = r((o = 1), e, n, 0)) !== i.check
                          ? m
                          : (s = pt(t, e, n, n))
                            ? ((i.mode = Y), w)
                            : ((i.havedict = 1), 0)
                      : b;
                  }
                  ((n.inflateReset = at),
                    (n.inflateReset2 = ut),
                    (n.inflateResetKeep = st),
                    (n.inflateInit = ft),
                    (n.inflateInit2 = ct),
                    (n.inflate = vt),
                    (n.inflateEnd = bt),
                    (n.inflateGetHeader = mt),
                    (n.inflateSetDictionary = wt),
                    (n.inflateInfo = "pako inflate (from Nodeca project)"));
                },
                {
                  "../utils/common": 62,
                  "./adler32": 64,
                  "./crc32": 66,
                  "./inffast": 69,
                  "./inftrees": 71,
                },
              ],
              71: [
                function (t, e, n) {
                  var i = t("../utils/common"),
                    r = 15,
                    o = 852,
                    s = 592,
                    a = 0,
                    u = 1,
                    c = 2,
                    f = [
                      3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31,
                      35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258,
                      0, 0,
                    ],
                    l = [
                      16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18,
                      18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21,
                      16, 72, 78,
                    ],
                    d = [
                      1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193,
                      257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145,
                      8193, 12289, 16385, 24577, 0, 0,
                    ],
                    h = [
                      16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21,
                      22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28,
                      29, 29, 64, 64,
                    ];
                  e.exports = function t(e, n, a, u, c, _, p, v) {
                    var b = v.bits,
                      m = 0,
                      w = 0,
                      g = 0,
                      y = 0,
                      k = 0,
                      $ = 0,
                      C = 0,
                      S = 0,
                      E = 0,
                      x = 0,
                      P,
                      A,
                      O,
                      F,
                      I,
                      L = null,
                      B = 0,
                      j,
                      M = new i.Buf16(16),
                      T = new i.Buf16(16),
                      D = null,
                      U = 0,
                      z,
                      R,
                      N;
                    for (m = 0; m <= r; m++) M[m] = 0;
                    for (w = 0; w < u; w++) M[n[a + w]]++;
                    for (k = b, y = r; y >= 1 && 0 === M[y]; y--);
                    if ((k > y && (k = y), 0 === y))
                      return (
                        (c[_++] = 20971520),
                        (c[_++] = 20971520),
                        (v.bits = 1),
                        0
                      );
                    for (g = 1; g < y && 0 === M[g]; g++);
                    for (k < g && (k = g), S = 1, m = 1; m <= r; m++)
                      if (((S <<= 1), (S -= M[m]) < 0)) return -1;
                    if (S > 0 && (0 === e || 1 !== y)) return -1;
                    for (T[1] = 0, m = 1; m < r; m++) T[m + 1] = T[m] + M[m];
                    for (w = 0; w < u; w++)
                      0 !== n[a + w] && (p[T[n[a + w]]++] = w);
                    if (
                      (0 === e
                        ? ((L = D = p), (j = 19))
                        : 1 === e
                          ? ((L = f),
                            (B -= 257),
                            (D = l),
                            (U -= 257),
                            (j = 256))
                          : ((L = d), (D = h), (j = -1)),
                      (x = 0),
                      (w = 0),
                      (m = g),
                      (I = _),
                      ($ = k),
                      (C = 0),
                      (O = -1),
                      (F = (E = 1 << k) - 1),
                      (1 === e && E > o) || (2 === e && E > s))
                    )
                      return 1;
                    for (var Z = 0; ; ) {
                      (Z++,
                        (z = m - C),
                        p[w] < j
                          ? ((R = 0), (N = p[w]))
                          : p[w] > j
                            ? ((R = D[U + p[w]]), (N = L[B + p[w]]))
                            : ((R = 96), (N = 0)),
                        (P = 1 << (m - C)),
                        (g = A = 1 << $));
                      do {
                        c[I + (x >> C) + (A -= P)] = (z << 24) | (R << 16) | N;
                      } while (0 !== A);
                      for (P = 1 << (m - 1); x & P; ) P >>= 1;
                      if (
                        (0 !== P ? ((x &= P - 1), (x += P)) : (x = 0),
                        w++,
                        0 == --M[m])
                      ) {
                        if (m === y) break;
                        m = n[a + p[w]];
                      }
                      if (m > k && (x & F) !== O) {
                        for (
                          0 === C && (C = k), I += g, S = 1 << ($ = m - C);
                          $ + C < y && !((S -= M[$ + C]) <= 0);
                        )
                          ($++, (S <<= 1));
                        if (
                          ((E += 1 << $),
                          (1 === e && E > o) || (2 === e && E > s))
                        )
                          return 1;
                        c[(O = x & F)] = (k << 24) | ($ << 16) | (I - _);
                      }
                    }
                    return (
                      0 !== x && (c[I + x] = ((m - C) << 24) | (64 << 16)),
                      (v.bits = k),
                      0
                    );
                  };
                },
                { "../utils/common": 62 },
              ],
              72: [
                function (t, e, n) {
                  e.exports = {
                    2: "need dictionary",
                    1: "stream end",
                    0: "",
                    "-1": "file error",
                    "-2": "stream error",
                    "-3": "data error",
                    "-4": "insufficient memory",
                    "-5": "buffer error",
                    "-6": "incompatible version",
                  };
                },
                {},
              ],
              73: [
                function (t, e, n) {
                  var i = t("../utils/common"),
                    r = 4,
                    o = 0,
                    s = 1,
                    a = 2;
                  function u(t) {
                    for (var e = t.length; --e >= 0; ) t[e] = 0;
                  }
                  var c = 0,
                    f = 1,
                    l = 2,
                    d = 3,
                    h = 258,
                    _ = 29,
                    p = 256,
                    v = 286,
                    b = 30,
                    m = 19,
                    w = 573,
                    g = 15,
                    y = 16,
                    k = 7,
                    $ = 256,
                    C = 16,
                    S = 17,
                    E = 18,
                    x = [
                      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3,
                      3, 4, 4, 4, 4, 5, 5, 5, 5, 0,
                    ],
                    P = [
                      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8,
                      8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13,
                    ],
                    A = [
                      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7,
                    ],
                    O = [
                      16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14,
                      1, 15,
                    ],
                    F = 512,
                    I = new Array(576);
                  u(I);
                  var L = new Array(60);
                  u(L);
                  var B = new Array(F);
                  u(B);
                  var j = new Array(256);
                  u(j);
                  var M = new Array(_);
                  u(M);
                  var T = new Array(b),
                    D,
                    U,
                    z;
                  function R(t, e, n, i, r) {
                    ((this.static_tree = t),
                      (this.extra_bits = e),
                      (this.extra_base = n),
                      (this.elems = i),
                      (this.max_length = r),
                      (this.has_stree = t && t.length));
                  }
                  function N(t, e) {
                    ((this.dyn_tree = t),
                      (this.max_code = 0),
                      (this.stat_desc = e));
                  }
                  function Z(t) {
                    return t < 256 ? B[t] : B[256 + (t >>> 7)];
                  }
                  function W(t, e) {
                    ((t.pending_buf[t.pending++] = 255 & e),
                      (t.pending_buf[t.pending++] = (e >>> 8) & 255));
                  }
                  function H(t, e, n) {
                    t.bi_valid > y - n
                      ? ((t.bi_buf |= (e << t.bi_valid) & 65535),
                        W(t, t.bi_buf),
                        (t.bi_buf = e >> (y - t.bi_valid)),
                        (t.bi_valid += n - y))
                      : ((t.bi_buf |= (e << t.bi_valid) & 65535),
                        (t.bi_valid += n));
                  }
                  function G(t, e, n) {
                    H(t, n[2 * e], n[2 * e + 1]);
                  }
                  function V(t, e) {
                    var n = 0;
                    do {
                      ((n |= 1 & t), (t >>>= 1), (n <<= 1));
                    } while (--e > 0);
                    return n >>> 1;
                  }
                  function J(t) {
                    16 === t.bi_valid
                      ? (W(t, t.bi_buf), (t.bi_buf = 0), (t.bi_valid = 0))
                      : t.bi_valid >= 8 &&
                        ((t.pending_buf[t.pending++] = 255 & t.bi_buf),
                        (t.bi_buf >>= 8),
                        (t.bi_valid -= 8));
                  }
                  function q(t, e) {
                    var n = e.dyn_tree,
                      i = e.max_code,
                      r = e.stat_desc.static_tree,
                      o = e.stat_desc.has_stree,
                      s = e.stat_desc.extra_bits,
                      a = e.stat_desc.extra_base,
                      u = e.stat_desc.max_length,
                      c,
                      f,
                      l,
                      d,
                      h,
                      _,
                      p = 0;
                    for (d = 0; d <= g; d++) t.bl_count[d] = 0;
                    for (
                      n[2 * t.heap[t.heap_max] + 1] = 0, c = t.heap_max + 1;
                      c < w;
                      c++
                    )
                      ((d = n[2 * n[2 * (f = t.heap[c]) + 1] + 1] + 1) > u &&
                        ((d = u), p++),
                        (n[2 * f + 1] = d),
                        f > i ||
                          (t.bl_count[d]++,
                          (h = 0),
                          f >= a && (h = s[f - a]),
                          (_ = n[2 * f]),
                          (t.opt_len += _ * (d + h)),
                          o && (t.static_len += _ * (r[2 * f + 1] + h))));
                    if (0 !== p) {
                      do {
                        for (d = u - 1; 0 === t.bl_count[d]; ) d--;
                        (t.bl_count[d]--,
                          (t.bl_count[d + 1] += 2),
                          t.bl_count[u]--,
                          (p -= 2));
                      } while (p > 0);
                      for (d = u; 0 !== d; d--)
                        for (f = t.bl_count[d]; 0 !== f; )
                          (l = t.heap[--c]) > i ||
                            (n[2 * l + 1] !== d &&
                              ((t.opt_len += (d - n[2 * l + 1]) * n[2 * l]),
                              (n[2 * l + 1] = d)),
                            f--);
                    }
                  }
                  function K(t, e, n) {
                    var i = new Array(16),
                      r = 0,
                      o,
                      s;
                    for (o = 1; o <= g; o++) i[o] = r = (r + n[o - 1]) << 1;
                    for (s = 0; s <= e; s++) {
                      var a = t[2 * s + 1];
                      0 !== a && (t[2 * s] = V(i[a]++, a));
                    }
                  }
                  function X() {
                    var t,
                      e,
                      n,
                      i,
                      r,
                      o = new Array(16);
                    for (n = 0, i = 0; i < 28; i++)
                      for (M[i] = n, t = 0; t < 1 << x[i]; t++) j[n++] = i;
                    for (j[n - 1] = i, r = 0, i = 0; i < 16; i++)
                      for (T[i] = r, t = 0; t < 1 << P[i]; t++) B[r++] = i;
                    for (r >>= 7; i < b; i++)
                      for (T[i] = r << 7, t = 0; t < 1 << (P[i] - 7); t++)
                        B[256 + r++] = i;
                    for (e = 0; e <= g; e++) o[e] = 0;
                    for (t = 0; t <= 143; ) ((I[2 * t + 1] = 8), t++, o[8]++);
                    for (; t <= 255; ) ((I[2 * t + 1] = 9), t++, o[9]++);
                    for (; t <= 279; ) ((I[2 * t + 1] = 7), t++, o[7]++);
                    for (; t <= 287; ) ((I[2 * t + 1] = 8), t++, o[8]++);
                    for (K(I, 287, o), t = 0; t < b; t++)
                      ((L[2 * t + 1] = 5), (L[2 * t] = V(t, 5)));
                    ((D = new R(I, x, 257, v, g)),
                      (U = new R(L, P, 0, b, g)),
                      (z = new R(new Array(0), A, 0, m, 7)));
                  }
                  function Y(t) {
                    var e;
                    for (e = 0; e < v; e++) t.dyn_ltree[2 * e] = 0;
                    for (e = 0; e < b; e++) t.dyn_dtree[2 * e] = 0;
                    for (e = 0; e < m; e++) t.bl_tree[2 * e] = 0;
                    ((t.dyn_ltree[512] = 1),
                      (t.opt_len = t.static_len = 0),
                      (t.last_lit = t.matches = 0));
                  }
                  function Q(t) {
                    (t.bi_valid > 8
                      ? W(t, t.bi_buf)
                      : t.bi_valid > 0 &&
                        (t.pending_buf[t.pending++] = t.bi_buf),
                      (t.bi_buf = 0),
                      (t.bi_valid = 0));
                  }
                  function tt(t, e, n, r) {
                    (Q(t),
                      r && (W(t, n), W(t, ~n)),
                      i.arraySet(t.pending_buf, t.window, e, n, t.pending),
                      (t.pending += n));
                  }
                  function et(t, e, n, i) {
                    var r = 2 * e,
                      o = 2 * n;
                    return t[r] < t[o] || (t[r] === t[o] && i[e] <= i[n]);
                  }
                  function nt(t, e, n) {
                    for (
                      var i = t.heap[n], r = n << 1;
                      r <= t.heap_len &&
                      (r < t.heap_len &&
                        et(e, t.heap[r + 1], t.heap[r], t.depth) &&
                        r++,
                      !et(e, i, t.heap[r], t.depth));
                    )
                      ((t.heap[n] = t.heap[r]), (n = r), (r <<= 1));
                    t.heap[n] = i;
                  }
                  function it(t, e, n) {
                    var i,
                      r,
                      o = 0,
                      s,
                      a;
                    if (0 !== t.last_lit)
                      do {
                        ((i =
                          (t.pending_buf[t.d_buf + 2 * o] << 8) |
                          t.pending_buf[t.d_buf + 2 * o + 1]),
                          (r = t.pending_buf[t.l_buf + o]),
                          o++,
                          0 === i
                            ? G(t, r, e)
                            : (G(t, (s = j[r]) + p + 1, e),
                              0 !== (a = x[s]) && H(t, (r -= M[s]), a),
                              G(t, (s = Z(--i)), n),
                              0 !== (a = P[s]) && H(t, (i -= T[s]), a)));
                      } while (o < t.last_lit);
                    G(t, $, e);
                  }
                  function rt(t, e) {
                    var n = e.dyn_tree,
                      i = e.stat_desc.static_tree,
                      r = e.stat_desc.has_stree,
                      o = e.stat_desc.elems,
                      s,
                      a,
                      u = -1,
                      c;
                    for (t.heap_len = 0, t.heap_max = w, s = 0; s < o; s++)
                      0 !== n[2 * s]
                        ? ((t.heap[++t.heap_len] = u = s), (t.depth[s] = 0))
                        : (n[2 * s + 1] = 0);
                    for (; t.heap_len < 2; )
                      ((n[2 * (c = t.heap[++t.heap_len] = u < 2 ? ++u : 0)] =
                        1),
                        (t.depth[c] = 0),
                        t.opt_len--,
                        r && (t.static_len -= i[2 * c + 1]));
                    for (e.max_code = u, s = t.heap_len >> 1; s >= 1; s--)
                      nt(t, n, s);
                    c = o;
                    do {
                      ((s = t.heap[1]),
                        (t.heap[1] = t.heap[t.heap_len--]),
                        nt(t, n, 1),
                        (a = t.heap[1]),
                        (t.heap[--t.heap_max] = s),
                        (t.heap[--t.heap_max] = a),
                        (n[2 * c] = n[2 * s] + n[2 * a]),
                        (t.depth[c] =
                          (t.depth[s] >= t.depth[a] ? t.depth[s] : t.depth[a]) +
                          1),
                        (n[2 * s + 1] = n[2 * a + 1] = c),
                        (t.heap[1] = c++),
                        nt(t, n, 1));
                    } while (t.heap_len >= 2);
                    ((t.heap[--t.heap_max] = t.heap[1]),
                      q(t, e),
                      K(n, u, t.bl_count));
                  }
                  function ot(t, e, n) {
                    var i,
                      r = -1,
                      o,
                      s = e[1],
                      a = 0,
                      u = 7,
                      c = 4;
                    for (
                      0 === s && ((u = 138), (c = 3)),
                        e[2 * (n + 1) + 1] = 65535,
                        i = 0;
                      i <= n;
                      i++
                    )
                      ((o = s),
                        (s = e[2 * (i + 1) + 1]),
                        (++a < u && o === s) ||
                          (a < c
                            ? (t.bl_tree[2 * o] += a)
                            : 0 !== o
                              ? (o !== r && t.bl_tree[2 * o]++, t.bl_tree[32]++)
                              : a <= 10
                                ? t.bl_tree[34]++
                                : t.bl_tree[36]++,
                          (a = 0),
                          (r = o),
                          0 === s
                            ? ((u = 138), (c = 3))
                            : o === s
                              ? ((u = 6), (c = 3))
                              : ((u = 7), (c = 4))));
                  }
                  function st(t, e, n) {
                    var i,
                      r = -1,
                      o,
                      s = e[1],
                      a = 0,
                      u = 7,
                      c = 4;
                    for (0 === s && ((u = 138), (c = 3)), i = 0; i <= n; i++)
                      if (
                        ((o = s),
                        (s = e[2 * (i + 1) + 1]),
                        !(++a < u && o === s))
                      ) {
                        if (a < c)
                          do {
                            G(t, o, t.bl_tree);
                          } while (0 != --a);
                        else
                          0 !== o
                            ? (o !== r && (G(t, o, t.bl_tree), a--),
                              G(t, C, t.bl_tree),
                              H(t, a - 3, 2))
                            : a <= 10
                              ? (G(t, S, t.bl_tree), H(t, a - 3, 3))
                              : (G(t, E, t.bl_tree), H(t, a - 11, 7));
                        ((a = 0),
                          (r = o),
                          0 === s
                            ? ((u = 138), (c = 3))
                            : o === s
                              ? ((u = 6), (c = 3))
                              : ((u = 7), (c = 4)));
                      }
                  }
                  function at(t) {
                    var e;
                    for (
                      ot(t, t.dyn_ltree, t.l_desc.max_code),
                        ot(t, t.dyn_dtree, t.d_desc.max_code),
                        rt(t, t.bl_desc),
                        e = 18;
                      e >= 3 && 0 === t.bl_tree[2 * O[e] + 1];
                      e--
                    );
                    return ((t.opt_len += 3 * (e + 1) + 5 + 5 + 4), e);
                  }
                  function ut(t, e, n, i) {
                    var r;
                    for (
                      H(t, e - 257, 5), H(t, n - 1, 5), H(t, i - 4, 4), r = 0;
                      r < i;
                      r++
                    )
                      H(t, t.bl_tree[2 * O[r] + 1], 3);
                    (st(t, t.dyn_ltree, e - 1), st(t, t.dyn_dtree, n - 1));
                  }
                  function ct(t) {
                    var e = 4093624447,
                      n;
                    for (n = 0; n <= 31; n++, e >>>= 1)
                      if (1 & e && 0 !== t.dyn_ltree[2 * n]) return 0;
                    if (
                      0 !== t.dyn_ltree[18] ||
                      0 !== t.dyn_ltree[20] ||
                      0 !== t.dyn_ltree[26]
                    )
                      return 1;
                    for (n = 32; n < p; n++)
                      if (0 !== t.dyn_ltree[2 * n]) return 1;
                    return 0;
                  }
                  u(T);
                  var ft = !1;
                  function lt(t) {
                    (ft || (X(), (ft = !0)),
                      (t.l_desc = new N(t.dyn_ltree, D)),
                      (t.d_desc = new N(t.dyn_dtree, U)),
                      (t.bl_desc = new N(t.bl_tree, z)),
                      (t.bi_buf = 0),
                      (t.bi_valid = 0),
                      Y(t));
                  }
                  function dt(t, e, n, i) {
                    (H(t, 0 + (i ? 1 : 0), 3), tt(t, e, n, !0));
                  }
                  function ht(t) {
                    (H(t, 2, 3), G(t, $, I), J(t));
                  }
                  function _t(t, e, n, i) {
                    var r,
                      o,
                      s = 0;
                    (t.level > 0
                      ? (2 === t.strm.data_type && (t.strm.data_type = ct(t)),
                        rt(t, t.l_desc),
                        rt(t, t.d_desc),
                        (s = at(t)),
                        (r = (t.opt_len + 3 + 7) >>> 3),
                        (o = (t.static_len + 3 + 7) >>> 3) <= r && (r = o))
                      : (r = o = n + 5),
                      n + 4 <= r && -1 !== e
                        ? dt(t, e, n, i)
                        : 4 === t.strategy || o === r
                          ? (H(t, 2 + (i ? 1 : 0), 3), it(t, I, L))
                          : (H(t, 4 + (i ? 1 : 0), 3),
                            ut(
                              t,
                              t.l_desc.max_code + 1,
                              t.d_desc.max_code + 1,
                              s + 1,
                            ),
                            it(t, t.dyn_ltree, t.dyn_dtree)),
                      Y(t),
                      i && Q(t));
                  }
                  function pt(t, e, n) {
                    return (
                      (t.pending_buf[t.d_buf + 2 * t.last_lit] =
                        (e >>> 8) & 255),
                      (t.pending_buf[t.d_buf + 2 * t.last_lit + 1] = 255 & e),
                      (t.pending_buf[t.l_buf + t.last_lit] = 255 & n),
                      t.last_lit++,
                      0 === e
                        ? t.dyn_ltree[2 * n]++
                        : (t.matches++,
                          e--,
                          t.dyn_ltree[2 * (j[n] + p + 1)]++,
                          t.dyn_dtree[2 * Z(e)]++),
                      t.last_lit === t.lit_bufsize - 1
                    );
                  }
                  ((n._tr_init = lt),
                    (n._tr_stored_block = dt),
                    (n._tr_flush_block = _t),
                    (n._tr_tally = pt),
                    (n._tr_align = ht));
                },
                { "../utils/common": 62 },
              ],
              74: [
                function (t, e, n) {
                  function i() {
                    ((this.input = null),
                      (this.next_in = 0),
                      (this.avail_in = 0),
                      (this.total_in = 0),
                      (this.output = null),
                      (this.next_out = 0),
                      (this.avail_out = 0),
                      (this.total_out = 0),
                      (this.msg = ""),
                      (this.state = null),
                      (this.data_type = 2),
                      (this.adler = 0));
                  }
                  e.exports = i;
                },
                {},
              ],
            },
            {},
            [10],
          )(10);
        });
      },
      function (t) {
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
                i = t.URL || t.webkitURL || t,
                r = e.createElementNS("http://www.w3.org/1999/xhtml", "a"),
                o = !t.externalHost && "download" in r,
                s = function (n) {
                  var i = e.createEvent("MouseEvents");
                  (i.initMouseEvent(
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
                    n.dispatchEvent(i));
                },
                a = t.webkitRequestFileSystem,
                u = t.requestFileSystem || a || t.mozRequestFileSystem,
                c = function (e) {
                  (t.setImmediate || t.setTimeout)(function () {
                    throw e;
                  }, 0);
                },
                f = "application/octet-stream",
                l = 0,
                d = [],
                h = function () {
                  for (var t = d.length; t--; ) {
                    var e = d[t];
                    "string" == typeof e ? i.revokeObjectURL(e) : e.remove();
                  }
                  d.length = 0;
                },
                _ = function (t, e, n) {
                  for (var i = (e = [].concat(e)).length; i--; ) {
                    var r = t["on" + e[i]];
                    if ("function" == typeof r)
                      try {
                        r.call(t, n || t);
                      } catch (t) {
                        c(t);
                      }
                  }
                },
                p = function (i, s) {
                  var c = this,
                    h = i.type,
                    p = !1,
                    v,
                    b,
                    m = function () {
                      var t = n().createObjectURL(i);
                      return (d.push(t), t);
                    },
                    w = function () {
                      _(c, "writestart progress write writeend".split(" "));
                    },
                    g = function () {
                      ((!p && v) || (v = m(i)),
                        b ? (b.location.href = v) : window.open(v, "_blank"),
                        (c.readyState = c.DONE),
                        w());
                    },
                    y = function (t) {
                      return function () {
                        if (c.readyState !== c.DONE)
                          return t.apply(this, arguments);
                      };
                    },
                    k = { create: !0, exclusive: !1 },
                    $;
                  if (((c.readyState = c.INIT), s || (s = "download"), o)) {
                    ((v = m(i)),
                      (e = t.document),
                      ((r = e.createElementNS(
                        "http://www.w3.org/1999/xhtml",
                        "a",
                      )).href = v),
                      (r.download = s));
                    var C = e.createEvent("MouseEvents");
                    return (
                      C.initMouseEvent(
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
                      r.dispatchEvent(C),
                      (c.readyState = c.DONE),
                      void w()
                    );
                  }
                  (t.chrome &&
                    h &&
                    h !== f &&
                    (($ = i.slice || i.webkitSlice),
                    (i = $.call(i, 0, i.size, f)),
                    (p = !0)),
                    a && "download" !== s && (s += ".download"),
                    (h === f || a) && (b = t),
                    u
                      ? ((l += i.size),
                        u(
                          t.TEMPORARY,
                          l,
                          y(function (t) {
                            t.root.getDirectory(
                              "saved",
                              k,
                              y(function (t) {
                                var e = function () {
                                  t.getFile(
                                    s,
                                    k,
                                    y(function (t) {
                                      t.createWriter(
                                        y(function (e) {
                                          ((e.onwriteend = function (e) {
                                            ((b.location.href = t.toURL()),
                                              d.push(t),
                                              (c.readyState = c.DONE),
                                              _(c, "writeend", e));
                                          }),
                                            (e.onerror = function () {
                                              var t = e.error;
                                              t.code !== t.ABORT_ERR && g();
                                            }),
                                            "writestart progress write abort"
                                              .split(" ")
                                              .forEach(function (t) {
                                                e["on" + t] = c["on" + t];
                                              }),
                                            e.write(i),
                                            (c.abort = function () {
                                              (e.abort(),
                                                (c.readyState = c.DONE));
                                            }),
                                            (c.readyState = c.WRITING));
                                        }),
                                        g,
                                      );
                                    }),
                                    g,
                                  );
                                };
                                t.getFile(
                                  s,
                                  { create: !1 },
                                  y(function (t) {
                                    (t.remove(), e());
                                  }),
                                  y(function (t) {
                                    t.code === t.NOT_FOUND_ERR ? e() : g();
                                  }),
                                );
                              }),
                              g,
                            );
                          }),
                          g,
                        ))
                      : g());
                },
                v = p.prototype,
                b = function (t, e) {
                  return new p(t, e);
                };
              return (
                (v.abort = function () {
                  var t = this;
                  ((t.readyState = t.DONE), _(t, "abort"));
                }),
                (v.readyState = v.INIT = 0),
                (v.WRITING = 1),
                (v.DONE = 2),
                (v.error =
                  v.onwritestart =
                  v.onprogress =
                  v.onwrite =
                  v.onabort =
                  v.onerror =
                  v.onwriteend =
                    null),
                t.addEventListener("unload", h, !1),
                (b.unload = function () {
                  (h(), t.removeEventListener("unload", h, !1));
                }),
                b
              );
            }
          })(
            ("undefined" != typeof self && self) ||
              ("undefined" != typeof window && window) ||
              this.content,
          );
        t.exports = e;
      },
      (t) => {
        t.exports = (function () {
          let t = null,
            e = null;
          return {
            At: function () {
              return (
                (t !== document.location.pathname ||
                  e !== document.location.hash) &&
                ((t = document.location.pathname),
                (e = document.location.hash),
                !0)
              );
            },
            Ot: function () {
              return /@[^\/]+\/?$/.test(window.location.pathname);
            },
            Ft: function () {
              return /@[^\/]+(\/video\/\d+)?\/?$/.test(
                window.location.pathname,
              );
            },
            It: function () {
              return (
                /search\/?/.test(window.location.pathname) &&
                /q=\/?/.test(window.location.search)
              );
            },
            Lt: function () {
              return /video\/\d+\/?/.test(window.location.pathname);
            },
            Bt: function () {
              return /photo\/\d+\/?/.test(window.location.pathname);
            },
            jt: function () {
              return window.location.href.includes("tiktok.com/place/");
            },
            Mt: function () {
              return /explore\/?/.test(window.location.pathname);
            },
            Tt: function () {
              return window.top !== window.self;
            },
            Dt: function () {
              return /^\/tag\/.+/.test(window.location.pathname);
            },
            Ut: function () {
              return /^\/music\/.+/.test(window.location.pathname);
            },
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          function t(t) {
            if (null == t) return null;
            if ("IMG" !== t.tagName) {
              let e;
              t = (
                t.currentStyle || window.getComputedStyle(t, !1)
              ).backgroundImage
                .replace("url(", "")
                .replace(")", "")
                .replace('"', "")
                .replace("'", "");
            } else "IMG" === t.tagName && (t = t.src);
            return 0 !== t.indexOf("http") ? null : t;
          }
          return {
            zt: function (e) {
              let n = null,
                i = e.querySelectorAll('img, [style*="background-image"]'),
                r = null;
              for (let t = 0; i[t]; t++)
                i[t].clientWidth &&
                  (!r ||
                    r.clientWidth < i[t].clientWidth ||
                    r.clientHeight < i[t].clientHeight) &&
                  (r = i[t]);
              return (r && (n = r), t(n));
            },
          };
        })();
      },
      (t) => {
        t.exports = (function () {
          return { in_process: !1 };
        })();
      },
    ],
    e = {};
  function n(i) {
    var r = e[i];
    if (void 0 !== r) return r.exports;
    var o = (e[i] = { exports: {} });
    return (t[i].call(o.exports, o, o.exports, n), o.exports);
  }
  ((() => {
    n.n = (t) => {
      var e = t && t.__esModule ? () => t.default : () => t;
      return (n.d(e, { a: e }), e);
    };
  })(),
    (() => {
      n.d = (t, e) => {
        for (var i in e)
          n.o(e, i) &&
            !n.o(t, i) &&
            Object.defineProperty(t, i, { enumerable: !0, get: e[i] });
      };
    })(),
    (() => {
      n.g = (function () {
        if ("object" == typeof globalThis) return globalThis;
        try {
          return this || new Function("return this")();
        } catch (t) {
          if ("object" == typeof window) return window;
        }
      })();
    })(),
    (() => {
      n.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e);
    })(),
    (() => {
      var t = n(6),
        e = n.n(t),
        i = n(7),
        r = n.n(i),
        o = n(8),
        s = n.n(o),
        a = n(2),
        u = n.n(a);
      let c = null,
        f = null;
      function l() {
        return `\n\t\n<div class="ttbd_title" data-type="Base">\n\t<img src="${chrome.runtime.getURL("assets/images/logo.png")}" alt="">\n</div>\n<div class="ttbd_modal_content">\n<div class="ttbd_form">\n<div class="ttbd_row">\n\t<label for="ttbd_select_type_count">\n\t\t<span class="img_ttbd_type ttbd_type_count"></span>\n\t\t<input type="radio" name="ttbd_select_type" value="count" id="ttbd_select_type_count" >\n\t\t ${chrome.i18n.getMessage("modal_last")}\n\t\n\t\t<span class="ttbd_right-icon">\n\t\t\t<svg class="ttbd_icon-arrow" width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 1L16 7M16 7L10 13M16 7H1" stroke="#1C3EFF" stroke-width="2" stroke-linecap="round"/></svg>\t\t\t\n\t\t\t<svg class="ttbd_icon-angel" width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L7 7L1 13" stroke="#CFD6FF" stroke-width="2" stroke-linecap="round"/></svg>\n\t\t\t<img class="ttbd_loading" src="${chrome.runtime.getURL("assets/images/preloader-user.svg")}" alt="">\t\n\t\t</span>\n\t</label>\n</div>\n\n<div class="ttbd_row">\n\t<label for="ttbd_select_type_time">\n\t\t<span class="img_ttbd_type ttbd_type_time"></span>\n\t\t<input type="radio" name="ttbd_select_type" value="time" id="ttbd_select_type_time">\n\t\t\n\t\t${chrome.i18n.getMessage("modal_date")}\n\t\t<span class="ttbd_right-icon">\n\t\t\t<svg class="ttbd_icon-arrow" width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 1L16 7M16 7L10 13M16 7H1" stroke="#1C3EFF" stroke-width="2" stroke-linecap="round"/></svg>\t\t\t\n\t\t\t<svg class="ttbd_icon-angel" width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L7 7L1 13" stroke="#CFD6FF" stroke-width="2" stroke-linecap="round"/></svg>\n\t\t\t<img class="ttbd_loading" src="${chrome.runtime.getURL("assets/images/preloader-user.svg")}" alt="">\t\n\t\t</span>\n\t</label>\n</div>\n<div class="ttbd_row">\n\t<label for="ttbd_select_type_marked">\n\t\t<span class="img_ttbd_type ttbd_type_marked"></span>\n\t\t<input type="radio" name="ttbd_select_type" value="marked" id="ttbd_select_type_marked">\n\t\t${chrome.i18n.getMessage("modal_marked")}\n\t\t<input type="hidden" value="" name="ttbd_marked" data-input="marked">\n\t\t<span class="ttbd_right-icon">\n\t\t\t<svg class="ttbd_icon-arrow" width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 1L16 7M16 7L10 13M16 7H1" stroke="#1C3EFF" stroke-width="2" stroke-linecap="round"/></svg>\t\t\t\n\t\t\t<svg class="ttbd_icon-angel" width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L7 7L1 13" stroke="#CFD6FF" stroke-width="2" stroke-linecap="round"/></svg>\n\t\t\t<img class="ttbd_loading" src="${chrome.runtime.getURL("assets/images/preloader-user.svg")}" alt="">\t\n\t\t</span>\n\t</label>\n</div>\n</div>\n</div>\n\t`;
      }
      function d(t) {
        return `\n<div class="ttbd_title" data-type="PreParsing">\n\t<button class="ttbd_back" data-page="base" ></button>\n\t${chrome.i18n.getMessage("modal_searching")}\n</div>\n<div class="ttbd_modal_content">\n<div class="ttbd_form">\n<div class="ttbd_row center">\n\t<img src="${chrome.runtime.getURL("assets/images/preloader-user.svg")}" alt="">\n</div>\n<div class="ttbd_row center">\n\t <span class="preParsingCount">${t}</span> ${chrome.i18n.getMessage("videos_found")}.\n</div>\n<div class="ttbd_row">\n\t<div class="desc">${chrome.i18n.getMessage("modal_searching_desc")}</div>\n</div>\n<div class="ttbd_row center">\n\t<div class="ttbd_buttons">\n\t\t<button class="preParsingStop">${chrome.i18n.getMessage("modal_searching_stop")}</button>\n\t</div>\n</div>\n</div>\n</div>\n\t`;
      }
      function h(t, e) {
        return (
          (t = t > 0 ? t : 0),
          `\n<div class="ttbd_title" data-type="Count">\n\t<button class="ttbd_back" data-page="base" ></button>\n\t${chrome.i18n.getMessage("modal_last_enter")}\n</div>\n\t\n<div class="ttbd_modal_content">\n\t<div class="ttbd_form">\n\t<div class="ttbd_row ">\n\t\t<img src="${chrome.runtime.getURL("assets/images/icon/ui-count.svg")}"> ${t} ${chrome.i18n.getMessage(e)}\n\t\t\n\t</div>\n\t\n\t<div class="ttbd_row center black">\n\t\t\t${chrome.i18n.getMessage("download_last")}\n\t\t\t<input type="number" value="${t}" name="ttbd_countLimit" data-input="count" min="1" max="${t}">\n\t\t\t${chrome.i18n.getMessage("videos")}\n\t\t</div>\n\t\t${v()}\n\t</div>\n</div>\n\t`
        );
      }
      function _(t, e) {
        let n = new Date().toISOString().split("T")[0],
          i = `\n<div class="ttbd_title" data-type="Date">\n\t<button class="ttbd_back" data-page="base"></button>\n\t${chrome.i18n.getMessage("modal_date_choose")}\n</div>\n\t\n<div class="ttbd_modal_content">\n\t<div class="ttbd_form">`;
        return (
          e &&
            (i += `\n\t\t<div class="ttbd_row" data-count="${e}">\n\t\t\t<img src="${chrome.runtime.getURL("assets/images/icon/ui-count.svg")}"> \n\t\t\t${e} ${chrome.i18n.getMessage("modal_date_available")}\n\t\t</div>`),
          (i += `\n\t\t<div class="ttbd_row">\n\t\t\t<img src="${chrome.runtime.getURL("assets/images/icon/ui-date.svg")}"> \n\t\t\t<span class="selected"><span class="count">${e || 0}</span> ${chrome.i18n.getMessage("video_selected")}</span>\n\t\t</div>\n\t\t<div class="ttbd_row flex black">\n\t\t\t${chrome.i18n.getMessage("download_from")}\n\t\t\t<input type="date" value="${t}" name="ttbd_dateFrom"\n\t\t\t \tdata-input="time" min="${t}" max="${n}">\n\t\t\t${chrome.i18n.getMessage("to")}\n\t\t\t<input type="date" value="${n}" name="ttbd_dateTo" \n\t\t\t\tdata-input="time" min="${t}" max="${n}">\n\t\t\n\t\t\t<div class="ttbd_date_popover">\n\t\t\t\t<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_4734_5057)"><path d="M8 0C3.57841 0 0 3.578 0 8C0 12.4215 3.578 16 8 16C12.4216 16 16 12.422 16 8C16 3.57847 12.422 0 8 0ZM8 14.8837C4.20431 14.8837 1.11628 11.7957 1.11628 8C1.11628 4.20428 4.20431 1.11628 8 1.11628C11.7957 1.11628 14.8837 4.20428 14.8837 8C14.8837 11.7957 11.7957 14.8837 8 14.8837Z" fill="#CFD6FF"/><path d="M8.0003 6.6687C7.52642 6.6687 7.18945 6.86883 7.18945 7.16367V11.1757C7.18945 11.4285 7.52642 11.6812 8.0003 11.6812C8.45311 11.6812 8.82164 11.4285 8.82164 11.1757V7.16361C8.82164 6.86879 8.45311 6.6687 8.0003 6.6687Z" fill="#CFD6FF"/><path d="M8.00019 4.19409C7.51578 4.19409 7.13672 4.54159 7.13672 4.94175C7.13672 5.34194 7.51581 5.69997 8.00019 5.69997C8.47406 5.69997 8.85319 5.34194 8.85319 4.94175C8.85319 4.54159 8.47403 4.19409 8.00019 4.19409Z" fill="#CFD6FF"/></g><defs><clipPath id="clip0_4734_5057"><rect width="16" height="16" fill="white"/></clipPath></defs></svg>\n\t\t\t\t<span>${chrome.i18n.getMessage("modal_date_note")}</span></div>\n\t\t\t</div>\n\t\t\n\t\t${v()}\n\t</div>\n</div>\n\t`),
          i
        );
      }
      function p() {
        return `\n<div class="ttbd_title" data-type="Marked">\n\t<button class="ttbd_back" data-page="base"></button>\n\t${chrome.i18n.getMessage("modal_marked_title")}\n</div>\n\t\n<div class="ttbd_modal_content">\n\t<div class="ttbd_form">\n\t\n\t\t<div class="ttbd_row">\n\t\t\t<img src="${chrome.runtime.getURL("assets/images/icon/ui-count.svg")}">\n\t\t\t ${chrome.i18n.getMessage("modal_marked_desc")}\n\t\t</div>\n\t\t<div class="ttbd_row marked_sub">\n\t\t\t<img src="${chrome.runtime.getURL("assets/images/icon/ui-marked.svg")}"> <span class="marked_count">0</span> videos marked.\n\t\t\t<button class="marked_clear">${chrome.i18n.getMessage("unmarked_all")}</button>\n\t\t</div>\n\t\t\t\t\t\n\t\n\t\t${v()}\n\t</div>\n</div>\n\t`;
      }
      function v() {
        return `\n\t<div class="ttbd_buttons">\n\t\t<button> \n\t\t\t${chrome.i18n.getMessage("download")}\n\t\t\t<span class="msg"></span>\n\t\t</button>\n\t</div>`;
      }
      const b = {
        Rt: null,
        checkboxModule: null,
        bulkButtonModule: null,
        Nt: { postCount: 0, firstPost: 0 },
        Zt: null,
        Wt: function (t) {
          let e = this;
          if (document.querySelector(".ttbd_modal_user.markedHide"))
            return (
              c || (c = document.querySelector(".ttbd_modal_user")),
              c.classList.remove("markedHide"),
              void (
                (c.querySelector('[data-type="Count"]') ||
                  c.querySelector('[data-type="Date"]')) &&
                (c.innerHTML = l())
              )
            );
          (c && document.querySelector(".ttbd_modal_user")) ||
            (e.Ht(),
            (c = document.createElement("div")),
            c.classList.add("ttbd_modal_user"),
            (c.innerHTML = l()),
            (f = c.querySelector(".ttbd_allCount-counter")),
            document.body.appendChild(c),
            this.Gt(),
            this.Vt(t.markedClear),
            (this.Zt = "base"),
            c.addEventListener("click", function (n) {
              if (n.target.closest("label") || "LABEL" === n.target.TAG) {
                let i,
                  r = (
                    "LABEL" === n.target.TAG
                      ? n.target
                      : n.target.closest("label")
                  ).querySelector("input:checked");
                r &&
                  (e.Jt(r.value, t), n.preventDefault(), n.stopPropagation());
              }
            }));
        },
        qt(t) {
          (c.classList.add("disabled"),
            c
              .querySelector('label[for*="' + t + '"]')
              .classList.add("loading"));
        },
        Kt() {
          c.classList.remove("disabled");
        },
        Jt(t, e = {}) {
          let n = this,
            i,
            r;
          this.Zt = t;
          let o = {
            parseType: n.Xt(),
            order: n.Yt(),
            _url: window.location.href,
            username: window.location.pathname
              .split("/")
              .pop()
              .replace("@", ""),
          };
          switch (
            ((o.parseType === n?.params?.parseType &&
              o.order === n?.params?.order &&
              o._url === n?.params?._url) ||
              this.Qt(),
            (n.params = o),
            t)
          ) {
            case "count":
              (n.qt(t),
                (i = n.Nt.postCount
                  ? () => Promise.resolve({ count: n.Nt.postCount })
                  : e.countHandler),
                Promise.all([
                  i(n.params, n.process),
                  new Promise((t) => setTimeout(t, 500)),
                ])
                  .then((t) => {
                    let i = t[0],
                      r = i?.count;
                    (n.Kt(),
                      (c.innerHTML = h(r, "now_available")),
                      (n.Nt.postCount = r),
                      n.te(e),
                      chrome.runtime.sendMessage(
                        { action: "isBulkInProcess" },
                        (t) => t && n.ee(),
                      ));
                  })
                  .catch((t) => {}));
              break;
            case "time":
              (n.qt(t),
                (r = n.Nt.firstPost
                  ? () => Promise.resolve(n.Nt.firstPost)
                  : e.dateHandler));
              let o = [r(n.params, n.process)];
              (n.params.parseType === u().j &&
                o.push(e.countHandler(n.params, n.process)),
                Promise.all(o).then((t) => {
                  let i = t[0],
                    r = t[1],
                    o = r?.count;
                  ((o = o || i.count),
                    (n.Nt.firstPost = i),
                    (n.Nt.postCount = o),
                    setTimeout(() => {
                      (n.Kt(),
                        (c.innerHTML = _(i.formattedDateFrom, o)),
                        n.ne(e),
                        chrome.runtime.sendMessage(
                          { action: "isBulkInProcess" },
                          (t) => t && n.ee(),
                        ));
                    }, 300));
                }));
              break;
            case "marked":
              ((c.innerHTML = p()),
                e.markedHandler(),
                n.ie(),
                n.re(e),
                chrome.runtime.sendMessage(
                  { action: "isBulkInProcess" },
                  (t) => t && n.ee(),
                ));
              break;
            default:
          }
        },
        process(t) {
          let e = this;
          c &&
            (c && !c.querySelector(".preParsingStop")
              ? (c.classList.remove("disabled"),
                (c.innerHTML = d(t)),
                c
                  .querySelectorAll(".preParsingStop, .ttbd_back")
                  .forEach((t) => {
                    t.addEventListener("click", () => {
                      e.oe = !0;
                    });
                  }))
              : (c.querySelector(".preParsingCount").innerHTML = t));
        },
        se: function (t) {
          f && (f.textContent = t);
        },
        te: function (t) {
          let e = this;
          c &&
            c.querySelectorAll(".ttbd_buttons button").forEach(function (n) {
              n.addEventListener("click", function (n) {
                let i = {};
                ((i.count = c.querySelector('[name="ttbd_countLimit"]').value),
                  c
                    .querySelectorAll(".ttbd_buttons button[disabled]")
                    .forEach(function (t) {
                      t.removeAttribute("disabled");
                    }),
                  (i.parseType = e.Xt()),
                  (i.order = e.Yt()),
                  (i.type = "zip"),
                  e.Ht(),
                  t.parseStartCallback(i));
              });
            });
        },
        ne: function (t) {
          let e = this;
          c &&
            (c.querySelectorAll("input").forEach(function (t) {
              t.addEventListener("change", (t) => {
                let e = c.querySelector('input[name="ttbd_dateFrom"]').min,
                  n = c.querySelector('input[name="ttbd_dateTo"]').max;
                const i = Math.abs(new Date(e) - new Date(n)),
                  r = Math.ceil(i / 864e5);
                let o = c.querySelector('input[name="ttbd_dateFrom"]').value,
                  s = c.querySelector('input[name="ttbd_dateTo"]').value;
                const a = Math.abs(new Date(o) - new Date(s)),
                  u = Math.ceil(a / 864e5),
                  f = c.querySelector(".ttbd_row[data-count]").dataset.count;
                c.querySelector(".count").innerHTML =
                  " " + Math.round((f * u) / r);
              });
            }),
            c.querySelectorAll(".ttbd_buttons button").forEach(function (n) {
              n.addEventListener("click", function (n) {
                let i = {},
                  r = c.querySelector('[name="ttbd_dateFrom"]').value,
                  o = c.querySelector('[name="ttbd_dateTo"]').value,
                  a = s().vt(r),
                  u = s().vt(o) + 86400;
                ((i.time = { from: a, to: u }),
                  (i.type = "zip"),
                  (i.parseType = e.Xt()),
                  (i.order = e.Yt()),
                  e.Ht(),
                  t.parseStartCallback(i));
              });
            }));
        },
        re: function (t) {
          let e = this;
          c &&
            (c.querySelectorAll(".ttbd_buttons button").forEach(function (n) {
              n.addEventListener("click", function (n) {
                let i = {};
                ((i.markedList = t.checkboxModule.listId),
                  (i.type = "zip"),
                  (i.parseType = e.Xt()),
                  (i.order = e.Yt()),
                  e.Ht(),
                  t.checkboxModule.Ht(),
                  t.parseStartCallback(i));
              });
            }),
            c
              .querySelector(".marked_sub .marked_clear")
              .addEventListener("click", (e) => {
                t.checkboxModule.ae();
              }),
            document
              .querySelectorAll('[class*=FeedTabWrapper] [role="tab"]')
              .forEach((e) => {
                e.addEventListener("click", () => {
                  t.checkboxModule.ae();
                });
              }));
        },
        Xt() {
          let t = document.querySelector(
              '[class*="DivVideoFeedTab"] [aria-selected="true"]',
            ).dataset.e2e,
            e = document.querySelector(
              '[class*="DivVideoFeedTab"] [aria-selected="true"]',
            ).className;
          return (!t && e.includes("Favorite") && (t = u().T), t);
        },
        Yt() {
          let t = ["latest", "popular", "oldest"];
          if (!document.querySelector('[class*="SegmentedControl"]'))
            return null;
          let e = document
              .querySelector('[class*="SegmentedControl"] [data-active="true"]')
              .closest('div[class*="SegmentedControl"]'),
            n = Array.from(e.children),
            i = e.querySelector('button[data-active="true"]'),
            r;
          return t[n.indexOf(i)];
        },
        Gt() {
          let t = this;
          (document
            .querySelector("body")
            .addEventListener("click", function (e) {
              e.target.closest(".ttbd_modal_user") ||
                e.target.classList.contains("ttbd_modal_user") ||
                t.Ht();
            }),
            window.addEventListener("popstate", (e) => {
              t.Ht();
            }));
        },
        Vt(t) {
          c.addEventListener("click", function (e) {
            (e.target.closest(".ttbd_back") ||
              e.target.classList.contains("ttbd_back")) &&
              (e.preventDefault(),
              e.stopPropagation(),
              t(),
              (c.innerHTML = l()));
          });
        },
        ie(t) {
          let e = this;
          (c.classList.add("markedHide"),
            t || (t = document.querySelector(".ttbd_user_download")),
            t.addEventListener("click", (n) => {
              (n.preventDefault(), n.stopPropagation(), e.ue(t));
            }));
        },
        ue(t) {
          if (!c) return;
          c.classList.remove("markedHide");
          let e = this;
          t.removeEventListener("click", (t) => {
            this.ue(e);
          });
        },
        Ht: function () {
          c && c.classList.add("markedHide");
        },
        ut() {
          c && (c.remove(), (c = null), (f = null), (this.Zt = "base"));
        },
        ee() {
          let t = c.querySelector(".ttbd_buttons");
          (t.classList.add("disabled"),
            (t.querySelector(".msg").innerText = chrome.i18n.getMessage(
              "wait_download_in_another_tab",
            )),
            t.querySelector(".msg").classList.add("show"));
        },
        ce() {
          let t = c.querySelector(".ttbd_buttons");
          (t.classList.remove("disabled"),
            (t.querySelector(".msg").innerText = ""),
            t.querySelector(".msg").classList.remove("show"));
        },
        Qt() {
          this.Nt = { postCount: 0, firstPost: 0 };
        },
      };
      var m = n(9),
        w = n.n(m),
        g = n(10),
        y = n.n(g),
        k =
          k ||
          (function (t, e) {
            var n = {},
              i = (n.lib = {}),
              r = (i.Base = (function () {
                function t() {}
                return {
                  extend: function (e) {
                    t.prototype = this;
                    var n = new t();
                    return (
                      e && n.mixIn(e),
                      (n.hasOwnProperty("init") && this.init !== n.init) ||
                        (n.init = function () {
                          n.$super.init.apply(this, arguments);
                        }),
                      (n.init.prototype = n),
                      (n.$super = this),
                      n
                    );
                  },
                  create: function () {
                    var t = this.extend();
                    return (t.init.apply(t, arguments), t);
                  },
                  init: function () {},
                  mixIn: function (t) {
                    for (var e in t) t.hasOwnProperty(e) && (this[e] = t[e]);
                    t.hasOwnProperty("toString") &&
                      (this.toString = t.toString);
                  },
                  clone: function () {
                    return this.init.prototype.extend(this);
                  },
                };
              })()),
              o = (i.WordArray = r.extend({
                init: function (t, e) {
                  ((t = this.words = t || []),
                    (this.sigBytes = null != e ? e : 4 * t.length));
                },
                toString: function (t) {
                  return (t || a).stringify(this);
                },
                concat: function (t) {
                  var e = this.words,
                    n = t.words,
                    i = this.sigBytes,
                    r = t.sigBytes;
                  if ((this.clamp(), i % 4))
                    for (var o = 0; o < r; o++) {
                      var s = (n[o >>> 2] >>> (24 - (o % 4) * 8)) & 255;
                      e[(i + o) >>> 2] |= s << (24 - ((i + o) % 4) * 8);
                    }
                  else if (n.length > 65535)
                    for (o = 0; o < r; o += 4) e[(i + o) >>> 2] = n[o >>> 2];
                  else e.push.apply(e, n);
                  return ((this.sigBytes += r), this);
                },
                clamp: function () {
                  var e = this.words,
                    n = this.sigBytes;
                  ((e[n >>> 2] &= 4294967295 << (32 - (n % 4) * 8)),
                    (e.length = t.ceil(n / 4)));
                },
                clone: function () {
                  var t = r.clone.call(this);
                  return ((t.words = this.words.slice(0)), t);
                },
                random: function (e) {
                  for (
                    var n,
                      i = [],
                      r = function (e) {
                        var n = 987654321,
                          i = 4294967295;
                        return function () {
                          var r =
                            (((n = (36969 * (65535 & n) + (n >> 16)) & i) <<
                              16) +
                              (e = (18e3 * (65535 & e) + (e >> 16)) & i)) &
                            i;
                          return (
                            (r /= 4294967296),
                            (r += 0.5) * (t.random() > 0.5 ? 1 : -1)
                          );
                        };
                      },
                      s = 0;
                    s < e;
                    s += 4
                  ) {
                    var a = r(4294967296 * (n || t.random()));
                    ((n = 987654071 * a()), i.push((4294967296 * a()) | 0));
                  }
                  return new o.init(i, e);
                },
              })),
              s = (n.enc = {}),
              a = (s.Hex = {
                stringify: function (t) {
                  for (
                    var e = t.words, n = t.sigBytes, i = [], r = 0;
                    r < n;
                    r++
                  ) {
                    var o = (e[r >>> 2] >>> (24 - (r % 4) * 8)) & 255;
                    (i.push((o >>> 4).toString(16)),
                      i.push((15 & o).toString(16)));
                  }
                  return i.join("");
                },
                parse: function (t) {
                  for (var e = t.length, n = [], i = 0; i < e; i += 2)
                    n[i >>> 3] |=
                      parseInt(t.substr(i, 2), 16) << (24 - (i % 8) * 4);
                  return new o.init(n, e / 2);
                },
              }),
              u = (s.Latin1 = {
                stringify: function (t) {
                  for (
                    var e = t.words, n = t.sigBytes, i = [], r = 0;
                    r < n;
                    r++
                  ) {
                    var o = (e[r >>> 2] >>> (24 - (r % 4) * 8)) & 255;
                    i.push(String.fromCharCode(o));
                  }
                  return i.join("");
                },
                parse: function (t) {
                  for (var e = t.length, n = [], i = 0; i < e; i++)
                    n[i >>> 2] |= (255 & t.charCodeAt(i)) << (24 - (i % 4) * 8);
                  return new o.init(n, e);
                },
              }),
              c = (s.Utf8 = {
                stringify: function (t) {
                  try {
                    return decodeURIComponent(escape(u.stringify(t)));
                  } catch (t) {
                    throw new Error("Malformed UTF-8 data");
                  }
                },
                parse: function (t) {
                  return u.parse(unescape(encodeURIComponent(t)));
                },
              }),
              f = (i.BufferedBlockAlgorithm = r.extend({
                reset: function () {
                  ((this._data = new o.init()), (this._nDataBytes = 0));
                },
                _append: function (t) {
                  ("string" == typeof t && (t = c.parse(t)),
                    this._data.concat(t),
                    (this._nDataBytes += t.sigBytes));
                },
                _process: function (e) {
                  var n = this._data,
                    i = n.words,
                    r = n.sigBytes,
                    s = this.blockSize,
                    a = r / (4 * s),
                    u =
                      (a = e
                        ? t.ceil(a)
                        : t.max((0 | a) - this._minBufferSize, 0)) * s,
                    c = t.min(4 * u, r);
                  if (u) {
                    for (var f = 0; f < u; f += s) this._doProcessBlock(i, f);
                    var l = i.splice(0, u);
                    n.sigBytes -= c;
                  }
                  return new o.init(l, c);
                },
                clone: function () {
                  var t = r.clone.call(this);
                  return ((t._data = this._data.clone()), t);
                },
                _minBufferSize: 0,
              })),
              l =
                ((i.Hasher = f.extend({
                  cfg: r.extend(),
                  init: function (t) {
                    ((this.cfg = this.cfg.extend(t)), this.reset());
                  },
                  reset: function () {
                    (f.reset.call(this), this._doReset());
                  },
                  update: function (t) {
                    return (this._append(t), this._process(), this);
                  },
                  finalize: function (t) {
                    return (t && this._append(t), this._doFinalize());
                  },
                  blockSize: 16,
                  _createHelper: function (t) {
                    return function (e, n) {
                      return new t.init(n).finalize(e);
                    };
                  },
                  _createHmacHelper: function (t) {
                    return function (e, n) {
                      return new l.HMAC.init(t, n).finalize(e);
                    };
                  },
                })),
                (n.algo = {}));
            return n;
          })(Math);
      (!(function () {
        var t = k,
          e = t.lib.WordArray;
        t.enc.Base64 = {
          stringify: function (t) {
            var e = t.words,
              n = t.sigBytes,
              i = this._map;
            t.clamp();
            for (var r = [], o = 0; o < n; o += 3)
              for (
                var s =
                    (((e[o >>> 2] >>> (24 - (o % 4) * 8)) & 255) << 16) |
                    (((e[(o + 1) >>> 2] >>> (24 - ((o + 1) % 4) * 8)) & 255) <<
                      8) |
                    ((e[(o + 2) >>> 2] >>> (24 - ((o + 2) % 4) * 8)) & 255),
                  a = 0;
                a < 4 && o + 0.75 * a < n;
                a++
              )
                r.push(i.charAt((s >>> (6 * (3 - a))) & 63));
            var u = i.charAt(64);
            if (u) for (; r.length % 4; ) r.push(u);
            return r.join("");
          },
          parse: function (t) {
            var n = t.length,
              i = this._map,
              r = this._reverseMap;
            if (!r) {
              r = this._reverseMap = [];
              for (var o = 0; o < i.length; o++) r[i.charCodeAt(o)] = o;
            }
            var s = i.charAt(64);
            if (s) {
              var a = t.indexOf(s);
              -1 !== a && (n = a);
            }
            return (function (t, n, i) {
              for (var r = [], o = 0, s = 0; s < n; s++)
                if (s % 4) {
                  var a = i[t.charCodeAt(s - 1)] << ((s % 4) * 2),
                    u = i[t.charCodeAt(s)] >>> (6 - (s % 4) * 2);
                  ((r[o >>> 2] |= (a | u) << (24 - (o % 4) * 8)), o++);
                }
              return e.create(r, o);
            })(t, n, r);
          },
          _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
        };
      })(),
        k.lib.Cipher ||
          (function (t) {
            var e = k,
              n = e.lib,
              i = n.Base,
              r = n.WordArray,
              o = n.BufferedBlockAlgorithm,
              s = e.enc,
              a = (s.Utf8, s.Base64),
              u = e.algo.EvpKDF,
              c = (n.Cipher = o.extend({
                cfg: i.extend(),
                createEncryptor: function (t, e) {
                  return this.create(this._ENC_XFORM_MODE, t, e);
                },
                createDecryptor: function (t, e) {
                  return this.create(this._DEC_XFORM_MODE, t, e);
                },
                init: function (t, e, n) {
                  ((this.cfg = this.cfg.extend(n)),
                    (this._xformMode = t),
                    (this._key = e),
                    this.reset());
                },
                reset: function () {
                  (o.reset.call(this), this._doReset());
                },
                process: function (t) {
                  return (this._append(t), this._process());
                },
                finalize: function (t) {
                  return (t && this._append(t), this._doFinalize());
                },
                keySize: 4,
                ivSize: 4,
                _ENC_XFORM_MODE: 1,
                _DEC_XFORM_MODE: 2,
                _createHelper: (function () {
                  function t(t) {
                    return "string" == typeof t ? m : v;
                  }
                  return function (e) {
                    return {
                      encrypt: function (n, i, r) {
                        return t(i).encrypt(e, n, i, r);
                      },
                      decrypt: function (n, i, r) {
                        return t(i).decrypt(e, n, i, r);
                      },
                    };
                  };
                })(),
              })),
              f =
                ((n.StreamCipher = c.extend({
                  _doFinalize: function () {
                    return this._process(!0);
                  },
                  blockSize: 1,
                })),
                (e.mode = {})),
              l = (n.BlockCipherMode = i.extend({
                createEncryptor: function (t, e) {
                  return this.Encryptor.create(t, e);
                },
                createDecryptor: function (t, e) {
                  return this.Decryptor.create(t, e);
                },
                init: function (t, e) {
                  ((this._cipher = t), (this._iv = e));
                },
              })),
              d = (f.CBC = (function () {
                var e = l.extend();
                function n(e, n, i) {
                  var r = this._iv;
                  if (r) {
                    var o = r;
                    this._iv = t;
                  } else o = this._prevBlock;
                  for (var s = 0; s < i; s++) e[n + s] ^= o[s];
                }
                return (
                  (e.Encryptor = e.extend({
                    processBlock: function (t, e) {
                      var i = this._cipher,
                        r = i.blockSize;
                      (n.call(this, t, e, r),
                        i.encryptBlock(t, e),
                        (this._prevBlock = t.slice(e, e + r)));
                    },
                  })),
                  (e.Decryptor = e.extend({
                    processBlock: function (t, e) {
                      var i = this._cipher,
                        r = i.blockSize,
                        o = t.slice(e, e + r);
                      (i.decryptBlock(t, e),
                        n.call(this, t, e, r),
                        (this._prevBlock = o));
                    },
                  })),
                  e
                );
              })()),
              h = ((e.pad = {}).Pkcs7 = {
                pad: function (t, e) {
                  for (
                    var n = 4 * e,
                      i = n - (t.sigBytes % n),
                      o = (i << 24) | (i << 16) | (i << 8) | i,
                      s = [],
                      a = 0;
                    a < i;
                    a += 4
                  )
                    s.push(o);
                  var u = r.create(s, i);
                  t.concat(u);
                },
                unpad: function (t) {
                  var e = 255 & t.words[(t.sigBytes - 1) >>> 2];
                  t.sigBytes -= e;
                },
              }),
              _ =
                ((n.BlockCipher = c.extend({
                  cfg: c.cfg.extend({ mode: d, padding: h }),
                  reset: function () {
                    c.reset.call(this);
                    var t = this.cfg,
                      e = t.iv,
                      n = t.mode;
                    if (this._xformMode == this._ENC_XFORM_MODE)
                      var i = n.createEncryptor;
                    else ((i = n.createDecryptor), (this._minBufferSize = 1));
                    this._mode && this._mode.__creator == i
                      ? this._mode.init(this, e && e.words)
                      : ((this._mode = i.call(n, this, e && e.words)),
                        (this._mode.__creator = i));
                  },
                  _doProcessBlock: function (t, e) {
                    this._mode.processBlock(t, e);
                  },
                  _doFinalize: function () {
                    var t = this.cfg.padding;
                    if (this._xformMode == this._ENC_XFORM_MODE) {
                      t.pad(this._data, this.blockSize);
                      var e = this._process(!0);
                    } else ((e = this._process(!0)), t.unpad(e));
                    return e;
                  },
                  blockSize: 4,
                })),
                (n.CipherParams = i.extend({
                  init: function (t) {
                    this.mixIn(t);
                  },
                  toString: function (t) {
                    return (t || this.formatter).stringify(this);
                  },
                }))),
              p = ((e.format = {}).OpenSSL = {
                stringify: function (t) {
                  var e = t.ciphertext,
                    n = t.salt;
                  if (n)
                    var i = r
                      .create([1398893684, 1701076831])
                      .concat(n)
                      .concat(e);
                  else i = e;
                  return i.toString(a);
                },
                parse: function (t) {
                  var e = a.parse(t),
                    n = e.words;
                  if (1398893684 == n[0] && 1701076831 == n[1]) {
                    var i = r.create(n.slice(2, 4));
                    (n.splice(0, 4), (e.sigBytes -= 16));
                  }
                  return _.create({ ciphertext: e, salt: i });
                },
              }),
              v = (n.SerializableCipher = i.extend({
                cfg: i.extend({ format: p }),
                encrypt: function (t, e, n, i) {
                  i = this.cfg.extend(i);
                  var r = t.createEncryptor(n, i),
                    o = r.finalize(e),
                    s = r.cfg;
                  return _.create({
                    ciphertext: o,
                    key: n,
                    iv: s.iv,
                    algorithm: t,
                    mode: s.mode,
                    padding: s.padding,
                    blockSize: t.blockSize,
                    formatter: i.format,
                  });
                },
                decrypt: function (t, e, n, i) {
                  return (
                    (i = this.cfg.extend(i)),
                    (e = this._parse(e, i.format)),
                    t.createDecryptor(n, i).finalize(e.ciphertext)
                  );
                },
                _parse: function (t, e) {
                  return "string" == typeof t ? e.parse(t, this) : t;
                },
              })),
              b = ((e.kdf = {}).OpenSSL = {
                execute: function (t, e, n, i) {
                  i || (i = r.random(8));
                  var o = u.create({ keySize: e + n }).compute(t, i),
                    s = r.create(o.words.slice(e), 4 * n);
                  return (
                    (o.sigBytes = 4 * e),
                    _.create({ key: o, iv: s, salt: i })
                  );
                },
              }),
              m = (n.PasswordBasedCipher = v.extend({
                cfg: v.cfg.extend({ kdf: b }),
                encrypt: function (t, e, n, i) {
                  var r = (i = this.cfg.extend(i)).kdf.execute(
                    n,
                    t.keySize,
                    t.ivSize,
                  );
                  i.iv = r.iv;
                  var o = v.encrypt.call(this, t, e, r.key, i);
                  return (o.mixIn(r), o);
                },
                decrypt: function (t, e, n, i) {
                  ((i = this.cfg.extend(i)), (e = this._parse(e, i.format)));
                  var r = i.kdf.execute(n, t.keySize, t.ivSize, e.salt);
                  return ((i.iv = r.iv), v.decrypt.call(this, t, e, r.key, i));
                },
              }));
          })(),
        (k.mode.ECB = (function () {
          var t = k.lib.BlockCipherMode.extend();
          return (
            (t.Encryptor = t.extend({
              processBlock: function (t, e) {
                this._cipher.encryptBlock(t, e);
              },
            })),
            (t.Decryptor = t.extend({
              processBlock: function (t, e) {
                this._cipher.decryptBlock(t, e);
              },
            })),
            t
          );
        })()),
        (function () {
          var t = k,
            e = t.lib.BlockCipher,
            n = t.algo,
            i = [],
            r = [],
            o = [],
            s = [],
            a = [],
            u = [],
            c = [],
            f = [],
            l = [],
            d = [];
          !(function () {
            for (var t = [], e = 0; e < 256; e++)
              t[e] = e < 128 ? e << 1 : (e << 1) ^ 283;
            var n = 0,
              h = 0;
            for (e = 0; e < 256; e++) {
              var _ = h ^ (h << 1) ^ (h << 2) ^ (h << 3) ^ (h << 4);
              ((_ = (_ >>> 8) ^ (255 & _) ^ 99), (i[n] = _), (r[_] = n));
              var p = t[n],
                v = t[p],
                b = t[v],
                m = (257 * t[_]) ^ (16843008 * _);
              ((o[n] = (m << 24) | (m >>> 8)),
                (s[n] = (m << 16) | (m >>> 16)),
                (a[n] = (m << 8) | (m >>> 24)),
                (u[n] = m),
                (m = (16843009 * b) ^ (65537 * v) ^ (257 * p) ^ (16843008 * n)),
                (c[_] = (m << 24) | (m >>> 8)),
                (f[_] = (m << 16) | (m >>> 16)),
                (l[_] = (m << 8) | (m >>> 24)),
                (d[_] = m),
                n ? ((n = p ^ t[t[t[b ^ p]]]), (h ^= t[t[h]])) : (n = h = 1));
            }
          })();
          var h = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
            _ = (n.AES = e.extend({
              _doReset: function () {
                if (!this._nRounds || this._keyPriorReset !== this._key) {
                  for (
                    var t = (this._keyPriorReset = this._key),
                      e = t.words,
                      n = t.sigBytes / 4,
                      r = 4 * ((this._nRounds = n + 6) + 1),
                      o = (this._keySchedule = []),
                      s = 0;
                    s < r;
                    s++
                  )
                    if (s < n) o[s] = e[s];
                    else {
                      var a = o[s - 1];
                      (s % n
                        ? n > 6 &&
                          s % n == 4 &&
                          (a =
                            (i[a >>> 24] << 24) |
                            (i[(a >>> 16) & 255] << 16) |
                            (i[(a >>> 8) & 255] << 8) |
                            i[255 & a])
                        : ((a =
                            (i[(a = (a << 8) | (a >>> 24)) >>> 24] << 24) |
                            (i[(a >>> 16) & 255] << 16) |
                            (i[(a >>> 8) & 255] << 8) |
                            i[255 & a]),
                          (a ^= h[(s / n) | 0] << 24)),
                        (o[s] = o[s - n] ^ a));
                    }
                  for (var u = (this._invKeySchedule = []), _ = 0; _ < r; _++)
                    ((s = r - _),
                      (a = _ % 4 ? o[s] : o[s - 4]),
                      (u[_] =
                        _ < 4 || s <= 4
                          ? a
                          : c[i[a >>> 24]] ^
                            f[i[(a >>> 16) & 255]] ^
                            l[i[(a >>> 8) & 255]] ^
                            d[i[255 & a]]));
                }
              },
              encryptBlock: function (t, e) {
                this._doCryptBlock(t, e, this._keySchedule, o, s, a, u, i);
              },
              decryptBlock: function (t, e) {
                var n = t[e + 1];
                ((t[e + 1] = t[e + 3]),
                  (t[e + 3] = n),
                  this._doCryptBlock(t, e, this._invKeySchedule, c, f, l, d, r),
                  (n = t[e + 1]),
                  (t[e + 1] = t[e + 3]),
                  (t[e + 3] = n));
              },
              _doCryptBlock: function (t, e, n, i, r, o, s, a) {
                for (
                  var u = this._nRounds,
                    c = t[e] ^ n[0],
                    f = t[e + 1] ^ n[1],
                    l = t[e + 2] ^ n[2],
                    d = t[e + 3] ^ n[3],
                    h = 4,
                    _ = 1;
                  _ < u;
                  _++
                ) {
                  var p =
                      i[c >>> 24] ^
                      r[(f >>> 16) & 255] ^
                      o[(l >>> 8) & 255] ^
                      s[255 & d] ^
                      n[h++],
                    v =
                      i[f >>> 24] ^
                      r[(l >>> 16) & 255] ^
                      o[(d >>> 8) & 255] ^
                      s[255 & c] ^
                      n[h++],
                    b =
                      i[l >>> 24] ^
                      r[(d >>> 16) & 255] ^
                      o[(c >>> 8) & 255] ^
                      s[255 & f] ^
                      n[h++],
                    m =
                      i[d >>> 24] ^
                      r[(c >>> 16) & 255] ^
                      o[(f >>> 8) & 255] ^
                      s[255 & l] ^
                      n[h++];
                  ((c = p), (f = v), (l = b), (d = m));
                }
                ((p =
                  ((a[c >>> 24] << 24) |
                    (a[(f >>> 16) & 255] << 16) |
                    (a[(l >>> 8) & 255] << 8) |
                    a[255 & d]) ^
                  n[h++]),
                  (v =
                    ((a[f >>> 24] << 24) |
                      (a[(l >>> 16) & 255] << 16) |
                      (a[(d >>> 8) & 255] << 8) |
                      a[255 & c]) ^
                    n[h++]),
                  (b =
                    ((a[l >>> 24] << 24) |
                      (a[(d >>> 16) & 255] << 16) |
                      (a[(c >>> 8) & 255] << 8) |
                      a[255 & f]) ^
                    n[h++]),
                  (m =
                    ((a[d >>> 24] << 24) |
                      (a[(c >>> 16) & 255] << 16) |
                      (a[(f >>> 8) & 255] << 8) |
                      a[255 & l]) ^
                    n[h++]),
                  (t[e] = p),
                  (t[e + 1] = v),
                  (t[e + 2] = b),
                  (t[e + 3] = m));
              },
              keySize: 8,
            }));
          t.AES = e._createHelper(_);
        })());
      var $,
        C = {};
      function S(t) {
        const e = C.CryptoJS,
          n = [];
        return (
          Object.keys(t).forEach((e) => {
            const i = e + "=" + t[e];
            n.push(i);
          }),
          n.push("is_encryption=1"),
          ((t, n) => {
            const i = ((t, e) => {
                let n = t.toString();
                const i = n.length;
                return (
                  i < 16
                    ? (n = new Array(16 - i + 1).join("0") + n)
                    : i > 16 && (n = n.slice(0, 16)),
                  n
                );
              })("webapp1.0+20210628"),
              r = e.enc.Utf8.parse(i);
            return e.AES.encrypt(t, r, {
              iv: r,
              mode: e.mode.CBC,
              padding: e.pad.Pkcs7,
            }).toString();
          })(n.join("&"))
        );
      }
      ((C.CryptoJS = k),
        (window._$jsvmprt = function (t, e, n) {
          function i(t, e, n) {
            return (i = (function () {
              if ("undefined" == typeof Reflect || !Reflect.construct)
                return !1;
              if (Reflect.construct.sham) return !1;
              if ("function" == typeof Proxy) return !0;
              try {
                return (
                  Date.prototype.toString.call(
                    Reflect.construct(Date, [], function () {}),
                  ),
                  !0
                );
              } catch (t) {
                return !1;
              }
            })()
              ? Reflect.construct
              : function (t, e, n) {
                  var i = [null];
                  i.push.apply(i, e);
                  var r = new (Function.bind.apply(t, i))();
                  return (
                    n &&
                      (function (t, e) {
                        (
                          Object.setPrototypeOf ||
                          function (t, e) {
                            return ((t.__proto__ = e), t);
                          }
                        )(t, e);
                      })(r, n.prototype),
                    r
                  );
                }).apply(null, arguments);
          }
          function r(t) {
            return (
              (function (t) {
                if (Array.isArray(t)) {
                  for (var e = 0, n = new Array(t.length); e < t.length; e++)
                    n[e] = t[e];
                  return n;
                }
              })(t) ||
              (function (t) {
                if (
                  Symbol.iterator in Object(t) ||
                  "[object Arguments]" === Object.prototype.toString.call(t)
                )
                  return Array.from(t);
              })(t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to spread non-iterable instance",
                );
              })()
            );
          }
          for (
            var o = [],
              s = 0,
              a = [],
              u = 0,
              c = function (t, e) {
                var n = t[e++],
                  i = t[e],
                  r = parseInt("" + n + i, 16);
                if (!(r >> 7)) return [1, r];
                if (r >> 6 == 2) {
                  var o = parseInt("" + t[++e] + t[++e], 16);
                  return ((r &= 63), [2, (o = (r <<= 8) + o)]);
                }
                if (r >> 6 == 3) {
                  var s = parseInt("" + t[++e] + t[++e], 16),
                    a = parseInt("" + t[++e] + t[++e], 16);
                  return ((r &= 63), [3, (a = (r <<= 16) + (s <<= 8) + a)]);
                }
              },
              f = function (t, e) {
                var n = parseInt("" + t[e] + t[e + 1], 16);
                return n > 127 ? -256 + n : n;
              },
              l = function (t, e) {
                var n = parseInt(
                  "" + t[e] + t[e + 1] + t[e + 2] + t[e + 3],
                  16,
                );
                return n > 32767 ? -65536 + n : n;
              },
              d = function (t, e) {
                var n = parseInt(
                  "" +
                    t[e] +
                    t[e + 1] +
                    t[e + 2] +
                    t[e + 3] +
                    t[e + 4] +
                    t[e + 5] +
                    t[e + 6] +
                    t[e + 7],
                  16,
                );
                return n > 2147483647 ? 0 + n : n;
              },
              h = function (t, e) {
                return parseInt("" + t[e] + t[e + 1], 16);
              },
              _ = function (t, e) {
                return parseInt("" + t[e] + t[e + 1] + t[e + 2] + t[e + 3], 16);
              },
              p = p || this || window,
              v = (Object.keys, t.length, 0),
              b = "",
              m = v;
            m < v + 16;
            m++
          ) {
            var w = "" + t[m++] + t[m];
            ((w = parseInt(w, 16)), (b += String.fromCharCode(w)));
          }
          if ("HNOJ@?RC" != b) throw new Error("error magic number " + b);
          ((v += 16), parseInt("" + t[v] + t[v + 1], 16), (v += 8), (s = 0));
          for (var g = 0; g < 4; g++) {
            var y = v + 2 * g,
              k = "" + t[y++] + t[y],
              $ = parseInt(k, 16);
            s += (3 & $) << (2 * g);
          }
          ((v += 16), (v += 8));
          var C = parseInt(
              "" +
                t[v] +
                t[v + 1] +
                t[v + 2] +
                t[v + 3] +
                t[v + 4] +
                t[v + 5] +
                t[v + 6] +
                t[v + 7],
              16,
            ),
            S = C,
            E = (v += 8),
            x = _(t, (v += C));
          (x[1], (v += 4), (o = { p: [], q: [] }));
          for (var P = 0; P < x; P++) {
            for (
              var A = c(t, v), O = (v += 2 * A[0]), F = o.p.length, I = 0;
              I < A[1];
              I++
            ) {
              var L = c(t, O);
              (o.p.push(L[1]), (O += 2 * L[0]));
            }
            ((v = O), o.q.push([F, o.p.length]));
          }
          var B = { 5: 1, 6: 1, 70: 1, 22: 1, 23: 1, 37: 1, 73: 1 },
            j = { 72: 1 },
            M = { 74: 1 },
            T = { 11: 1, 12: 1, 24: 1, 26: 1, 27: 1, 31: 1 },
            D = { 10: 1 },
            U = { 2: 1, 29: 1, 30: 1, 20: 1 },
            z = [],
            R = [];
          function N(t, e, n) {
            for (var i = e; i < e + n; ) {
              var r = h(t, i);
              ((z[i] = r),
                (i += 2),
                j[r]
                  ? ((R[i] = f(t, i)), (i += 2))
                  : B[r]
                    ? ((R[i] = l(t, i)), (i += 4))
                    : M[r]
                      ? ((R[i] = d(t, i)), (i += 8))
                      : T[r]
                        ? ((R[i] = h(t, i)), (i += 2))
                        : (D[r] || U[r]) && ((R[i] = _(t, i)), (i += 4)));
            }
          }
          return W(t, E, S / 2, [], e, n);
          function Z(t, e, n, c, d, v, b, m) {
            null == v && (v = this);
            var w,
              g,
              y,
              k = [],
              $ = 0;
            b && (w = b);
            var C,
              S,
              E = e,
              x = E + 2 * n;
            if (!m)
              for (; E < x; ) {
                var P = parseInt("" + t[E] + t[E + 1], 16);
                E += 2;
                var A = 3 & (C = (13 * P) % 241);
                if (((C >>= 2), A > 2))
                  ((A = 3 & C),
                    (C >>= 2),
                    A < 1
                      ? (A = C) < 4
                        ? ((w = k[$--]), (k[$] = k[$] - w))
                        : A < 6
                          ? ((w = k[$--]), (k[$] = k[$] === w))
                          : A < 15 &&
                            ((w = k[$]), (k[$] = k[$ - 1]), (k[$ - 1] = w))
                      : A < 2
                        ? (A = C) < 5 &&
                          ((S = h(t, E)), (E += 2), (w = d[S]), (k[++$] = w))
                        : A < 3
                          ? (A = C) < 6 ||
                            (A < 8
                              ? (w = k[$--])
                              : A < 12 &&
                                ((S = l(t, E)),
                                (a[++u] = [[E + 4, S - 3], 0, 0]),
                                (E += 2 * S - 2)))
                          : (A = C) < 2
                            ? ((w = k[$--]), (k[$] = k[$] < w))
                            : A < 9 &&
                              ((S = h(t, E)), (E += 2), (k[$] = k[$][S])));
                else if (A > 1)
                  if (((A = 3 & C), (C >>= 2), A > 2))
                    (A = C) > 5
                      ? ((S = h(t, E)), (E += 2), (k[++$] = d["$" + S]))
                      : A > 3 &&
                        ((S = l(t, E)),
                        a[u][0] && !a[u][2]
                          ? (a[u][1] = [E + 4, S - 3])
                          : (a[u++] = [0, [E + 4, S - 3], 0]),
                        (E += 2 * S - 2));
                  else if (A > 1) {
                    if ((A = C) > 2)
                      if (k[$--]) E += 4;
                      else {
                        if ((S = l(t, E)) < 0) {
                          ((m = 1), N(t, e, 2 * n), (E += 2 * S - 2));
                          break;
                        }
                        E += 2 * S - 2;
                      }
                    else if (A > 0) {
                      for (
                        S = _(t, E), w = "", I = o.q[S][0];
                        I < o.q[S][1];
                        I++
                      )
                        w += String.fromCharCode(s ^ o.p[I]);
                      ((k[++$] = w), (E += 4));
                    }
                  } else
                    A > 0
                      ? (A = C) > 1
                        ? ((w = k[$--]), (k[$] = k[$] + w))
                        : A > -1 && (k[++$] = p)
                      : (A = C) > 9
                        ? ((S = h(t, E)), (E += 2), (w = k[$--]), (d[S] = w))
                        : A > 7
                          ? ((S = _(t, E)),
                            (E += 4),
                            (g = $ + 1),
                            (k[($ -= S - 1)] = S ? k.slice($, g) : []))
                          : A > 0 && ((w = k[$--]), (k[$] = k[$] > w));
                else if (A > 0) {
                  if (((A = 3 & C), (C >>= 2), A < 1)) {
                    if ((A = C) > 9);
                    else if (A > 5)
                      ((S = h(t, E)),
                        (E += 2),
                        (k[($ -= S)] =
                          0 === S
                            ? new k[$]()
                            : i(k[$], r(k.slice($ + 1, $ + S + 1)))));
                    else if (A > 3) {
                      S = l(t, E);
                      try {
                        if (
                          ((a[u][2] = 1),
                          1 == (w = Z(t, E + 4, S - 3, [], d, v, null, 0))[0])
                        )
                          return w;
                      } catch (b) {
                        if (
                          a[u] &&
                          a[u][1] &&
                          1 ==
                            (w = Z(
                              t,
                              a[u][1][0],
                              a[u][1][1],
                              [],
                              d,
                              v,
                              b,
                              0,
                            ))[0]
                        )
                          return w;
                      } finally {
                        if (
                          a[u] &&
                          a[u][0] &&
                          1 ==
                            (w = Z(
                              t,
                              a[u][0][0],
                              a[u][0][1],
                              [],
                              d,
                              v,
                              null,
                              0,
                            ))[0]
                        )
                          return w;
                        ((a[u] = 0), u--);
                      }
                      E += 2 * S - 2;
                    }
                  } else if (A < 2) {
                    if ((A = C) > 12) ((k[++$] = f(t, E)), (E += 2));
                    else if (A > 8) {
                      for (
                        S = _(t, E), A = "", I = o.q[S][0];
                        I < o.q[S][1];
                        I++
                      )
                        A += String.fromCharCode(s ^ o.p[I]);
                      ((E += 4), (k[$] = k[$][A]));
                    }
                  } else if (A < 3)
                    (A = C) > 11
                      ? ((w = k[$]), (k[++$] = w))
                      : A > 0 && (k[++$] = w);
                  else if ((A = C) < 1) k[$] = !k[$];
                  else if (A < 3) {
                    if ((S = l(t, E)) < 0) {
                      ((m = 1), N(t, e, 2 * n), (E += 2 * S - 2));
                      break;
                    }
                    E += 2 * S - 2;
                  }
                } else if (((A = 3 & C), (C >>= 2), A > 2))
                  (A = C) < 1 && (k[++$] = null);
                else if (A > 1) {
                  if ((A = C) < 9) {
                    for (
                      w = k[$--], S = _(t, E), A = "", I = o.q[S][0];
                      I < o.q[S][1];
                      I++
                    )
                      A += String.fromCharCode(s ^ o.p[I]);
                    ((E += 4), (k[$--][A] = w));
                  }
                } else if (A > 0)
                  (A = C) < 4
                    ? ((g = k[$--]),
                      (A = k[$]).x === Z
                        ? A.y >= 1
                          ? (k[$] = W(t, A.c, A.l, [g], A.z, y, null, 1))
                          : ((k[$] = W(t, A.c, A.l, [g], A.z, y, null, 0)),
                            A.y++)
                        : (k[$] = A(g)))
                    : A < 6 && (k[($ -= 1)] = k[$][k[$ + 1]]);
                else {
                  if ((A = C) < 1) return [1, k[$--]];
                  A < 14
                    ? ((g = k[$--]),
                      (y = k[$--]),
                      (A = k[$--]).x === Z
                        ? A.y >= 1
                          ? (k[++$] = W(t, A.c, A.l, g, A.z, y, null, 1))
                          : ((k[++$] = W(t, A.c, A.l, g, A.z, y, null, 0)),
                            A.y++)
                        : (k[++$] = A.apply(y, g)))
                    : A < 16 &&
                      ((S = l(t, E)),
                      ((O = function e() {
                        var n = arguments;
                        return (
                          e.y > 0 || e.y++,
                          W(t, e.c, e.l, n, e.z, this, null, 0)
                        );
                      }).c = E + 4),
                      (O.l = S - 2),
                      (O.x = Z),
                      (O.y = 0),
                      (O.z = d),
                      (k[$] = O),
                      (E += 2 * S - 2));
                }
              }
            if (m)
              for (; E < x; )
                if (
                  ((P = z[E]),
                  (E += 2),
                  (A = 3 & (C = (13 * P) % 241)),
                  (C >>= 2),
                  A < 1)
                )
                  if (((A = 3 & C), (C >>= 2), A > 2))
                    (A = C) < 1 && (k[++$] = null);
                  else if (A > 1) {
                    if ((A = C) < 9) {
                      for (
                        w = k[$--], S = R[E], A = "", I = o.q[S][0];
                        I < o.q[S][1];
                        I++
                      )
                        A += String.fromCharCode(s ^ o.p[I]);
                      ((E += 4), (k[$--][A] = w));
                    }
                  } else if (A > 0)
                    (A = C) < 4
                      ? ((g = k[$--]),
                        (A = k[$]).x === Z
                          ? A.y >= 1
                            ? (k[$] = W(t, A.c, A.l, [g], A.z, y, null, 1))
                            : ((k[$] = W(t, A.c, A.l, [g], A.z, y, null, 0)),
                              A.y++)
                          : (k[$] = A(g)))
                      : A < 6 && (k[($ -= 1)] = k[$][k[$ + 1]]);
                  else {
                    var O;
                    if ((A = C) > 14)
                      ((S = R[E]),
                        ((O = function e() {
                          var n = arguments;
                          return (
                            e.y > 0 || e.y++,
                            W(t, e.c, e.l, n, e.z, this, null, 0)
                          );
                        }).c = E + 4),
                        (O.l = S - 2),
                        (O.x = Z),
                        (O.y = 0),
                        (O.z = d),
                        (k[$] = O),
                        (E += 2 * S - 2));
                    else if (A > 12)
                      ((g = k[$--]),
                        (y = k[$--]),
                        (A = k[$--]).x === Z
                          ? A.y >= 1
                            ? (k[++$] = W(t, A.c, A.l, g, A.z, y, null, 1))
                            : ((k[++$] = W(t, A.c, A.l, g, A.z, y, null, 0)),
                              A.y++)
                          : (k[++$] = A.apply(y, g)));
                    else if (A > -1) return [1, k[$--]];
                  }
                else if (A < 2)
                  if (((A = 3 & C), (C >>= 2), A > 2))
                    (A = C) < 1
                      ? (k[$] = !k[$])
                      : A < 3 && (E += 2 * (S = R[E]) - 2);
                  else if (A > 1)
                    (A = C) < 2
                      ? (k[++$] = w)
                      : A < 13 && ((w = k[$]), (k[++$] = w));
                  else if (A > 0)
                    if ((A = C) < 10) {
                      for (S = R[E], A = "", I = o.q[S][0]; I < o.q[S][1]; I++)
                        A += String.fromCharCode(s ^ o.p[I]);
                      ((E += 4), (k[$] = k[$][A]));
                    } else A < 14 && ((k[++$] = R[E]), (E += 2));
                  else if ((A = C) < 5) {
                    S = R[E];
                    try {
                      if (
                        ((a[u][2] = 1),
                        1 == (w = Z(t, E + 4, S - 3, [], d, v, null, 0))[0])
                      )
                        return w;
                    } catch (b) {
                      if (
                        a[u] &&
                        a[u][1] &&
                        1 ==
                          (w = Z(t, a[u][1][0], a[u][1][1], [], d, v, b, 0))[0]
                      )
                        return w;
                    } finally {
                      if (
                        a[u] &&
                        a[u][0] &&
                        1 ==
                          (w = Z(
                            t,
                            a[u][0][0],
                            a[u][0][1],
                            [],
                            d,
                            v,
                            null,
                            0,
                          ))[0]
                      )
                        return w;
                      ((a[u] = 0), u--);
                    }
                    E += 2 * S - 2;
                  } else
                    A < 7 &&
                      ((S = R[E]),
                      (E += 2),
                      (k[($ -= S)] =
                        0 === S
                          ? new k[$]()
                          : i(k[$], r(k.slice($ + 1, $ + S + 1)))));
                else if (A < 3)
                  if (((A = 3 & C), (C >>= 2), A < 1))
                    (A = C) > 9
                      ? ((S = R[E]), (E += 2), (w = k[$--]), (d[S] = w))
                      : A > 7
                        ? ((S = R[E]),
                          (E += 4),
                          (g = $ + 1),
                          (k[($ -= S - 1)] = S ? k.slice($, g) : []))
                        : A > 0 && ((w = k[$--]), (k[$] = k[$] > w));
                  else if (A < 2)
                    (A = C) > 1
                      ? ((w = k[$--]), (k[$] = k[$] + w))
                      : A > -1 && (k[++$] = p);
                  else if (A < 3)
                    if ((A = C) < 2) {
                      for (S = R[E], w = "", I = o.q[S][0]; I < o.q[S][1]; I++)
                        w += String.fromCharCode(s ^ o.p[I]);
                      ((k[++$] = w), (E += 4));
                    } else
                      A < 4 && (k[$--] ? (E += 4) : (E += 2 * (S = R[E]) - 2));
                  else
                    (A = C) > 5
                      ? ((S = R[E]), (E += 2), (k[++$] = d["$" + S]))
                      : A > 3 &&
                        ((S = R[E]),
                        a[u][0] && !a[u][2]
                          ? (a[u][1] = [E + 4, S - 3])
                          : (a[u++] = [0, [E + 4, S - 3], 0]),
                        (E += 2 * S - 2));
                else
                  ((A = 3 & C),
                    (C >>= 2),
                    A < 1
                      ? (A = C) < 4
                        ? ((w = k[$--]), (k[$] = k[$] - w))
                        : A < 6
                          ? ((w = k[$--]), (k[$] = k[$] === w))
                          : A < 15 &&
                            ((w = k[$]), (k[$] = k[$ - 1]), (k[$ - 1] = w))
                      : A < 2
                        ? (A = C) < 5 &&
                          ((S = R[E]), (E += 2), (w = d[S]), (k[++$] = w))
                        : A < 3
                          ? (A = C) > 10
                            ? ((S = R[E]),
                              (a[++u] = [[E + 4, S - 3], 0, 0]),
                              (E += 2 * S - 2))
                            : A > 6 && (w = k[$--])
                          : (A = C) < 2
                            ? ((w = k[$--]), (k[$] = k[$] < w))
                            : A < 9 &&
                              ((S = R[E]), (E += 2), (k[$] = k[$][S])));
            return [0, null];
          }
          function W(t, e, n, i, r, o, s, a) {
            var u, c;
            (null == o && (o = this),
              r && !r.d && ((r.d = 0), (r.$0 = r), (r[1] = {})));
            var f = {},
              l = (f.d = r ? r.d + 1 : 0);
            for (f["$" + l] = f, c = 0; c < l; c++) f[(u = "$" + c)] = r[u];
            for (c = 0, l = f.length = i.length; c < l; c++) f[c] = i[c];
            return (
              a && !z[e] && N(t, e, 2 * n),
              z[e]
                ? Z(t, e, n, 0, f, o, null, 1)[1]
                : Z(t, e, n, 0, f, o, null, 0)[1]
            );
          }
        }),
        ($ = [
          C,
          ,
          "undefined" != typeof sessionStorage ? sessionStorage : void 0,
          "undefined" != typeof console ? console : void 0,
          "undefined" != typeof document ? document : void 0,
          "undefined" != typeof navigator ? navigator : void 0,
          "undefined" != typeof screen ? screen : void 0,
          "undefined" != typeof Intl ? Intl : void 0,
          "undefined" != typeof Array ? Array : void 0,
          "undefined" != typeof Object ? Object : void 0,
        ]),
        window._$jsvmprt(
          "484e4f4a403f524300332d0511788d78e08713dc000000000000080a1b000b001e00011f0002000025003d46000306001a271f0c1b000b03221e0002240200030a0001101c18010005001c1b000b02221e00042418000a00011022011700061c18010007001f010200051f020200061f030200071f040200002500121b010b011b010b03041b010b043e001f050200002501981b000b041e0008221e000924131e000a02000b0200001a020a0001101f061800220117000a1c131e000c1a001f07460003060006271f2c050157131e000c1a002202000d1d000e2202000f1d00102218041d00112218071e00121d00132218071e00141d00152218071e0016220117000a1c131e000c1a001e001522011700071c0200001d00172218071e00181d0019221b000b041e001a1d001b221b010b011b010b02041d001c221b000b051e001d1d001e221b000b061e001f1d0020221b000b061e00211d0022221b000b051e00231d0024221b000b051e00251d0026221b000b051e00271d0028221b000b051e00291d002a221b000b051e002b1d002c22180622011700071c0200004801191d002d2218071e002e1d002f221b000b07221e0030240a000010221e0031240a0000101e00321d00332218011d00342218021d00352213221e0036240200370a0001101e00381d003922131e003a1e003b1d003c1f081b010b05260a00001017000b180802003d1d003e1b000b051e003f17000a180818031d004018080007131e000c1a00001f0602000025007f131e000c1a00221b000b051e001d1d001e221b000b061e001f1d0020221b000b061e00211d0022221b000b051e00231d0024221b000b051e00251d0026221b000b051e00271d0028221b000b051e00291d002a221b000b051e002b1d002c221b000b07221e0030240a000010221e0031240a0000101e00321d0033001f070200002501520200411f060a00001f0702000025005d1800221e0042240a0000101f0618061e003b1f07180718013a1700251b000b0818011807294801281a01221e0043240200440a0001101806281f0616001c18071801391700141806221e004524480018010a0002101f061806001f080200002500731b020b0826180148100a0002101f061b010b001e00461e0047221e00482418060a0001101f071b010b001e0049221e004a2418001807131e000c1a002218071d004b221b010b001e004c1e004d1d004c221b010b001e004e1e004f1d00500a0003101f081808221e0042240a000010001f091b000b09221e00512418000a000110221e0052240200002500241800020053281b020b00180019281f061b020b07221e00542418060a0001101c000a0001101c1807221e0054240200550a0001101c1809261807221e0043240200560a00011018060a0002101f0a180a001f081b000b0118061d00571b000b0118071d00581b000b0118081d005900005a000852636861657e5b42046670637f1962746262787e7f42657e6370767431767465317770787d7475077674655865747c166674737061613c62746262787e7f3c637477746374630c747f6574634e7c7465797e750970767447746378776806727e7e7a7874057c706572790643747654696110624e674e6674734e78752c394d663a38065e737b7472650420282929037078750a65787a657e7a4e667473087061614e7f707c740f7574677872744e617d7065777e637c0435667875097574677872744e78750735637476787e7f06637476787e7f0535646274630f6163787e637865684e637476787e7f03357e62027e6208637477746363746307637477746374630c637e7e654e637477746374630d727e7e7a7874547f70737d74750e727e7e7a78744e747f70737d74750566787565790c62726374747f4e6678756579067974787679650d62726374747f4e797478767965087d707f76647076741073637e666274634e7d707f766470767408617d7065777e637c1073637e666274634e617d7065777e637c0b706161527e75745f707c740c73637e666274634e7f707c740a70616147746362787e7f0f73637e666274634e67746362787e7f067e7f5d787f740e73637e666274634e7e7f7d787f7408677463787768576109357d707f76647076740c7061614e7d707f76647076740e5570657445787c74577e637c70650f6374627e7d6774755e6165787e7f620865787c744b7e7f740d65787c746b7e7f744e7f707c740f78624e617076744e67786278737d740b777e7264624e62657065740a7c706572795c747578701a39757862617d70683c7c7e75742b3177647d7d62726374747f38077c7065727974620d78624e77647d7d62726374747f07797862657e6368067d747f7665790b797862657e63684e7d747f04202524281962747264637865684e677463787778727065787e7f4e7078750a767465537065657463680c737065657463684e787f777e12667473706161203f213a232123202127232908657e426563787f76047b7e787f012105627d78727403747f7204446577290561706362740350544207747f7263686165027867047c7e7574035253520361707505417a7262260761707575787f76047a74686207777e6354707279012c04616462790f78624e747f7263686165787e7f2c2001370f767465527e7c7c7e7f417063707c6211767465547062684378627a417063707c620d747f7263686165417063707c62",
          $,
        ));
      const E = k,
        x = u().L;
      let P;
      function A() {
        if (window.sessionStorage.user_session)
          try {
            return Math.round(
              parseInt(
                JSON.parse(window.sessionStorage.user_session).lastUpdated,
              ) / 1e3,
            );
          } catch (t) {}
        return 0;
      }
      function O(t = null) {
        let e = window;
        return (
          t && (e = t),
          Promise.resolve()
            .then(() =>
              Promise.all([
                chrome.runtime.sendMessage({ action: "get_browser" }),
                chrome.runtime.sendMessage({ action: "get_battery_level" }),
              ]),
            )
            .then((t) => {
              let n,
                [i, r] = t;
              if (
                (e.SIGI_STATE
                  ? (n = e.SIGI_STATE)
                  : e.__UNIVERSAL_DATA_FOR_REHYDRATION__ &&
                    (n = e.__UNIVERSAL_DATA_FOR_REHYDRATION__),
                n ||
                  (e.document.scripts.SIGI_STATE
                    ? (n = e.document.scripts.SIGI_STATE)
                    : e.document.scripts.__UNIVERSAL_DATA_FOR_REHYDRATION__ &&
                      (n =
                        e.document.scripts.__UNIVERSAL_DATA_FOR_REHYDRATION__)),
                !n || !n.innerHTML)
              )
                return Promise.reject("initSuperObj reject");
              P = JSON.parse(n.innerHTML);
              let o = P?.AppContext?.appContext,
                s = P?.BizContext?.bizContext;
              return (
                o ||
                  s ||
                  ((o =
                    P &&
                    P.__DEFAULT_SCOPE__ &&
                    P.__DEFAULT_SCOPE__["webapp.app-context"]),
                  (s =
                    P &&
                    P.__DEFAULT_SCOPE__ &&
                    P.__DEFAULT_SCOPE__["webapp.biz-context"])),
                o || s
                  ? {
                      WebIdLastTime: A(),
                      aid: x,
                      app_language: o.$language || o.language,
                      app_name: "tiktok_web",
                      browser_language: navigator.language,
                      browser_name: navigator.userAgent.match(/\w+/)[0],
                      browser_online: navigator.onLine,
                      browser_platform: navigator.platform,
                      browser_version: i.full_browser_version,
                      channel: "tiktok_web",
                      cookie_enabled: navigator.cookieEnabled,
                      count: 35,
                      coverFormat: 2,
                      cursor: 0,
                      device_id: o.$wid || o.wid,
                      device_platform: "web_pc",
                      focus_state: !0,
                      from_page: "user",
                      history_len: window.history.length,
                      is_fullscreen: window.matchMedia(
                        "(display-mode: fullscreen)",
                      ).matches,
                      is_page_visible: !0,
                      language: o.$language || o.language,
                      odinId: o.odinId,
                      os: s.$os || s.os,
                      priority_region: "",
                      referer: document.referrer,
                      region: o.$region || o.region,
                      root_referer: location.href.replace(/\?.*/, ""),
                      screen_height: screen.height,
                      screen_width: screen.width,
                      tz_name: Intl.DateTimeFormat().resolvedOptions().timeZone,
                      verifyFp: (document.cookie.match(/s_v_web_id=(\w+)/) ||
                        "")[1],
                      webcast_language: o.$language || o.language,
                    }
                  : Promise.reject("change SIGI_STATE structure")
              );
            })
        );
      }
      function F(t) {
        let e, n;
        return `https://www.tiktok.com/api/user/detail/?${Object.entries(t)
          .map(function (t) {
            return t.join("=");
          })
          .join("&")}`;
      }
      function I(t, e = u().j) {
        let n, i, r;
        return `${"https://www.tiktok.com/api/" + { "videos-tab": "post/item_list", "repost-tab": "repost/item_list", "favorite-tab": "user/collect/item_list", "liked-tab": "favorite/item_list" }[e] + "/"}?${Object.entries(
          t,
        )
          .map(function (t) {
            return t.join("=");
          })
          .join("&")}`;
      }
      function L() {
        return { credentials: "include" };
      }
      function B(t) {
        return { headers: { "x-tt-params": j(t) }, credentials: "include" };
      }
      function j(t) {
        const e = [];
        return (
          Object.keys(t).forEach((n) => {
            const i = n + "=" + t[n];
            e.push(i);
          }),
          e.push("is_encryption=1"),
          ((t, e) => {
            const n = ((t, e) => {
                let n = t.toString();
                const i = n.length;
                return (
                  i < 16
                    ? (n = new Array(16 - i + 1).join("0") + n)
                    : i > 16 && (n = n.slice(0, 16)),
                  n
                );
              })("webapp1.0+20210628"),
              i = E.enc.Utf8.parse(n);
            return E.AES.encrypt(t, i, {
              iv: i,
              mode: E.mode.CBC,
              padding: E.pad.Pkcs7,
            }).toString();
          })(e.join("&"))
        );
      }
      function M(t, e, n) {
        w().wt({ args: [t, e], timeout: 5e3, cb: n });
      }
      class T {
        fe = [];
        le;
        de = 1e3;
        oe = !1;
        he = null;
        _e = null;
        pe = !1;
        pageListCache = {};
        ve = function () {};
        be = function () {};
        constructor(t) {}
        me(t) {
          let e = this;
          return (
            (e.params = t),
            e.params.markedList
              ? Promise.resolve(t)
              : new Promise(function (n, i) {
                  O()
                    .then(function (t) {
                      return ((e.he = t), e.we());
                    })
                    .then(function () {
                      return chrome.storage.sync.get("download_with_watermark");
                    })
                    .then((t) => {
                      const n = !!t.download_with_watermark;
                      return (
                        e.ve(),
                        e.ge(n, e.params?.order, e.params?.parseType)
                      );
                    })
                    .then(function () {
                      ((e.pageListCache[e.le._userSec] = e.fe),
                        (t = Object.assign({}, t, {
                          downloadList: e.fe,
                          done: e.pe,
                        })),
                        n(t));
                    })
                    .catch(function (t) {
                      i(t);
                    });
                })
          );
        }
        ye(t, e) {
          let n = this;
          return (
            (n.params = t),
            t.parseType === u().j
              ? ((n.be = function (t) {
                  n.oe = !0;
                }),
                (n.fe = []),
                new Promise(function (t, e) {
                  O()
                    .then(function (t) {
                      return ((n.he = t), n.we());
                    })
                    .then(() => n.ge(!0, "oldest"))
                    .then(function () {
                      const e = Math.min(...n.fe.map((t) => t.date));
                      let i = new Date(1e3 * e),
                        r =
                          i.getFullYear() +
                          "-" +
                          (i.getMonth() + 1).toString().padStart(2, "0") +
                          "-" +
                          i.getDate().toString().padStart(2, "0");
                      ((n.oe = !1),
                        (n._downloadList = []),
                        (n.pe = !1),
                        t({
                          dateFrom: e,
                          formattedDateFrom: r,
                          done: n.pe,
                          dev_date: new Date(1e3 * e),
                        }));
                    })
                    .catch(function (t) {
                      e(t);
                    });
                }))
              : n.ke(t, e)
          );
        }
        ke(t, e) {
          let n = this;
          return (
            (n.be = e),
            (n.fe = []),
            new Promise(function (e, i) {
              O()
                .then(function (t) {
                  return ((n.he = t), n.we());
                })
                .then(() => n.ge(!0, t.order, t.parseType))
                .then(function () {
                  const t = Math.min(...n.fe.map((t) => t.date));
                  let i = new Date(1e3 * t),
                    r =
                      i.getFullYear() +
                      "-" +
                      (i.getMonth() + 1).toString().padStart(2, "0") +
                      "-" +
                      i.getDate().toString().padStart(2, "0");
                  ((n.oe = !1),
                    (n._downloadList = []),
                    (n.pe = !1),
                    e({
                      dateFrom: t,
                      formattedDateFrom: r,
                      done: n.pe,
                      count: n.fe.length,
                      downloadList: n.fe,
                      dev_date: new Date(1e3 * t),
                    }));
                })
                .catch(function (t) {
                  i(t);
                });
            })
          );
        }
        $e(t) {
          let e = this,
            n,
            i = {
              from: Object.keys(t.markedList).map((t) => t.match(/\d+$/)[0]),
              to: [],
            };
          return (
            (e.be = function (t) {
              let n = [];
              (e.fe.forEach((t) => {
                ((t.photo_id && i.from.includes(t.photo_id.toString())) ||
                  (t.video_id && i.from.includes(t.video_id.toString()))) &&
                  (i.to.push(t), n.push(t.photo_id || t.video_id));
              }),
                n.forEach((t) => {
                  i.from = i.from.filter((e) => e !== t.toString());
                }),
                0 === i.from.length && (e.oe = !0));
            }),
            (e.fe = []),
            new Promise(function (n, r) {
              O()
                .then(function (t) {
                  return ((e.he = t), e.we());
                })
                .then(() => chrome.storage.sync.get("download_with_watermark"))
                .then((n) => {
                  const i = !!n.download_with_watermark;
                  return e.ge(i, t.order, t.parseType);
                })
                .then(function () {
                  n({ done: e.pe, list: i.to });
                })
                .catch(function (t) {
                  r(t);
                });
            })
          );
        }
        Ce(t, e) {
          let n = this;
          return t.parseType === u().j
            ? O().then(() => {
                let e = !1;
                const i =
                    P?.__DEFAULT_SCOPE__?.["webapp.user-detail"]?.userInfo,
                  r = i?.stats,
                  o = i?.user?.uniqueId;
                return r?.videoCount && t.username && t.username === o
                  ? Promise.resolve({ user: i.uniqueId, count: r.videoCount })
                  : n.Se(t);
              })
            : ((n.be = e),
              n
                .me(t)
                .then((t) => ({
                  count: t.downloadList.length,
                  downloadList: t.downloadList,
                })));
        }
        Se(t) {
          return fetch(t._url)
            .then((t) => t.text())
            .then((t) => {
              const e = void 0,
                n = void 0,
                i = void 0;
              return O({
                document: new DOMParser().parseFromString(t, "text/html"),
              });
            })
            .then((e) => {
              if (
                P?.__DEFAULT_SCOPE__?.["webapp.user-detail"]?.userInfo?.stats
                  ?.videoCount
              )
                return t.username &&
                  t.username ==
                    P.__DEFAULT_SCOPE__["webapp.user-detail"].userInfo.user
                      .uniqueId
                  ? Promise.resolve({
                      user: P.__DEFAULT_SCOPE__["webapp.user-detail"].userInfo
                        .uniqueId,
                      count:
                        P.__DEFAULT_SCOPE__["webapp.user-detail"].userInfo.stats
                          .videoCount,
                    })
                  : Promise.reject();
            })
            .catch((t) => {});
        }
        Ee() {
          this.oe = !0;
        }
        we() {
          let t = this;
          return new Promise(function (e, n) {
            if (t.le) return e();
            const i = location.pathname.replace("/@", "");
            if (!i) return n("no uniqueId");
            chrome.runtime.sendMessage(
              { action: "getSecUserid", uniqueId: i },
              function (r) {
                if (chrome.runtime.lastError || !r || !r.secUid)
                  return n("no secUid");
                ((t.le = { uniqueId: i, secUid: r.secUid }), e());
              },
            );
          });
        }
        ge(t, e = "latest", n = u().j) {
          const i = this;
          return new Promise(function (r, o) {
            let s = { secUid: i.le.secUid };
            ("oldest" === e
              ? (s.post_item_list_request_type = 2)
              : "popular" === e && (s.post_item_list_request_type = 1),
              n === u().M
                ? ((s.count = 30),
                  (s.WebIdLastTime = 0),
                  (s.data_collection_enabled = !0),
                  (s.needPinnedItemIds = !0),
                  (s.post_item_list_request_type = 0),
                  (s.user_is_login = !1),
                  delete s.root_referer)
                : n === u().T
                  ? ((s.WebIdLastTime = 0),
                    (s.data_collection_enabled = !0),
                    (s.needPinnedItemIds = !0),
                    (s.post_item_list_request_type = 0),
                    (s.root_referer = location.href.replace(/\?.*/, "")))
                  : n === u().j &&
                    ((s.WebIdLastTime = A()),
                    (s.root_referer = location.href.replace(/\?.*/, ""))),
              (i._e = Object.assign({}, i.he, s)));
            const a = function () {
              r();
            };
            i.xe(
              t,
              function () {
                a();
              },
              n,
            );
          });
        }
        xe(t, e, n = u().j) {
          let i = this,
            r,
            o;
          if (i.oe) return ((i.pe = !0), e());
          M(I(i._e, n), B(i._e), function (r) {
            if (i.oe) return ((i.pe = !0), e());
            if (r && r.itemList) {
              (i.Pe(r.itemList, t), i.be(i.fe.length));
              const n = {};
              for (const t of i.fe) {
                const e = t.video_id || t.photo_id;
                e && (n[e] = !0);
              }
              let o = Object.keys(n).length;
              if (
                ((i.params?.count < o ||
                  (i.fe[0] && i.params?.time?.from < i.fe[0].date)) &&
                  (i.oe = !0),
                !r.hasMore)
              )
                return ((i.pe = !0), e());
              ((i.de = 500), (i._e.cursor = r.cursor));
            } else {
              if (r && r.cursor && !r.itemList) return e();
              if (((i.de += 1e3), i.de > 5e3)) return e();
            }
            setTimeout(function () {
              i.xe(t, e, n);
            }, i.de);
          });
        }
        Pe(t, e) {
          let n = this;
          t.forEach(function (t, i) {
            try {
              let i, r, o;
              if (e) i = t.video.downloadAddr;
              else
                try {
                  t.video.bitrateInfo &&
                    (y().J(t.video.bitrateInfo, "Bitrate", !0),
                    (i = t.video.bitrateInfo[0].PlayAddr.UrlList[0]));
                } catch (t) {}
              i = i || t.video.playAddr;
              let s = t.author && t.author.uniqueId,
                a;
              if (
                (!i &&
                  t.imagePost &&
                  t.imagePost.images &&
                  ((o = y().xt(t.imagePost.images)),
                  (r = y().Pt(t.imagePost.images))),
                !i && !o)
              )
                return;
              try {
                ((a = {
                  video_id: i && t.video?.id ? t.video.id : null,
                  photo_id: o && t.id ? t.id : null,
                  video_url: i,
                  photo_url: o,
                  photo_urls: r,
                  date: t.createTime,
                  title: (
                    (t.contents && t.contents[0] && t.contents[0].desc) ||
                    t.desc
                  ).trim(),
                  author: s,
                }),
                  r &&
                    (a.title =
                      (
                        (t.contents && t.contents[0] && t.contents[0].desc) ||
                        t.desc
                      ).trim() + u().h));
              } catch (t) {}
              a.photo_urls
                ? a.photo_urls.forEach((t, e) => {
                    let i = JSON.parse(JSON.stringify(a));
                    ((i.photo_url = t),
                      (i.title += "" + (e + 1)),
                      delete i.photo_urls,
                      n.fe.push(i));
                  })
                : n.fe.push(a);
            } catch (t) {}
          });
        }
      }
      var D = n(11),
        U = n.n(D),
        z = n(12),
        R = n.n(z),
        N = n(1),
        Z = n.n(N);
      function W(t, e = 16) {
        let n = "",
          i = t.length;
        for (let r = 0; r < e; r++)
          n += t.charAt(Math.floor(Math.random() * i));
        return n;
      }
      const H = {
          Ae(t) {
            if (
              ((t.filename_by_title = t.filename_by_title
                ? t.filename_by_title
                : Z().t(
                    t.video_url || t.photo_url,
                    t.author,
                    t.title,
                    !!t.video_url,
                    t.video_id || t.photo_id,
                  )),
              (t.filename_by_url = t.filename_by_url
                ? t.filename_by_url
                : Z().t(
                    t.video_url || t.photo_url,
                    t.author,
                    null,
                    !!t.video_url,
                    t.video_id || t.photo_id,
                  )),
              (t.filename_by_title = t.filename_by_title.replace(u().h, u().N)),
              (t.filename_by_url = t.filename_by_url.replace(u().h, u().N)),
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
          Oe(t, e, n, i = "aweme/detail") {
            let r = u().Fe,
              o = "v1",
              s = 1180,
              a = "trill",
              c = Math.round(Date.now() / 1e3),
              f = {
                aweme_id: t,
                version_name: e,
                version_code: n,
                build_number: e,
                manifest_version_code: n,
                update_version_code: n,
                openudid: W("0123456789abcdef", 16),
                uuid: W("0123456789", 16),
                _rticket: 1e3 * c,
                ts: c,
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
                app_name: a,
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
              `https://${r}/aweme/${o}/${i}/` +
              Object.keys(f)
                .map((t, e) => `${e > 0 ? "&" : "?"}${t}=${f[t]}`)
                .join("")
            );
          },
          Ie: (t) =>
            new Promise((e, n) => {
              fetch(t)
                .then((t) => t.json())
                .then((t) => e(t))
                .catch((t) => n(t));
            }),
        },
        G = "_bulk";
      class V {
        Le = null;
        Be = 0;
        je = 3;
        Me = !1;
        Te = 0;
        De = 0;
        Ue = 0;
        ze = 0;
        Re;
        Ne = [];
        Ze = function () {};
        We = function () {};
        He = function () {};
        constructor(t) {
          ((this.Ze = t.onStep), (this.We = t.onFinish), (this.He = t.onError));
        }
        me(t) {
          ((this._list = t),
            (this.Te = this._list.length),
            (this._postFix = G),
            (this.Re = "author"),
            t[0] && t[0].author && (this.Re = String(t[0].author).replace(/^@/, "")),
            (this._prefixName += this.Re),
            this.Ge());
        }
        async Ge() {
          for (
            this.Le = new (U())(), this.ze++;
            this._list.length > 0 && !this.Ve();
          ) {
            if (this.Me) return;
            let t = this._list.shift();
            t = H.Ae(t);
            let e = await this.Je(t);
            if (this.Me) return;
            if (e) {
              this.Be += e.byteLength;
              let n = Z().t(
                t.video_url || t.photo_url,
                t.author || this.Re,
                t.title,
                !!t.video_url,
                t.video_id || t.photo_id,
              );
              (this.Ne.includes(n) &&
                (n = Z().t(
                  t.video_url || t.photo_url,
                  t.author || this.Re,
                  null,
                  !!t.video_url,
                  t.video_id || t.photo_id,
                )),
                this.Ne.push(n),
                this.Ne,
                this.Le.file(`${this.Re}/${t.filename_by_title}`, e, { binary: !0 }),
                this.De++,
                this.Ze());
            } else this.Ue++;
          }
          if (5 * this.Ue > this.De) return this.He();
          const t = this;
          this.qe(function (e) {
            if (e.error) return t.He();
            ((t.Be = 0), t._list.length ? t.Ge() : t.We());
          });
        }
        qe(t) {
          let e = this;
          this.Le.generateAsync({ type: "blob" }).then(
            function (n) {
              let i = new Date(),
                r = `${i.getFullYear()}_${("0" + (+i.getMonth() + 1)).slice(-2)}_${("0" + i.getDate()).slice(-2)}_${e._postFix}_${e.ze}.zip`;
              (R()(n, r), t({ success: 1 }));
            },
            function (e) {
              t({ error: 1 });
            },
          );
        }
        async Je(t, e) {
          const n = this;
          return fetch(t.video_url || t.photo_url, t?.fetch_opt)
            .then(function (t) {
              return t.arrayBuffer();
            })
            .catch(function (i) {
              return (e = e || 0) < n.je ? n.Je(t, ++e) : null;
            });
        }
        Ve() {
          let t;
          return (
            (performance.memory.jsHeapSizeLimit -
              performance.memory.totalJSHeapSize) /
              2 <
            this.Be
          );
        }
        Ee() {
          ((this.Me = !0), (this.Le = null));
        }
      }
      function J(t) {
        ((t.className = t.dataset.classes),
          (t.innerHTML =
            '<div class="ttbd_checkbox">\t\t\n\t\t\t<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">\n\t\t\t\t<g filter="url(#filter0_d_1614_1317)">\n\t\t\t\t\t<path class="base-check" d="M5 6C5 4.89543 5.89543 4 7 4H21C22.1046 4 23 4.89543 23 6V20C23 21.1046 22.1046 22 21 22H7C5.89543 22 5 21.1046 5 20V6Z" fill="#fff"/>\n\t\t\t\t\t<path d="M7 4.5H21C21.8284 4.5 22.5 5.17157 22.5 6V20C22.5 20.8284 21.8284 21.5 21 21.5H7C6.17157 21.5 5.5 20.8284 5.5 20V6C5.5 5.17157 6.17157 4.5 7 4.5Z" stroke="#1C3EFF"/>\n\t\t\t\t</g>\n\t\t\t\t<path class="symbol-check" fill-rule="evenodd" clip-rule="evenodd" d="M12.415 17.2713L8.5 13.3917L9.90393 12.0054L12.415 14.4899L17.9578 9L19.3618 10.3951L12.415 17.2713Z" fill="white"/>\n\t\t\t\t<defs> <filter id="filter0_d_1614_1317" x="0" y="0" width="28" height="28" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"> <feFlood flood-opacity="0" result="BackgroundImageFix"/> <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/> <feOffset dy="1"/> <feGaussianBlur stdDeviation="2.5"/> <feComposite in2="hardAlpha" operator="out"/> <feColorMatrix type="matrix" values="0 0 0 0 0.0226968 0 0 0 0 0.0620104 0 0 0 0 0.285173 0 0 0 0.3 0"/> <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1614_1317"/> <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1614_1317" result="shape"/> </filter> </defs>\n\t\t\t</svg>\n\n\t\t</div>\n</strong>'));
      }
      function q(t) {
        this.addEventListener("click", function (e) {
          (e.stopPropagation(),
            e.preventDefault(),
            this.classList.contains("preload") ||
              this.classList.contains("success") ||
              this.classList.contains("error") ||
              t());
        });
      }
      const K = {
          listId: {},
          lastUser: null,
          clearInterval: null,
          Ke: function (t = !1) {
            let e = this,
              n = window.location.href;
            const i = void 0;
            let r = n.match(/\/@[\w.]+/)[0] || null;
            ((r = r.replace("/", "")),
              r != this.lastUser && (this.listId = {}),
              (this.lastUser = r),
              t &&
                (document
                  .querySelectorAll(
                    ".bar-item-wrapper.ttbd_grid .ttbd_checkbox.checked",
                  )
                  .forEach((t) => {
                    t.classList.remove("checked");
                  }),
                (this.listId = {})),
              document
                .querySelectorAll(
                  ".bar-item-wrapper.ttbd_grid .ttbd_checkbox.ttbd_checkbox_hidden",
                )
                .forEach((t) => {
                  t.classList.remove("ttbd_checkbox_hidden");
                }),
              null === this.clearInterval &&
                ((this.clearInterval = setInterval(() => {
                  (document
                    .querySelectorAll(
                      'a[href*="/video/"]:not([data-ttbd_mark])',
                    )
                    .forEach(function (t) {
                      e.setCheckboxOnVideo(t);
                    }),
                    document
                      .querySelectorAll(
                        'a[href*="/photo/"]:not([data-ttbd_mark])',
                      )
                      .forEach(function (t) {
                        e.setCheckboxOnPhoto(t);
                      }),
                    n !== window.location.href &&
                      (clearInterval(e.clearInterval),
                      (e.clearInterval = null)));
                }, 1e3)),
                setTimeout(() => {
                  if (Object.keys(this.listId).length > 0) {
                    let t = document.querySelector(
                        ".ttbd_user_download.markedProcess .counter",
                      ),
                      e = document.querySelector(".marked_sub .marked_count");
                    (t &&
                      (t.innerHTML =
                        "(" + Object.keys(this.listId).length + ")"),
                      e && (e.innerHTML = Object.keys(this.listId).length));
                  }
                }, 1100)));
          },
          isSimilarUser() {
            let t;
            const e = void 0;
            let n = window.location.href.match(/\/@[\w.]+/)[0] || null;
            return ((n = n.replace("/", "")), n === this.lastUser);
          },
          setCheckboxOnVideo: function (t) {
            if (((t.dataset.ttbd_mark = "1"), t.offsetHeight < 50)) return;
            let n = y().kt(t),
              i = t.href;
            n.setAttribute("data-ttbd_parent", "1");
            let r = null,
              o = y().Et(t, e()._grid_page_title_container);
            o && (r = o.innerText.trim());
            let s = location.href.match(/(@[\w.]+)/);
            ((s = s && s[1]),
              !s && i && ((s = i.match(/(@[\w.]+)/)), (s = s && s[1])));
            let a = i.match(/\/video\/(\d+)/);
            if (
              ((a = a && a[0]),
              a && document.querySelector('[data-ttbd_videoid="' + a + '"]'))
            )
              return;
            n.setAttribute("data-ttbd_videoid", a);
            let u = this.Xe(),
              c = this;
            (u.ct(function () {
              c.Ye(a, u);
            }),
              n.prepend(u),
              this.listId[a] &&
                u.querySelector(".ttbd_checkbox").classList.toggle("checked"),
              n.closest('[data-e2e="user-post-item-desc"]') &&
                (n.closest(
                  '[data-e2e="user-post-item-desc"]',
                ).parentNode.style.position = "relative"));
          },
          setCheckboxOnPhoto: function (t) {
            if (((t.dataset.ttbd_mark = "1"), t.offsetHeight < 50)) return;
            let n = y().kt(t),
              i = t.href;
            n.setAttribute("data-ttbd_parent", "1");
            let r = null,
              o = y().Et(t, e()._grid_page_title_container);
            o && (r = o.innerText.trim());
            let s = location.href.match(/(@[\w.]+)/);
            ((s = s && s[1]),
              !s && i && ((s = i.match(/(@[\w.]+)/)), (s = s && s[1])));
            let a = i.match(/\/photo\/(\d+)/);
            if (
              ((a = a && a[0]),
              a && document.querySelector('[data-ttbd_audioid="' + a + '"]'))
            )
              return;
            n.setAttribute("data-ttbd_audioid", a);
            let u = this.Xe(),
              c = this;
            (u.ct(function () {
              c.Ye(a, u);
            }),
              n.prepend(u),
              this.listId[a] &&
                u.querySelector(".ttbd_checkbox").classList.toggle("checked"),
              n.closest('[data-e2e="user-post-item-desc"]') &&
                (n.closest(
                  '[data-e2e="user-post-item-desc"]',
                ).parentNode.style.position = "relative"));
          },
          Ye: function (t, e) {
            let n = document.querySelector(
                ".ttbd_user_download.markedProcess .counter",
              ),
              i = document.querySelector(".marked_sub .marked_count");
            if (!n) return;
            let r = !0;
            (t.includes("photo") &&
              (r = e
                .closest("a[data-ttbd_parent]")
                .querySelector("picture img").src),
              e.querySelector(".ttbd_checkbox").classList.toggle("checked"),
              e.querySelector(".ttbd_checkbox").classList.contains("checked")
                ? (this.listId[t] = r)
                : delete this.listId[t],
              (n.innerHTML = "(" + Object.keys(this.listId).length + ")"),
              (i.innerHTML = " " + Object.keys(this.listId).length));
          },
          Xe: function () {
            let t = document.createElement("div");
            return (
              (t.dataset.classes = "bar-item-wrapper ttbd_grid"),
              (t.ct = q),
              J(t),
              t
            );
          },
          ae(t = !1) {
            if (
              (document
                .querySelectorAll(
                  ".bar-item-wrapper.ttbd_grid .ttbd_checkbox.checked",
                )
                .forEach((t) => {
                  t.classList.remove("checked");
                }),
              t)
            )
              return;
            this.listId = {};
            let e = document.querySelector(
                ".ttbd_user_download.markedProcess .counter",
              ),
              n = document.querySelector(".marked_sub .marked_count");
            ((e.innerHTML = "(" + Object.keys(this.listId).length + ")"),
              (n.innerHTML = Object.keys(this.listId).length));
          },
          Qe(t = !1) {
            (document
              .querySelectorAll(".bar-item-wrapper.ttbd_grid")
              .forEach((t) => {
                t.remove();
              }),
              document.querySelectorAll("a[data-ttbd_mark]").forEach((t) => {
                delete t.dataset.ttbd_mark;
              }),
              document.querySelectorAll("a[data-ttbd_parent]").forEach((t) => {
                delete t.dataset.ttbd_parent;
              }),
              document.querySelectorAll("a[data-ttbd_videoid]").forEach((t) => {
                delete t.dataset.ttbd_videoid;
              }),
              document.querySelectorAll("a[data-ttbd_audioid]").forEach((t) => {
                delete t.dataset.ttbd_audioid;
              }),
              t && ((this.listId = {}), (this.lastUser = null)),
              clearInterval(this.clearInterval),
              (this.clearInterval = null));
          },
          Ht() {
            document
              .querySelectorAll(".bar-item-wrapper.ttbd_grid .ttbd_checkbox")
              .forEach((t) => {
                t.classList.add("ttbd_checkbox_hidden");
              });
          },
          Wt() {
            if (
              0 ==
              document.querySelectorAll(
                ".bar-item-wrapper.ttbd_grid .ttbd_checkbox",
              ).length
            )
              return void this.Ke();
            document
              .querySelectorAll(".bar-item-wrapper.ttbd_grid .ttbd_checkbox")
              .forEach((t) => {
                t.classList.remove("ttbd_checkbox_hidden");
              });
            let t = document.querySelector(
                ".ttbd_user_download.markedProcess .counter",
              ),
              e = document.querySelector(".marked_sub .marked_count");
            ((t.innerHTML = "(" + Object.keys(this.listId).length + ")"),
              (e.innerHTML = Object.keys(this.listId).length));
          },
        },
        X = {
          tn: !1,
          en: !1,
          nn: !1,
          rn: 0,
          fe: [],
          sn: null,
          an: null,
          un: null,
          cn: null,
          fn: 0,
          ln: null,
          dn: null,
          hn: null,
          _n() {
            let t = this,
              n = document.querySelector(e()._bulk_insert_place_1),
              i = "profile-header";
            if (
              (!n &&
                this.fn > 2 &&
                ((n = document.querySelector(e()._bulk_insert_place_2)),
                (i = "")),
              !n &&
                this.fn > 4 &&
                ((n = document.querySelector(e()._bulk_insert_place_3)),
                (i = ""),
                n))
            ) {
              const o = n.querySelector(e()._bulk_insert_place_before_child);
              if (o)
                return (
                  (this.fn = 0),
                  (this.tn = !0),
                  (this.sn = r()(i)),
                  n.insertBefore(this.sn, o),
                  this.sn.ct(t.pn.bind(this)),
                  void this.vn()
                );
            }
            if (n)
              return (
                (this.fn = 0),
                (this.tn = !0),
                (this.sn = r()(i)),
                (this.dn = this.dn || K),
                "profile-header" === i
                  ? n.prepend(this.sn)
                  : n.appendChild(this.sn),
                this.sn.dt(i, n),
                this.sn.ct(t.pn.bind(this)),
                this.vn(),
                chrome.runtime.sendMessage(
                  { action: "isBulkInProcess" },
                  (e) => e && t.st(),
                ),
                this.dn
              );
            this.fn++;
          },
          vn() {
            let t;
            document.querySelector(".ttbd_modal_user.markedHide") &&
            this.dn.isSimilarUser() &&
            "marked" === b.Zt
              ? (this.sn.ot(), this.dn.Wt())
              : this.dn.isSimilarUser() || (b.ut(), (this.hn = !1));
          },
          bn() {
            this.tn && b.ce();
          },
          st() {
            this.tn && b.ee();
          },
          Qe() {
            this.tn &&
              (this.mn(), this.sn.ut(), (this.sn = null), (this.tn = !1));
          },
          mn(t = null) {
            (this.en &&
              (clearInterval(this.ln),
              (this.en = !1),
              (this.nn = !1),
              (this.rn = 0),
              this.sn.nt(),
              this.un.disconnect(),
              (this.un = null),
              (this.an = null),
              (this.cn = null)),
              this.dn && this.dn.Qe(!0),
              t && (this.sn.ft(t), this.sn.lt()));
          },
          pn() {
            let t = this;
            ((t.an = new T()),
              (b.checkboxModule = this.dn),
              (b.bulkButtonModule = this.sn),
              b.Wt({
                countHandler: (e, n) => t.an.Ce(e, n),
                dateHandler: (e, n) => t.an.ye(e, n),
                preparseDataStop: () => t.an.Ee(),
                markedHandler: () => {
                  ((t.hn = !0), K.Ke(!0), t.sn.ot());
                },
                markedClear: () => {
                  (t.sn.nt(), K.Ht());
                },
                checkboxModule: K,
                parseStartCallback: (e) => (
                  (t.en = !0),
                  t.wn(),
                  (b.Zt = "base"),
                  t.sn.X(),
                  K.ae(!0),
                  b.ut(),
                  (t.hn = !1),
                  t.an.me(e).then((e) => t.gn(e))
                ),
              }));
          },
          async gn(t) {
            this.fe = t.downloadList;
            let e = this,
              n;
            if (t.count) {
              const e = {};
              let n = 0;
              this.fe = this.fe.filter((i) => {
                const r = i.video_id || i.photo_id;
                return (
                  !!r && (!!e[r] || (n < t.count && ((e[r] = !0), n++, !0)))
                );
              });
            } else
              t.time
                ? (this.fe = this.fe.filter(
                    (e) => e.date > t.time.from && e.date < t.time.to,
                  ))
                : t.markedList && (this.fe = await this.updListById(t));
            ((n = this.fe.length),
              n
                ? (this.yn(),
                  this.sn.Y({
                    count: n,
                    cancelCallback: () => {
                      (e.cn.Ee(), e.mn());
                    },
                  }))
                : e.mn("no_dates_video"));
          },
          kn(t) {
            ((this.fe = t),
              (this.$n = { it: () => {}, tt: () => {} }),
              (this.sn = {
                it: () => {},
                ut: () => {},
                st: () => {},
                nt: () => {},
                et: () => {},
                tt: () => {},
              }),
              this.yn());
          },
          updListById(t) {
            let e = this;
            return new Promise((n) => {
              e.an.$e(t).then((t) => {
                n(t.list);
              });
            });
          },
          wn() {
            let t = this;
            ((t.un = chrome.runtime.connect({
              name: `bulk_download_${Math.random().toString()}`,
            })),
              (t.ln = setInterval(function () {
                t.un.postMessage("ping");
              }, 2e4)),
              t.un.onMessage.addListener(function (t) {}),
              t.un.onDisconnect.addListener(() => {
                (clearInterval(t.ln),
                  t.en && (t.wn(), t.nn && t.Cn(t.fe.slice(t.rn))));
              }));
          },
          yn() {
            ((this.cn = new V({
              onStep: this.be.bind(this),
              onFinish: this.We.bind(this),
              onError: this.He.bind(this),
            })),
              this.cn.me(this.fe));
          },
          Cn() {
            let t = this;
            ((t.nn = !0),
              t.un.postMessage({ action: "start", downloadList: t.fe }),
              t.un.onMessage.addListener((e) => {
                "step" === e.type ? t.be() : "finish" === e.type && t.We();
              }));
          },
          be() {
            (this.rn++, this.sn.tt(this.rn));
          },
          We() {
            (this.mn(), this.sn.it());
          },
          He(t) {
            (b.Ht(), this.mn(), this.sn.rt());
          },
        };
      var Y = n(13),
        Q = n.n(Y),
        tt = n(14),
        et = n.n(tt);
      function nt(t) {
        t.className = t.dataset.classes;
        let e = Math.floor(1e5 * Math.random());
        t.innerHTML = `<div class="ttbd_download">\n\t\t\t<svg class="base-svg" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">\n\t\t\t\t<path fill="white" d="M0 19.2C0 12.4794 0 9.11905 1.30792 6.55211C2.4584 4.29417 4.29417 2.4584 6.55211 1.30792C9.11905 0 12.4794 0 19.2 0H28.8C35.5206 0 38.8809 0 41.4479 1.30792C43.7058 2.4584 45.5416 4.29417 46.6921 6.55211C48 9.11905 48 12.4794 48 19.2V28.8C48 35.5206 48 38.8809 46.6921 41.4479C45.5416 43.7058 43.7058 45.5416 41.4479 46.6921C38.8809 48 35.5206 48 28.8 48H19.2C12.4794 48 9.11905 48 6.55211 46.6921C4.29417 45.5416 2.4584 43.7058 1.30792 41.4479C0 38.8809 0 35.5206 0 28.8V19.2Z" fill-opacity="0.6"/>\n\t\t\t\t<g clip-path="url(#clip0_623_${e})">\n\t\t\t\t\t<path fill="#ED33AD" d="M42.7774 5.22183C39.5558 2 34.3701 2 23.9993 2C13.6284 2 8.44299 2 5.22118 5.22183C3.5547 6.88829 2.7502 9.08013 2.36182 12.2432C3.52929 10.9437 4.93208 9.86122 6.50728 9.05861C8.22653 8.18259 10.0675 7.82736 12.1058 7.66082C14.0751 7.49993 16.4982 7.49996 19.4611 7.5H28.5375C31.5005 7.49996 33.9235 7.49993 35.8928 7.66082C37.9313 7.82736 39.7722 8.18259 41.4913 9.05861C43.0665 9.86122 44.4695 10.9437 45.6368 12.2432C45.2485 9.08013 44.4439 6.88829 42.7774 5.22183Z"/>\n\t\t\t\t\t<rect fill="white" x="12.8201" y="15.75" width="22" height="24.75" />\n\t\t\t\t\t<path class="paint-blue" fill="url(#paint0_linear_623_${e})" fill-rule="evenodd" clip-rule="evenodd" d="M2 28.4C2 22.2394 2 19.1592 3.19893 16.8061C4.25353 14.7363 5.93633 13.0535 8.00611 11.999C10.3591 10.8 13.4394 10.8 19.6 10.8H28.4C34.5607 10.8 37.6409 10.8 39.994 11.999C42.0638 13.0535 43.7465 14.7363 44.801 16.8061C46 19.1592 46 22.2394 46 28.4C46 34.5607 46 37.6409 44.801 39.994C43.7465 42.0638 42.0638 43.7466 39.994 44.801C37.6409 46 34.5607 46 28.4 46H19.6C13.4394 46 10.3591 46 8.00611 44.801C5.93633 43.7466 4.25353 42.0638 3.19893 39.994C2 37.6409 2 34.5607 2 28.4Z"/>\n\t\t\t\t</g>\n\t\t\t\t<path class="arrow-vert" stroke="white" d="M24.0005 20.4V31.9" stroke-width="3" stroke-linecap="round"/>\n\t\t\t\t<path class="arrow-angel"  stroke="white" d="M18 29L23.7883 34.7879C23.9055 34.905 24.0955 34.905 24.2126 34.7879L30 29" stroke-width="3" stroke-linecap="round"/>\n\t\t\t<defs>\n\t\t\t<linearGradient id="paint0_linear_623_${e}" x1="2" y1="11" x2="46" y2="46" gradientUnits="userSpaceOnUse">\n\t\t\t\t<stop stop-color="#0026FF"/>\n\t\t\t\t<stop offset="1" stop-color="#001DC5"/>\n\t\t\t</linearGradient>\n\t\t\t <linearGradient id="paint0_hover" x1="2" y1="11" x2="46" y2="46" gradientUnits="userSpaceOnUse">\n\t\t\t\t<stop stop-color="#1F41FF" />\n\t\t\t\t<stop offset="1" stop-color="#1638FF" />\n\t\t\t</linearGradient>\n\t\t\t<clipPath id="clip0_623_${e}">\n\t\t\t\t<rect fill="white" width="44" height="44" transform="translate(2 2)"/>\n\t\t\t</clipPath>\n\t\t\t</defs>\n\t\t\t</svg>\n\n\t\t\t\n\t\t\t\n\t\t</div>\n<strong class="bar-item-text engagement-text-v23" title="${chrome.i18n.getMessage("download")}">&nbsp;\n<span class="abs">${chrome.i18n.getMessage("download")}</span>\n</strong>`;
      }
      function it(t) {
        let e = document.createElement("img");
        ((e.src = chrome.runtime.getURL("assets/images/preloader.svg")),
          e.classList.add("preloader-svg"),
          t.querySelector(".ttbd_download").appendChild(e),
          t.classList.add("preload"));
      }
      function rt(t) {
        this.addEventListener("click", function (e) {
          (e.stopPropagation(),
            e.preventDefault(),
            this.classList.contains("preload") ||
              this.classList.contains("success") ||
              this.classList.contains("error") ||
              (it(this), t()));
        });
      }
      const ot = function (t) {
          let e;
          switch (t) {
            case u().m:
              e = "ttbd_svideo";
              break;
            case u().k:
              e = "ttbd_grid";
              break;
            case u().$:
              e = "ttbd_single";
              break;
            case u().C:
              e = "ttbd_4bvideo";
              break;
            case u().A:
              e = "ttbd_embed";
              break;
            case u().O:
              e = "ttbd_popup";
              break;
            case u().I:
              e = "ttbd_explore";
              break;
          }
          let n = document.createElement("div");
          return (
            (n.dataset.classes = `bar-item-wrapper ${e}`),
            (n.ct = rt),
            nt(n),
            n
          );
        },
        st = function (t) {
          t.classList.add("success");
          let e = document.createElement("img");
          ((e.src = chrome.runtime.getURL("assets/images/success.svg")),
            e.classList.add("success-svg"),
            t.querySelector(".ttbd_download").appendChild(e),
            setTimeout(function (e) {
              document.body.contains(t) && nt(t);
            }, 5e3));
        },
        at = function (t) {
          t.classList.add("error");
          let e = document.createElement("img");
          ((e.src = chrome.runtime.getURL("assets/images/error.svg")),
            e.classList.add("error-svg"),
            t.querySelector(".ttbd_download").appendChild(e),
            setTimeout(function (e) {
              document.body.contains(t) && nt(t);
            }, 5e3));
        },
        ut = function (t) {
          nt(t);
          const e = document.createElement("div");
          ((e.className = "open_video_msg"),
            t.querySelector(".ttbd_download").appendChild(e),
            setTimeout(function (e) {
              document.body.contains(t) && nt(t);
            }, 5e3));
        },
        ct = function (t) {
          nt(t);
        },
        ft = {
          Sn: function (t, e) {
            let n = this;
            Promise.resolve()
              .then(() =>
                t.video_url || t.photo_url
                  ? t
                  : n
                      .En(t)
                      .then((t) =>
                        t && "error" !== t.status && t.downloadObject
                          ? t.downloadObject
                          : Promise.reject(t),
                      ),
              )
              .then((t) => {
                ((t = H.Ae(t)), this.xn(t, e));
              });
          },
          Pn: (t) =>
            new Promise((e, n) => {
              ((t = H.Ae(t)),
                chrome.runtime.sendMessage(
                  { action: "dataWithoutWatermark", videoId: t.str_id },
                  function (i) {
                    if (!i.success) return void n();
                    let r = i.data;
                    const o = [
                      "play_addr",
                      "play_addr_h264",
                      "play_addr_bytevc1",
                      "download_addr",
                    ];
                    let s = [],
                      a = !1;
                    if (r && r.aweme_list)
                      for (const e in r.aweme_list) {
                        let n = r.aweme_list[e];
                        if (n.aweme_id === t.str_id)
                          for (const t in o) {
                            if (!0 === a) break;
                            n &&
                              n.video &&
                              n.video[o[t]] &&
                              n.video[o[t]].url_list &&
                              n.video[o[t]].url_list[0] &&
                              ((s = n.video[o[t]].url_list), (a = !0));
                          }
                      }
                    (0 == s.length && n(), (t.video_url = s[0]), e(t));
                  },
                ));
            }),
          An: function (t, e) {
            chrome.runtime.sendMessage(
              { action: "download", downloadObject: t },
              e,
            );
          },
          En: function (t) {
            return chrome.runtime.sendMessage({
              action: "updateUrl",
              downloadObject: t,
            });
          },
          xn: function (t, e) {
            const n = this;
            if (!t || (!t.video_url && !t.photo_url))
              return e({ status: "error" });
            let i = t.video_url || t.photo_url;
            n.On(t)
              .then((e) => ((t = e), fetch(i, t?.fetch_opt)))
              .then((t) => t.blob())
              .then((i) => {
                ((t.blob_force = !0),
                  t.video_url
                    ? (t.video_url = URL.createObjectURL(i, {
                        type: "video/mp4",
                      }))
                    : (t.photo_url = URL.createObjectURL(i, {
                        type: "image/jpeg",
                      })),
                  n.An(t, e));
              })
              .catch((t) => {
                e({ status: "error" });
              });
          },
          On(t) {
            if (!t.photo_url_list) return Promise.resolve(t);
            const e = t.photo_url_list.map((t) =>
              fetch(t).then((t) => t.blob()),
            );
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
          },
        },
        lt = {
          rule: [4, 8, 12, 30, 45],
          Fn() {
            let t = this;
            chrome.storage.local.get(["rate_count", "rate_done"], (e) => {
              ((e.rate_count = e.rate_count || 0),
                (e.rate_count = e.rate_count < 100 ? e.rate_count : 0),
                e.rate_count++,
                !e.rate_done &&
                  t.rule.includes(e.rate_count) &&
                  (document.querySelector("body").append(t.In()), t.Ln()),
                chrome.storage.local.set({ rate_count: e.rate_count }));
            });
          },
          In() {
            let t = document.createElement("div");
            return (
              t.classList.add("ttbd_popover"),
              t.classList.add("hide"),
              (t.innerHTML = `\n    <div class="ttbd_rate">${chrome.i18n.getMessage("rate_ext")}</div>\n    <div class="ttbd_tell">${chrome.i18n.getMessage("rate_ext_desc")}</div>\n    \n    <div class="ttbd_stars">\n      <div class="ttbd_star" data-val="1"></div>\n      <div class="ttbd_star" data-val="2"></div>\n      <div class="ttbd_star" data-val="3"></div>\n      <div class="ttbd_star" data-val="4"></div>\n      <div class="ttbd_star" data-val="5"></div>\n    </div>\n    `),
              t
            );
          },
          Ln() {
            (setTimeout(() => {
              document.querySelector(".ttbd_popover").classList.remove("hide");
            }, 300),
              document.querySelectorAll(".ttbd_star").forEach((t, e) => {
                t.addEventListener("click", (t) => {
                  (document
                    .querySelectorAll(".ttbd_star")
                    .forEach((t) => t.classList.remove("focus")),
                    t.target.classList.add("focus"),
                    t.target.parentElement.classList.add("focused"),
                    t.target.dataset.val > 3
                      ? chrome.runtime.sendMessage({ action: "openStore" })
                      : document
                          .querySelector(".ttbd_popover")
                          .classList.add("hide"),
                    chrome.storage.local.set({ rate_done: !0 }),
                    setTimeout(
                      () => document.querySelector(".ttbd_popover").remove(),
                      2e3,
                    ));
                });
              }));
          },
        };
      var dt = n(15),
        ht = n.n(dt);
      let _t = [];
      function pt(t) {
        const n = y().St(t, e()._player_button);
        if (!n) return;
        t.dataset.ttbd_mark = "1";
        const i = function () {
            const n = t.querySelector(e()._feed_page_id_container);
            let i = n && n.getAttribute(e()._feed_page_id_attribute);
            ((i = i && i.match(new RegExp(e()._feed_page_id_regex))),
              (i = i && i[0]));
            const o = t.querySelector('a[href*="/@"]');
            let a = o && o.href.match(/(@\w+)/),
              u;
            ((a = a && a[0]),
              i && a && (u = `https://www.tiktok.com/${a}/video/${i}`));
            const c = y().Et(s, e()._feed_page_title_container);
            let f = null;
            c && (f = c.innerText.trim());
            const l = y().gt(s),
              d = et().zt(l);
            let h;
            (s?.src
              ? (h = s.src)
              : s &&
                s.querySelector("source") &&
                (h = s.querySelector("source").src),
              h && 0 === h.indexOf("blob:") && (h = null),
              (r.video_url = h),
              (r.post_url = u),
              (r.poster = d),
              (r.title = f),
              (r.author = a),
              (r.video_id = i),
              _t.push(r));
          },
          r = {};
        let o = ot(u().m);
        (o.ct(function () {
          if (r.video_url || r.post_url || r.photo_url) yt(r, o);
          else {
            const e = t.querySelector('[data-e2e="comment-icon"]');
            if (e) {
              const t = document.createElement("style");
              let n = !1;
              ((ht().in_process = !0),
                (t.innerText =
                  "[class*=DivBrowserModeContainer]{display: none;}"));
              const i = document.body.getAttribute("style");
              document.head.appendChild(t);
              const s = window.location.href;
              let a = setInterval(() => {
                if (
                  (document.body.classList.remove("hidden"),
                  document.body.setAttribute("style", i),
                  window.location.href !== s)
                ) {
                  (window.location.href.match(/\/video\/(\d+)\/?$/) &&
                    ((n = !0), (r.post_url = window.location.href), yt(r, o)),
                    clearInterval(a),
                    history.back());
                  let e = setInterval(() => {
                    document.activeElement.blur();
                  }, 10);
                  (setTimeout(function () {
                    clearInterval(e);
                  }, 100),
                    setTimeout(() => {
                      ((ht().in_process = !1), t.remove());
                    }, 2e3));
                }
              }, 10);
              (e.click(),
                setTimeout(() => {
                  n || (clearInterval(a), ut(o));
                }, 3e3));
            } else ut(o);
          }
        }),
          n.prepend(o));
        let s = t.querySelector("video");
        if (
          s &&
          (s.src ||
            (s.querySelector("source") && s.querySelector("source").src))
        )
          return void i();
        let a = new MutationObserver(function (e) {
          e.forEach(function (e) {
            e.addedNodes.length &&
              ((s = t.querySelector("video")),
              s &&
                (s.src ||
                  (s.querySelector("source") &&
                    s.querySelector("source").src)) &&
                (a && a.disconnect && a.disconnect(), i(), (a = null)));
          });
        });
        a.observe(t, { childList: !0, subtree: !0 });
      }
      function vt(t) {
        if (((t.dataset.ttbd_mark = "1"), t.offsetHeight < 50)) return;
        let n = y().kt(t),
          i = t.href;
        const r = function () {
          if (d.src && 0 === d.src.indexOf("http"))
            ((f.poster = d.src), _t.push(f));
          else {
            const t = Math.floor(1e3 * Math.random());
            let e = new MutationObserver(function (t) {
              t.forEach(function (t) {
                "src" === t.attributeName &&
                  d.src &&
                  0 === d.src.indexOf("http") &&
                  (e.disconnect(), (e = null), (f.poster = d.src), _t.push(f));
              });
            });
            e.observe(d, { attributes: !0 });
          }
        };
        n.setAttribute("data-ttbd_parent", "1");
        let o = null,
          s = y().Et(t, e()._grid_page_title_container);
        s && (o = s.innerText.trim());
        let a = location.href.match(/(@[\w.]+)/);
        ((a = a && a[1]),
          !a && i && ((a = i.match(/(@[\w.]+)/)), (a = a && a[1])));
        let c = i.match(/\/video\/(\d+)/);
        if (
          ((c = c && c[0]),
          c && document.querySelector('[data-ttbd_videoid="' + c + '"]'))
        )
          return;
        n.setAttribute("data-ttbd_videoid", c);
        let f = {
            video_url: null,
            post_url: i,
            title: o,
            author: a,
            video_id: c,
          },
          l = n.querySelector("picture"),
          d = n.querySelector("img");
        if (d) r();
        else {
          let t = new MutationObserver(function (e) {
            e.forEach(function (e) {
              e.addedNodes.length &&
                ((d = n.querySelector("img")),
                d && (t.disconnect(), r(), (t = null)));
            });
          });
          t.observe(l, { childList: !0 });
        }
        let h = ot(u().k);
        (h.ct(function () {
          (kt(f, n), yt(f, h));
        }),
          n.prepend(h),
          n.closest('[data-e2e="user-post-item-desc"]') &&
            (n.closest(
              '[data-e2e="user-post-item-desc"]',
            ).parentNode.style.position = "relative"));
      }
      function bt(t) {
        if (((t.dataset.ttbd_mark = "1"), t.offsetHeight < 50)) return;
        let n = y().kt(t),
          i = t.href;
        const r = function () {
          if (d.src && 0 === d.src.indexOf("http"))
            ((f.poster = d.src), (f.photo_url = d.src), _t.push(f));
          else {
            const t = Math.floor(1e3 * Math.random());
            let e = new MutationObserver(function (t) {
              t.forEach(function (t) {
                "src" === t.attributeName &&
                  d.src &&
                  0 === d.src.indexOf("http") &&
                  (e.disconnect(),
                  (e = null),
                  (f.poster = d.src),
                  (f.photo_url = d.src),
                  _t.push(f));
              });
            });
            e.observe(d, { attributes: !0 });
          }
        };
        n.setAttribute("data-ttbd_parent", "1");
        let o = null,
          s = y().Et(t, e()._grid_page_title_container);
        s && (o = s.innerText.trim());
        let a = location.href.match(/(@[\w.]+)/);
        ((a = a && a[1]),
          !a && i && ((a = i.match(/(@[\w.]+)/)), (a = a && a[1])));
        let c = i.match(/\/photo\/(\d+)/);
        if (
          ((c = c && c[0]),
          c && document.querySelector('[data-ttbd_audioid="' + c + '"]'))
        )
          return;
        n.setAttribute("data-ttbd_audioid", c);
        let f = {
            photo_url: null,
            post_url: i,
            title: o,
            author: a,
            photo_id: c,
          },
          l = n.querySelector("picture"),
          d = n.querySelector("img");
        if (d) r();
        else {
          let t = new MutationObserver(function (e) {
            e.forEach(function (e) {
              e.addedNodes.length &&
                ((d = n.querySelector("img")),
                d && (t && t.disconnect && t.disconnect(), r(), (t = null)));
            });
          });
          t.observe(l, { childList: !0 });
        }
        let h = ot(u().k);
        (h.ct(function () {
          yt(f, h);
        }),
          n.prepend(h),
          n.closest('[data-e2e="user-post-item-desc"]') &&
            (n.closest(
              '[data-e2e="user-post-item-desc"]',
            ).parentNode.style.position = "relative"));
      }
      function mt(t) {
        t.dataset.ttbd_mark = "1";
        let n = t.src;
        if ((n.includes("blob:") && (n = null), n && n.includes("audio_mpeg")))
          return;
        let i = y().yt(t);
        if (i.className.includes("DivItemContainer")) return;
        let r = window.location.href.replace(/\?.*/, ""),
          o = et().zt(i),
          s = null,
          a = y().Et(t, e()._single_video_title_container);
        a && (s = a.innerText.trim());
        let c = location.href.match(/(@[\w.]+)/);
        c = c && c[1];
        let f = r.match(/\/video\/(\d+)/);
        f = f && f;
        let l = {
            video_url: n,
            post_url: r,
            poster: o,
            title: s,
            author: c,
            video_id: f,
          },
          d = y().Ct(t, e()._player_button);
        if (d && !d.querySelector(".ttbd_4bvideo, .ttbd_single")) {
          let t;
          d.querySelectorAll("button").length === d.childElementCount
            ? ((d.style.overflow = "inherit"), (t = u().C))
            : (t = u().$);
          let e = ot(t);
          (e.ct(function () {
            (kt(l, i), yt(l, e));
          }),
            d.prepend(e));
        }
        _t.push(l);
      }
      function wt(t) {
        ((t.dataset.ttbd_mark = "1"),
          t.dataset.ttbd_try
            ? (t.dataset.ttbd_try = t.dataset.ttbd_try - 1)
            : (t.dataset.ttbd_try = 4));
        const n = new Set();
        t.querySelectorAll("img").forEach((t) => {
          n.add(t.src);
        });
        let i = Array.from(n),
          r = window.location.href.replace(/\?.*/, ""),
          o = null,
          s = y().Et(t, e().Bn);
        s && (o = s.innerText.trim());
        let a = location.href.match(/(@[\w.]+)/);
        a = a && a[1];
        let c = r.match(/\/photo\/(\d+)/);
        c = c && c[1];
        let f = {
            photo_url: i[0],
            photo_url_list: i,
            post_url: r,
            title: o,
            author: a,
            video_id: c,
          },
          l;
        if (
          ((l = y().Ct(t, e()._player_button)),
          l || (l = y().Ct(t, e()._player_button)),
          l && !l.querySelector(".ttbd_4bvideo, .ttbd_single"))
        ) {
          let t;
          l.querySelectorAll("button").length >= l.childElementCount - 1
            ? ((l.style.overflow = "inherit"), (t = u().m))
            : (t = u().$);
          let e = ot(t);
          (e.ct(function () {
            yt(f, e);
          }),
            l.prepend(e));
        } else t.dataset.ttbd_try > 1 && t.removeAttribute("data-ttbd_mark");
      }
      function gt(t) {
        t.dataset.ttbd_mark = "1";
        let n = t.src;
        if (
          (n && n.includes("blob:") && (n = null),
          n && n.includes("audio_mpeg"))
        )
          return;
        let i = y().yt(t),
          r = i.getAttribute("href") ? i : i.querySelector("a"),
          o = r ? r.href : null,
          s = et().zt(i),
          a = null,
          c = y().Et(t, e()._explore_video_title_container);
        c && (a = c.innerText.trim());
        let f = y().Et(t, e()._explore_video_author_container);
        f = (f && f.innerText) || "";
        let l = o.match(/\/video\/(\d+)/);
        l = l && l[1];
        let d = {
            video_url: n,
            post_url: o,
            poster: s,
            title: a,
            author: f,
            video_id: l,
          },
          h = t.parentElement;
        if (h && !h.querySelector(".ttbd_explore")) {
          let t = ot(u().I);
          (t.ct(function () {
            (kt(d, i), yt(d, t));
          }),
            h.prepend(t));
        }
        _t.push(d);
      }
      function yt(t, e) {
        ft.Sn(t, function (t) {
          (ct(e),
            t && "error" !== t.status
              ? "success" === t.status && (st(e), lt.Fn())
              : at(e));
        });
      }
      function kt(t, e) {
        if (!t.video_url) {
          let n = e.querySelector("video"),
            i = n && n.src;
          i && !i.includes("blob:") && (t.video_url = i);
        }
      }
      const $t = function () {
          ((_t = []),
            document
              .querySelectorAll(".bar-item-wrapper")
              .forEach(function (t) {
                t.remove();
              }),
            document
              .querySelectorAll("[data-ttbd_parent]")
              .forEach(function (t) {
                t.removeAttribute("data-ttbd_parent");
              }),
            document.querySelectorAll("[data-ttbd_mark]").forEach(function (t) {
              t.removeAttribute("data-ttbd_mark");
            }),
            document
              .querySelectorAll("[data-ttbd_videoid]")
              .forEach(function (t) {
                t.removeAttribute("data-ttbd_videoid");
              }));
        },
        Ct = function () {
          Q().Lt()
            ? document
                .querySelectorAll("video:not([data-ttbd_mark])")
                .forEach(function (t) {
                  mt(t);
                })
            : Q().Bt()
              ? document
                  .querySelectorAll(".swiper:not([data-ttbd_mark])")
                  .forEach(function (t) {
                    wt(t);
                  })
              : Q().Mt()
                ? document
                    .querySelectorAll(
                      'a[href*="/video/"]:not([data-ttbd_mark])',
                    )
                    .forEach(function (t) {
                      gt(t);
                    })
                : Q().Dt() || Q().Ut() || Q().jt() || Q().It()
                  ? (document
                      .querySelectorAll(
                        'a[href*="/video/"]:not([data-ttbd_mark])',
                      )
                      .forEach(function (t) {
                        vt(t);
                      }),
                    document
                      .querySelectorAll(
                        'a[href*="/photo/"]:not([data-ttbd_mark])',
                      )
                      .forEach(function (t) {
                        bt(t);
                      }))
                  : document
                      .querySelectorAll(
                        `${e()._recommend_list_item_container}:not([data-ttbd_mark])`,
                      )
                      .forEach(function (t) {
                        pt(t);
                      });
        },
        St = function () {
          let t = document.body,
            n = [].find.call(t.querySelectorAll('a[href*="/@"]'), function (t) {
              return t.href.match(/\/@[^\/]+\/video\/\d+/);
            }),
            i = n && n.href.replace(/\?.*/, ""),
            r,
            o,
            s,
            a;
          try {
            a = JSON.parse(
              document.querySelector("#__FRONTITY_CONNECT_STATE__").innerHTML,
            );
            let t = Object.values(a.source.data).find(function (t) {
              return t.videoData && t.videoData.itemInfos;
            }).videoData.itemInfos;
            ((s = t.covers[0]), (o = t.text));
          } catch (t) {}
          if (!i) return;
          (s || (s = et().zt(t)),
            o ||
              ((r = t.querySelector(e()._embed_title_container)),
              (o = r && r.innerText.replace(/[\t\n\r].*/, "").trim())));
          let c = i.match(/\/video\/(\d+)/);
          c = c && c;
          let f = {
              video_url: null,
              post_url: i,
              poster: s,
              title: o,
              video_id: c,
            },
            l = t && t.querySelector(e()._embed_btn_parent);
          if (l) {
            let t = ot(u().A);
            (t.ct(function () {
              yt(f, t);
            }),
              l.prepend(t));
          }
        };
      var Et = n(3),
        xt = n.n(Et);
      const Pt = function (t) {
          return new Promise(function (e, n) {
            chrome.downloads.download(t, function (t) {
              if (chrome.runtime.lastError) return n("runtime.lastError");
              t ? e(t) : n("No downloadId");
            });
          });
        },
        At = function (t, e) {
          let n = this;
          ((t = H.Ae(t)),
            new Promise(function (e, i) {
              if (!t.filename_by_title) throw "No filename by title";
              n.jn({
                url: t.video_url || t.photo_url,
                filename: t.filename_by_title
                  ? t.filename_by_title
                  : t.filename_by_url,
              })
                .then(e)
                .catch(i);
            })
              .catch(function (e) {
                if (!t.filename_by_url) throw "No filename by url";
                return n.jn({
                  url: t.video_url || t.photo_url,
                  filename: t.filename_by_title
                    ? t.filename_by_title
                    : t.filename_by_url,
                });
              })
              .catch(function (e) {
                return n.jn({ url: t.video_url });
              })
              .then(function (i) {
                n.Mn[i] = { time: Date.now(), opts: t, callback: e };
              })
              .catch(function () {
                e({ status: "error", opts: t });
              }));
        },
        Ot = function (t, e) {
          let n = new AbortController(),
            i = n.signal,
            r,
            o = setTimeout(() => n.abort(), 3e3),
            s = t.post_url.replace("photo", "video");
          fetch(s, { signal: i })
            .then((t) => (clearTimeout(o), t.text()))
            .then((n) => {
              let i = xt().Z(n),
                r = t.post_url.match(/\/video\/(\d+)/);
              r = r && r[1];
              let o = t.post_url.match(/\/photo\/(\d+)/);
              if (((o = o && o[1]), r)) {
                let e = i.find(function (t) {
                    return t.ItemModule;
                  }),
                  n;
                (r && (n = e && e.ItemModule[r]),
                  n || (n = e && Object.values(e.ItemModule)[0]),
                  n
                    ? ((t.video_url =
                        n.video && (n.video.playAddr || n.video.downloadAddr)),
                      (t.title = n.desc))
                    : ((i = i.filter((t) => t.Bitrate)),
                      xt().J(i, "Bitrate", !0),
                      (n = i[0]),
                      n &&
                        (t.video_url =
                          n.PlayAddr &&
                          n.PlayAddr.UrlList &&
                          n.PlayAddr.UrlList[0])));
              } else if (o) {
                let e = i.filter(function (t) {
                    return t.imageURL;
                  }),
                  n = [];
                (e &&
                  e.forEach((t) => {
                    t?.imageURL?.urlList[0] && n.push(t.imageURL.urlList[0]);
                  }),
                  n.length && (t.photo_url_list = n));
              }
              return e(t);
            })
            .catch((n) => {
              e(t);
            });
        },
        Ft = function (t, e, n) {
          let i = this;
          if (!t || (!t.photo_url && !t.video_url && !t.post_url))
            return e({ status: "error" });
          i.Tn(t, function (t) {
            if (!t || (!t.video_url && !t.photo_url))
              return e({ status: "error" });
            if (t.photo_url_list) {
              let i = [],
                r = t.filename_by_title,
                o = t.filename_by_url;
              (t.photo_url_list.forEach((e, n) => {
                const s = {
                  ...t,
                  filename_by_title: r.replace(".jpeg", `_${n + 1}.jpeg`),
                  filename_by_url: o.replace(".jpeg", `_${n + 1}.jpeg`),
                  photo_url: e,
                };
                i.push(s);
              }),
                chrome.tabs.sendMessage(
                  parseInt(n),
                  { action: "downloadListToZip", list: i },
                  (t) => {
                    e({ status: "success" });
                  },
                ));
            } else i.Sn(t, e);
          });
        },
        It = function () {
          let t = this;
          chrome.downloads.onChanged.addListener(function (e) {
            if (t.Mn[e.id]) {
              let n;
              if (
                e.error &&
                "USER_CANCELED" === e.error.current &&
                Date.now() > t.Mn[e.id].time + 300
              )
                n = "cancelled";
              else if (e.error) n = "error";
              else {
                if (!e.state || "complete" !== e.state.current) return;
                n = "success";
              }
              (t.Mn[e.id].callback({ status: n, opts: t.Mn[e.id].opts }),
                delete t.Mn[e.id]);
            }
          });
        },
        Lt = !1,
        Bt = [],
        jt = null,
        Mt = null,
        Tt = 0,
        Dt = 0,
        Ut = function (t) {
          return t(this.en);
        },
        zt = function (t) {
          let e = this;
          e.en ||
            ((e.en = !0),
            (e.un = t),
            (e.Dn = t.sender.tab.id),
            this.Un(e.Dn, "bulkProcessStarted"),
            e.un.onMessage.addListener(function (t) {
              "ping" === t
                ? e.un.postMessage("pong")
                : "start" === t.action
                  ? e.me(t.downloadList)
                  : "stop" === t.action && e.Ee();
            }),
            e.un.onDisconnect.addListener(function () {
              e.Ee();
            }));
        },
        Rt = function (t) {
          let e = this;
          ((e.zn = t),
            (e.Rn = t.length),
            e.Nn({
              Ze: function () {
                e.en &&
                  (e.Zn++, e.un.postMessage({ type: "step", count: e.Zn }));
              },
              We: function () {
                e.en && (e.un.postMessage({ type: "finish" }), e.Ee());
              },
            }));
        },
        Nt = function () {
          (this.Un(this.Dn, "bulkProcessFinished"),
            (this.en = !1),
            (this.zn = []),
            (this.un = null),
            (this.Dn = null),
            (this.Rn = 0),
            (this.Zn = 0));
        },
        Zt = function (t) {
          let e = this;
          if (!e.zn.length) return t.We();
          let n = e.zn.shift();
          ((n = H.Ae(n)),
            chrome.tabs.sendMessage(
              e.Dn,
              { action: "downloadByFetch", data: n },
              function (n) {
                (n && "success" === n.status && t.Ze(), e.Nn(t));
              },
            ));
        },
        Wt = function (t, e) {
          chrome.tabs.query({ url: "https://*.tiktok.com/*" }, function (n) {
            n.forEach(function (n) {
              t !== n.id &&
                chrome.tabs.sendMessage(n.id, { action: e }, function () {
                  if (chrome.runtime.lastError) return !1;
                });
            });
          });
        };
      let Ht = {
        Wn: null,
        bt: function () {
          let t = this;
          if ((t.Ln(), Q().Tt()))
            return setTimeout(function () {
              St();
            }, 3e3);
          (w().bt(),
            e().K(function () {
              t.Hn();
            }));
        },
        Hn: function () {
          let t = this;
          this.Wn = setInterval(function () {
            (Q().Ot() && !X.tn && X._n(), Ct());
          }, 1e3);
        },
        Ln: function () {
          const t = this;
          chrome.runtime.onMessage.addListener(function (e, n, i) {
            if (Q().Tt()) return !1;
            if ("downloadByFetch" === e.action) return (ft.xn(e.data, i), !0);
            if ("bulkProcessFinished" === e.action) X.bn();
            else if ("bulkProcessStarted" === e.action) X.st();
            else {
              if ("downloadListToZip" === e.action)
                return (X.kn(e.list), i({ status: "success" }), !0);
              if ("pageUpdated" === e.action) {
                if (ht().in_process) return;
                ((X.hn && !Q().Ft()) || (!X.hn && !Q().Ot())) &&
                  (t.Gn(), t.Hn());
              }
            }
          });
        },
        Gn: function () {
          ($t(), X.Qe(), clearInterval(this.Wn));
        },
      };
      Ht.bt();
    })());
})();
