var launcher;
(() => {
  "use strict";
  var e,
    a,
    t,
    r,
    o,
    d,
    l = {
      731(e, a, t) {
        var r = {
            "./LauncherOrnamentApp": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(6493),
                t.e(218),
                t.e(5474),
                t.e(3758),
                t.e(3321),
                t.e(892),
                t.e(6364),
                t.e(2367),
                t.e(3148),
                t.e(1644),
                t.e(5067),
                t.e(1931),
                t.e(6361),
              ]).then(() => () => t(8658)),
            "./LauncherFishingApp": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(6493),
                t.e(218),
                t.e(5474),
                t.e(3758),
                t.e(3148),
                t.e(1911),
              ]).then(() => () => t(1911)),
            "./LauncherGlassApp": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(6493),
                t.e(218),
                t.e(5474),
                t.e(3758),
                t.e(892),
                t.e(3148),
                t.e(851),
                t.e(1931),
                t.e(1260),
              ]).then(() => () => t(1260)),
            "./LauncherSlotApp": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(6493),
                t.e(5474),
                t.e(3758),
                t.e(3321),
                t.e(3672),
                t.e(6364),
                t.e(8506),
                t.e(7301),
                t.e(7999),
                t.e(7770),
                t.e(5487),
                t.e(7044),
              ]).then(() => () => t(7044)),
            "./launcherSlice": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(4848),
              ]).then(() => () => t(9734)),
            "./useSettings": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(9083),
              ]).then(() => () => t(6866)),
            "./BaseGameFallback": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(4825),
              ]).then(() => () => t(4825)),
            "./LeaderBoardRightPane": () =>
              Promise.all([t.e(664), t.e(6295), t.e(6653), t.e(3876)]).then(
                () => () => t(3876),
              ),
            "./BaseOrnamentLeftAside": () =>
              Promise.all([
                t.e(664),
                t.e(3387),
                t.e(6493),
                t.e(892),
                t.e(2367),
                t.e(5215),
              ]).then(() => () => t(5215)),
            "./BaseOrnamentRightAside": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(6493),
                t.e(218),
                t.e(2367),
                t.e(4772),
              ]).then(() => () => t(6030)),
            "./BaseGlassLeftAside": () =>
              Promise.all([
                t.e(664),
                t.e(3387),
                t.e(6493),
                t.e(892),
                t.e(1519),
              ]).then(() => () => t(1519)),
            "./BaseGlassRightAside": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(6493),
                t.e(218),
                t.e(1924),
              ]).then(() => () => t(6750)),
            "./BaseSlotRightAside": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(6493),
                t.e(3672),
                t.e(7301),
                t.e(2093),
              ]).then(() => () => t(7301)),
            "./GetInitialStateHistoryWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(6554),
              ]).then(() => () => t(6554)),
            "./GetInitialStateMaxWinnersWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(3804),
              ]).then(() => () => t(3804)),
            "./GetInitialStateLeadersWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(3152),
              ]).then(() => () => t(3152)),
            "./GetInitialStateStatisticsWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(8671),
              ]).then(() => () => t(8671)),
            "./GetInitialStateGameResultsWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(1942),
              ]).then(() => () => t(1942)),
            "./GetInitialStateGameTicketsWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(4991),
              ]).then(() => () => t(4991)),
            "./GetLastRoundTicketsWrapper": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(4958),
              ]).then(() => () => t(4958)),
            "./AutoBetPopupWrapper": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(8747),
              ]).then(() => () => t(8747)),
            "./hooks": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(5544),
              ]).then(() => () => t(8361)),
            "./base": () => t.e(319).then(() => () => t(319)),
            "./baseTurbo": () => t.e(8755).then(() => () => t(8755)),
            "./requestModelsV2": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(3370),
              ]).then(() => () => t(6299)),
            "./requestModelsSlot": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(3798),
              ]).then(() => () => t(687)),
            "./constants": () =>
              Promise.all([t.e(6295), t.e(8517)]).then(() => () => t(8517)),
            "./initialState": () =>
              Promise.all([t.e(6295), t.e(632)]).then(() => () => t(632)),
            "./helpers": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(2467),
              ]).then(() => () => t(6337)),
            "./App": () =>
              Promise.all([t.e(664), t.e(2696)]).then(() => () => t(2696)),
            "./controllers": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(8713),
              ]).then(() => () => t(8713)),
            "./services/connectionService": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
              ]).then(() => () => t(1620)),
            "./services/errorBoundary": () =>
              Promise.all([t.e(664), t.e(7079)]).then(() => () => t(7079)),
            "./services/popupService": () =>
              Promise.all([
                t.e(6257),
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(1620),
                t.e(6493),
                t.e(5474),
                t.e(3321),
                t.e(6364),
                t.e(2367),
                t.e(1644),
                t.e(8506),
                t.e(5067),
                t.e(851),
                t.e(1456),
              ]).then(() => () => t(5012)),
            "./services/bonusService": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(3723),
              ]).then(() => () => t(3723)),
            "./services/notificationService": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(3672),
                t.e(2485),
              ]).then(() => () => t(2485)),
            "./services/settingsService": () =>
              Promise.all([
                t.e(664),
                t.e(6295),
                t.e(3387),
                t.e(6337),
                t.e(6653),
                t.e(9734),
                t.e(2384),
                t.e(2502),
              ]).then(() => () => t(1663)),
            "./services/pixiService": () =>
              Promise.all([t.e(4052), t.e(6295), t.e(9488)]).then(
                () => () => t(6028),
              ),
            "./services/notificationServiceSlot": () =>
              t.e(5841).then(() => () => t(5841)),
            "./services/GTMTrackerService": () =>
              t.e(461).then(() => () => t(461)),
          },
          o = (e, a) => (
            (t.R = a),
            (a = t.o(r, e)
              ? r[e]()
              : Promise.resolve().then(() => {
                  throw new Error(
                    'Module "' + e + '" does not exist in container.',
                  );
                })),
            (t.R = void 0),
            a
          ),
          d = (e, a) => {
            if (t.S) {
              var r = "default",
                o = t.S[r];
              if (o && o !== e)
                throw new Error(
                  "Container initialization failed as it has already been initialized with a different share scope",
                );
              return ((t.S[r] = e), t.I(r, a));
            }
          };
        t.d(a, { get: () => o, init: () => d });
      },
      2668(e) {
        e.exports = new Promise((e) => {
          const a = "/gx-engine-client",
            t =
              ((r = a),
              (new URL(window.location.href).origin.includes("localhost")
                ? "undefined"
                : new URL(window.location.href).origin) +
                r +
                "/remoteEntry.js");
          var r;
          const o = {
            get: (e) => window.engine.get(e),
            init: (e) => {
              try {
                return window.engine.init(e);
              } catch (e) {
                console.log("remote container already initialized");
              }
            },
          };
          if (
            Array.from(document.getElementsByTagName("script")).find(
              (e) => e.src.includes(a) || e.src === t,
            )
          )
            e(o);
          else {
            const a = document.createElement("script");
            ((a.src = t),
              (a.onload = () => {
                e(o);
              }),
              document.head.appendChild(a));
          }
        });
      },
    },
    n = {};
  function f(e) {
    var a = n[e];
    if (void 0 !== a) return a.exports;
    var t = (n[e] = { id: e, loaded: !1, exports: {} });
    return (l[e].call(t.exports, t, t.exports, f), (t.loaded = !0), t.exports);
  }
  ((f.m = l),
    (f.c = n),
    (f.n = (e) => {
      var a = e && e.__esModule ? () => e.default : () => e;
      return (f.d(a, { a }), a);
    }),
    (a = Object.getPrototypeOf
      ? (e) => Object.getPrototypeOf(e)
      : (e) => e.__proto__),
    (f.t = function (t, r) {
      if ((1 & r && (t = this(t)), 8 & r)) return t;
      if ("object" == typeof t && t) {
        if (4 & r && t.__esModule) return t;
        if (16 & r && "function" == typeof t.then) return t;
      }
      var o = Object.create(null);
      f.r(o);
      var d = {};
      e = e || [null, a({}), a([]), a(a)];
      for (
        var l = 2 & r && t;
        ("object" == typeof l || "function" == typeof l) && !~e.indexOf(l);
        l = a(l)
      )
        Object.getOwnPropertyNames(l).forEach((e) => (d[e] = () => t[e]));
      return ((d.default = () => t), f.d(o, d), o);
    }),
    (f.d = (e, a) => {
      for (var t in a)
        f.o(a, t) &&
          !f.o(e, t) &&
          Object.defineProperty(e, t, { enumerable: !0, get: a[t] });
    }),
    (f.f = {}),
    (f.e = (e) =>
      Promise.all(Object.keys(f.f).reduce((a, t) => (f.f[t](e, a), a), []))),
    (f.u = (e) =>
      "v49/" +
      e +
      "." +
      {
        85: "1d773eca0a64be8537cd",
        134: "64109f8c51aaf17ce2dd",
        218: "0cd29781cc92ecfdc700",
        319: "2770b5083706312eb935",
        408: "12a9bbd7b4bbec38b067",
        461: "db00710837dd6d63fa35",
        583: "4c028403dfe71aeb62fc",
        632: "61dc18034229c763709f",
        636: "cf575194ff7e332183e0",
        851: "bb0a89c24e27403eed79",
        961: "7231fc256836140af24a",
        1260: "7e1c041104f12633afb0",
        1271: "48682b3d8a5dc5692e1d",
        1456: "8c6cd2d2b7a181c808f4",
        1519: "d0861b3b4665e7dc2e37",
        1572: "ea6cf1f07b5d63a13f4b",
        1620: "5656591d597f1d9e2124",
        1911: "7d0f51b484b5e620f79d",
        1924: "80bdc16c6c1e1f568692",
        1942: "5c7cbb517d620d5daf65",
        2051: "aaea1708bc5bc031e6e4",
        2093: "aa90cc90f8b9b7b00969",
        2155: "be2adc7930e0e375d668",
        2175: "86c299858ddc593c974f",
        2466: "a53ac0566ec0e147a8c4",
        2467: "cdd32623a02d8a571fe1",
        2472: "389f8620e5aee391687d",
        2485: "2e68e27bef783409dbb1",
        2502: "83dc0b79f854f20d8c6b",
        2568: "3122135df5d4efd3d1ad",
        2595: "0af0601dfee16a4f4f89",
        2696: "a1d29dada72527145ce5",
        2770: "1b6e8367429b5c6a3eec",
        3115: "8460af838b461e7f3708",
        3148: "aca76ae7b2bb8a8e7780",
        3152: "3dcde5ffe12734000bdf",
        3297: "83b2aec9a8bd962def4a",
        3370: "4e42c1e6526cc06f7722",
        3385: "19cf5ae179af1a5145e1",
        3390: "7c14df3fbff4c1bc0657",
        3444: "f857f3103e91dbfd0fd8",
        3668: "cefcd255b50e4fb6dd0a",
        3723: "69f1ca4d3faba9d32b14",
        3758: "f6d82ff812b7138a8839",
        3798: "f931a4f010e6a3e2048e",
        3804: "8edcaacfc16d659432c3",
        3876: "3a1d61b154f97a53a022",
        3902: "bb0fca517e89df2eb591",
        4003: "51ce59de874781ed624c",
        4023: "1de72d195a70963df4d1",
        4038: "dfe567688f05547b61df",
        4052: "b6e65378bbcbad338202",
        4433: "84130c54a89c29882789",
        4668: "1415a8f4f8922ed4ce8c",
        4772: "77de904c53548fb249bd",
        4825: "ebd74c1ec399f17fcf09",
        4848: "1e8ac566442721821024",
        4958: "0d91710d2ad1930ec6f0",
        4991: "05550fdb950d74faa7c0",
        5067: "6d26da2eb06540e6bb8d",
        5120: "f377a20438a232d34315",
        5215: "8eef639dcec04eb3bb30",
        5285: "1aabae657f298a6b5a19",
        5346: "74e80dfa6f546b970962",
        5544: "e69605d41204b3d2fed3",
        5685: "76169e9650943d84d686",
        5841: "18aed153bd3f37c26639",
        6189: "a8888e82eb0a55e15f03",
        6257: "7746608744ea849a89d6",
        6298: "37082935df0a64b4f0b1",
        6337: "ac76a3fc9902f1b28e51",
        6361: "821c0131181b6ba94e35",
        6365: "d0d523f7cc37867cdfcd",
        6459: "968840699ae195893c51",
        6540: "aa5397b6627fc9bd6dc2",
        6554: "8891bf48f512bae1b90a",
        6600: "28b3d82f573a243c852e",
        6722: "b1885e7db275886e2559",
        6734: "f04a2c6aac5f93c5c223",
        6740: "576ddf219b03dfb24586",
        7044: "e35ba76bf56369392f38",
        7079: "901d31a877f2aac1887a",
        7152: "c74a26d41536089db105",
        7301: "ec313d4cdd7843d47695",
        7311: "2245cb878f082c0ef00f",
        7600: "688d068e0932a2d63fb2",
        7693: "1594cfae67b099d6dac1",
        7700: "e10a399fa716875e8370",
        7722: "216d09fc89204fea6ade",
        7864: "3dd5d7f2dc2e8a939257",
        8154: "3fe09404b4e46112b526",
        8283: "c7ac1e83a41887c132f9",
        8294: "7e22491c02d69e620b8d",
        8370: "62009b76be8275db5fbd",
        8395: "ae5b509dd55cf7a456ea",
        8506: "baa3dd1f669e050a0d81",
        8517: "d8e45ec3170b770ee11a",
        8671: "0d869eabb2b575c2eb9b",
        8700: "6aec5a14bfe971243b9a",
        8713: "533c38b670f6647afbc1",
        8727: "4375626d335ff223579f",
        8747: "30625b7c782f5b69aa8b",
        8755: "4f6c94ed791d7bdc1261",
        9083: "13fb1e55596599fbcd24",
        9139: "c0b86e139be3ebe53230",
        9228: "120323ea0b685887f816",
        9458: "7e08cd4124da9da9cb77",
        9488: "61d72258f6d3b12c0448",
        9539: "262e1b08b15abe07e7b0",
        9550: "5f810b3915d0cbb3cc86",
        9581: "506da236b91dac12ea7e",
        9734: "98b16063c3a7032721ca",
        9859: "b729f16b8dc9b3160016",
        9869: "ac70f849c285b1d15d5f",
        9879: "0df13f66f81ae6b3666a",
      }[e] +
      ".js"),
    (f.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (f.o = (e, a) => Object.prototype.hasOwnProperty.call(e, a)),
    (t = {}),
    (r = "launcher:"),
    (f.l = (e, a, o, d) => {
      if (t[e]) t[e].push(a);
      else {
        var l, n;
        if (void 0 !== o)
          for (
            var i = document.getElementsByTagName("script"), c = 0;
            c < i.length;
            c++
          ) {
            var s = i[c];
            if (
              s.getAttribute("src") == e ||
              s.getAttribute("data-webpack") == r + o
            ) {
              l = s;
              break;
            }
          }
        (l ||
          ((n = !0),
          ((l = document.createElement("script")).charset = "utf-8"),
          f.nc && l.setAttribute("nonce", f.nc),
          l.setAttribute("data-webpack", r + o),
          (l.src = e)),
          (t[e] = [a]));
        var u = (a, r) => {
            ((l.onerror = l.onload = null), clearTimeout(b));
            var o = t[e];
            if (
              (delete t[e],
              l.parentNode && l.parentNode.removeChild(l),
              o && o.forEach((e) => e(r)),
              a)
            )
              return a(r);
          },
          b = setTimeout(
            u.bind(null, void 0, { type: "timeout", target: l }),
            12e4,
          );
        ((l.onerror = u.bind(null, l.onerror)),
          (l.onload = u.bind(null, l.onload)),
          n && document.head.appendChild(l));
      }
    }),
    (f.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (f.nmd = (e) => ((e.paths = []), e.children || (e.children = []), e)),
    (o = {
      130: [130],
      218: [4544, 9776],
      772: [772],
      892: [892],
      1045: [1045],
      1048: [1048],
      1644: [1644],
      1769: [1769],
      1801: [1801],
      1911: [5615, 8100],
      1931: [1931],
      2367: [2367],
      2384: [2384],
      2419: [2419],
      2447: [2447],
      3321: [4340, 9900],
      3387: [3387],
      3463: [3463],
      3672: [3672],
      3758: [5094],
      4003: [9483],
      4475: [4475],
      4518: [4518],
      4840: [4840],
      5079: [5079],
      5095: [5095],
      5222: [5222],
      5308: [5308],
      5360: [5360],
      5474: [5474],
      5487: [5487],
      5717: [5717],
      6295: [6295],
      6337: [1703, 6884],
      6364: [6364],
      6466: [6466],
      7044: [1541, 1986, 3442, 4965, 7097, 8632],
      7090: [7090],
      7301: [3293, 4878],
      7369: [7369],
      7770: [7770],
      7999: [7999],
      8506: [678, 871, 2732, 4187, 5528, 8354],
      8747: [310],
      8874: [6493],
      9094: [9094],
      9478: [9478],
      9512: [9512],
      9734: [5114],
    }),
    (d = {
      130: ["default", "./Shared/Global/AboutHashCode", 2668],
      310: ["default", "./Shared/Global/AutoBetPopup", 2668],
      678: ["default", "./icons", 2668],
      772: ["default", "./Shared/Global/Promotions/PromotionBackdrop", 2668],
      871: ["default", "./Shared/Global/BoxTable", 2668],
      892: ["default", "./Shared/Global/LogoContainer", 2668],
      1045: ["default", "./Shared/Mobile/BonusNotification", 2668],
      1048: ["default", "./Shared/Global/MainMenu", 2668],
      1541: ["default", "./Slot/Global/ProgressLoader", 2668],
      1644: ["default", "./Shared/Global/Backdrop", 2668],
      1703: ["default", "./storage", 2668],
      1769: ["default", "./Shared/Global/SlickSlider", 2668],
      1801: ["default", "./Slot/Mobile/GameHeader", 2668],
      1931: ["default", "./Shared/Global/Loader", 2668],
      1986: ["default", "./Slot/Global/GameFooter", 2668],
      2367: ["default", "./Ornament/Global/NineSliceAdvanced", 2668],
      2384: ["default", "./hooks", 2668],
      2419: ["default", "./Shared/Global/StatusIndicator", 2668],
      2447: [
        "default",
        "./Shared/Global/Promotions/PromotionItemsWrapper",
        2668,
      ],
      2732: ["default", "./Slot/Global/HistoryEndPopup", 2668],
      3293: ["default", "./Slot/Desktop/GameHeader", 2668],
      3387: ["default", "./constants", 2668],
      3442: ["default", "./Slot/Global/IconButtonsContainer", 2668],
      3463: ["default", "./Ornament/Mobile/Keyboard", 2668],
      3672: ["default", "./Shared/Global/NotificationContainer", 2668],
      4187: ["default", "./Shared/TableWrapper", 2668],
      4340: ["default", "./Shared/Global/Promotions", 2668],
      4475: ["default", "./Ornament/Mobile/GlobalHistory", 2668],
      4518: ["default", "./Shared/Global/BonusListBar", 2668],
      4544: ["default", "./Shared/Desktop/GameHeader", 2668],
      4840: ["default", "./Shared/Global/SessionEndModal", 2668],
      4878: ["default", "./Slot/Landscape/GameFooter", 2668],
      4965: ["default", "./context", 2668],
      5079: ["default", "./Shared/Landscape/GameFooter", 2668],
      5094: ["default", "./hooks/useOrientationChange", 2668],
      5095: ["default", "./Glass/Mobile/KeyboardPopup", 2668],
      5114: ["default", "./EngineSharedDataService", 2668],
      5222: ["default", "./Shared/Desktop/BonusAside", 2668],
      5308: ["default", "./Shared/Mobile/Settings", 2668],
      5360: ["default", "./Ornament/Global/CheckHashCode", 2668],
      5474: ["default", "./sharedStyledComponents", 2668],
      5487: ["default", "./Shared/Global/BonusWinPopup", 2668],
      5528: ["default", "./Slot/Global/HistoryFramePopup", 2668],
      5615: ["default", "./Fishing/Global/ProgressLoader", 2668],
      5717: ["default", "./Shared/Global/Promotions/EmptyState", 2668],
      6295: ["default", "./helpers", 2668],
      6364: ["default", "./Shared/Desktop/GlobalHistory", 2668],
      6466: ["default", "./Glass/Mobile/KeyboardMinesCount", 2668],
      6493: ["default", "./Shared/Global/LoadMedia", 2668],
      6884: ["default", "./api", 2668],
      7090: ["default", "./Shared/Global/IdBalanceBlock", 2668],
      7097: ["default", "./Shared/Global/ErrorPage", 2668],
      7369: ["default", "./Shared/Landscape/GameHeader", 2668],
      7770: ["default", "./Shared/Global/NoConnectionPartial", 2668],
      7999: ["default", "./Shared/Global/UnderConstruction", 2668],
      8100: ["default", "./services", 2668],
      8354: ["default", "./Glass/Global/SliderTabs", 2668],
      8632: ["default", "./Slot/Landscape/GameHeader", 2668],
      9094: ["default", "./Shared/Mobile/GlobalHistory", 2668],
      9478: ["default", "./Shared/Mobile/GameHeader", 2668],
      9483: ["default", "./Shared/Mobile/BottomMenu", 2668],
      9512: ["default", "./Glass/Global/CheckHashCode", 2668],
      9776: ["default", "./Shared/Desktop/GameHeaderV2", 2668],
      9900: ["default", "./Shared/Global/SpinnerLoader", 2668],
    }),
    (f.f.remotes = (e, a) => {
      f.o(o, e) &&
        o[e].forEach((e) => {
          var t = f.R;
          t || (t = []);
          var r = d[e];
          if (!(t.indexOf(r) >= 0)) {
            if ((t.push(r), r.p)) return a.push(r.p);
            var o = (a) => {
                (a || (a = new Error("Container missing")),
                  "string" == typeof a.message &&
                    (a.message +=
                      '\nwhile loading "' + r[1] + '" from ' + r[2]),
                  (f.m[e] = () => {
                    throw a;
                  }),
                  (r.p = 0));
              },
              l = (e, t, d, l, n, f) => {
                try {
                  var i = e(t, d);
                  if (!i || !i.then) return n(i, l, f);
                  var c = i.then((e) => n(e, l), o);
                  if (!f) return c;
                  a.push((r.p = c));
                } catch (e) {
                  o(e);
                }
              },
              n = (e, a, o) => l(a.get, r[1], t, 0, i, o),
              i = (a) => {
                ((r.p = 1),
                  (f.m[e] = (e) => {
                    e.exports = a();
                  }));
              };
            l(
              f,
              r[2],
              0,
              0,
              (e, a, t) => (e ? l(f.I, r[0], 0, e, n, t) : o()),
              1,
            );
          }
        });
    }),
    (() => {
      f.S = {};
      var e = {},
        a = {};
      f.I = (t, r) => {
        r || (r = []);
        var o = a[t];
        if ((o || (o = a[t] = {}), !(r.indexOf(o) >= 0))) {
          if ((r.push(o), e[t])) return e[t];
          f.o(f.S, t) || (f.S[t] = {});
          var d = f.S[t],
            l = "launcher",
            n = (e, a, t, r) => {
              var o = (d[e] = d[e] || {}),
                n = o[a];
              (!n || (!n.loaded && (!r != !n.eager ? r : l > n.from))) &&
                (o[a] = { get: t, from: l, eager: !!r });
            },
            i = [];
          return (
            "default" === t &&
              (n("@reduxjs/toolkit", "2.8.2", () =>
                f.e(9879).then(() => () => f(9879)),
              ),
              n("react-dom", "18.3.1", () =>
                Promise.all([f.e(961), f.e(664)]).then(() => () => f(961)),
              ),
              n("react-redux", "8.1.3", () =>
                Promise.all([f.e(134), f.e(664), f.e(9205)]).then(
                  () => () => f(134),
                ),
              ),
              n("react", "18.3.1", () => f.e(6540).then(() => () => f(6540))),
              n("styled-components", "5.3.11", () =>
                Promise.all([f.e(2568), f.e(664)]).then(() => () => f(2568)),
              ),
              (() => {
                var e = (e) => {
                  return (
                    (a = "Initialization of sharing external failed: " + e),
                    void (
                      "undefined" != typeof console &&
                      console.warn &&
                      console.warn(a)
                    )
                  );
                  var a;
                };
                try {
                  var a = f(2668);
                  if (!a) return;
                  var o = (e) => e && e.init && e.init(f.S[t], r);
                  if (a.then) return i.push(a.then(o, e));
                  var d = o(a);
                  if (d && d.then) return i.push(d.catch(e));
                } catch (a) {
                  e(a);
                }
              })()),
            i.length
              ? (e[t] = Promise.all(i).then(() => (e[t] = 1)))
              : (e[t] = 1)
          );
        }
      };
    })(),
    (f.p = `https://cdn.${window.location.hostname}/gx-common-client/prd/gx-launcher-client/`),
    (() => {
      var e = (e) => {
          var a = (e) => e.split(".").map((e) => (+e == e ? +e : e)),
            t = /^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(e),
            r = t[1] ? a(t[1]) : [];
          return (
            t[2] && (r.length++, r.push.apply(r, a(t[2]))),
            t[3] && (r.push([]), r.push.apply(r, a(t[3]))),
            r
          );
        },
        a = (e) => {
          var t = e[0],
            r = "";
          if (1 === e.length) return "*";
          if (t + 0.5) {
            r +=
              0 == t
                ? ">="
                : -1 == t
                  ? "<"
                  : 1 == t
                    ? "^"
                    : 2 == t
                      ? "~"
                      : t > 0
                        ? "="
                        : "!=";
            for (var o = 1, d = 1; d < e.length; d++)
              (o--,
                (r +=
                  "u" == (typeof (n = e[d]))[0]
                    ? "-"
                    : (o > 0 ? "." : "") + ((o = 2), n)));
            return r;
          }
          var l = [];
          for (d = 1; d < e.length; d++) {
            var n = e[d];
            l.push(
              0 === n
                ? "not(" + f() + ")"
                : 1 === n
                  ? "(" + f() + " || " + f() + ")"
                  : 2 === n
                    ? l.pop() + " " + l.pop()
                    : a(n),
            );
          }
          return f();
          function f() {
            return l.pop().replace(/^\((.+)\)$/, "$1");
          }
        },
        t = (a, r) => {
          if (0 in a) {
            r = e(r);
            var o = a[0],
              d = o < 0;
            d && (o = -o - 1);
            for (var l = 0, n = 1, f = !0; ; n++, l++) {
              var i,
                c,
                s = n < a.length ? (typeof a[n])[0] : "";
              if (l >= r.length || "o" == (c = (typeof (i = r[l]))[0]))
                return !f || ("u" == s ? n > o && !d : ("" == s) != d);
              if ("u" == c) {
                if (!f || "u" != s) return !1;
              } else if (f)
                if (s == c)
                  if (n <= o) {
                    if (i != a[n]) return !1;
                  } else {
                    if (d ? i > a[n] : i < a[n]) return !1;
                    i != a[n] && (f = !1);
                  }
                else if ("s" != s && "n" != s) {
                  if (d || n <= o) return !1;
                  ((f = !1), n--);
                } else {
                  if (n <= o || c < s != d) return !1;
                  f = !1;
                }
              else "s" != s && "n" != s && ((f = !1), n--);
            }
          }
          var u = [],
            b = u.pop.bind(u);
          for (l = 1; l < a.length; l++) {
            var h = a[l];
            u.push(
              1 == h ? b() | b() : 2 == h ? b() & b() : h ? t(h, r) : !b(),
            );
          }
          return !!b();
        },
        r = (a, t, r) => {
          var o = r
            ? ((e) =>
                Object.keys(e).reduce(
                  (a, t) => (e[t].eager && (a[t] = e[t]), a),
                  {},
                ))(a[t])
            : a[t];
          return Object.keys(o).reduce(
            (a, t) =>
              !a ||
              (!o[a].loaded &&
                ((a, t) => {
                  ((a = e(a)), (t = e(t)));
                  for (var r = 0; ; ) {
                    if (r >= a.length)
                      return r < t.length && "u" != (typeof t[r])[0];
                    var o = a[r],
                      d = (typeof o)[0];
                    if (r >= t.length) return "u" == d;
                    var l = t[r],
                      n = (typeof l)[0];
                    if (d != n)
                      return ("o" == d && "n" == n) || "s" == n || "u" == d;
                    if ("o" != d && "u" != d && o != l) return o < l;
                    r++;
                  }
                })(a, t))
                ? t
                : a,
            0,
          );
        },
        o = (e, a, t) =>
          t
            ? t()
            : ((e, a) =>
                ((e) => {
                  throw new Error(e);
                })(
                  "Shared module " + a + " doesn't exist in shared scope " + e,
                ))(e, a),
        d = ((e) =>
          function (a, t, r, o, d) {
            var l = f.I(a);
            return l && l.then && !r
              ? l.then(e.bind(e, a, f.S[a], t, !1, o, d))
              : e(a, f.S[a], t, r, o, d);
          })((e, d, l, n, i, c) => {
          if (!((e, a) => e && f.o(e, a))(d, l)) return o(e, l, c);
          var s,
            u,
            b = r(d, l, n);
          return (
            t(i, b) ||
              ((u = ((e, t, r, o) =>
                "Unsatisfied version " +
                r +
                " from " +
                (r && e[t][r].from) +
                " of shared singleton module " +
                t +
                " (required " +
                a(o) +
                ")")(d, l, b, i)),
              "undefined" != typeof console && console.warn && console.warn(u)),
            ((s = d[l][b]).loaded = 1),
            s.get()
          );
        }),
        l = {},
        n = {
          8283: () =>
            d("default", "react", !1, [4, 18, 3, 1], () =>
              f.e(6540).then(() => () => f(6540)),
            ),
          9205: () =>
            d("default", "react-dom", !1, [4, 18, 3, 1], () =>
              f.e(961).then(() => () => f(961)),
            ),
          6653: () =>
            d("default", "react-redux", !1, [4, 8, 1, 3], () =>
              Promise.all([f.e(134), f.e(9205)]).then(() => () => f(134)),
            ),
          1551: () =>
            d("default", "@reduxjs/toolkit", !1, [1, 2, 5, 1], () =>
              f.e(9879).then(() => () => f(9879)),
            ),
          8874: () =>
            d("default", "styled-components", !1, [1, 5, 3, 5], () =>
              f.e(2568).then(() => () => f(2568)),
            ),
        },
        i = {
          664: [8283],
          6493: [8874],
          6653: [6653],
          9205: [9205],
          9734: [1551],
        },
        c = {};
      f.f.consumes = (e, a) => {
        f.o(i, e) &&
          i[e].forEach((e) => {
            if (f.o(l, e)) return a.push(l[e]);
            if (!c[e]) {
              var t = (a) => {
                ((l[e] = 0),
                  (f.m[e] = (t) => {
                    (delete f.c[e], (t.exports = a()));
                  }));
              };
              c[e] = !0;
              var r = (a) => {
                (delete l[e],
                  (f.m[e] = (t) => {
                    throw (delete f.c[e], a);
                  }));
              };
              try {
                var o = n[e]();
                o.then ? a.push((l[e] = o.then(t).catch(r))) : t(o);
              } catch (e) {
                r(e);
              }
            }
          });
      };
    })(),
    (() => {
      var e = { 7155: 0 };
      f.f.j = (a, t) => {
        var r = f.o(e, a) ? e[a] : void 0;
        if (0 !== r)
          if (r) t.push(r[2]);
          else if (
            /^(1(04[58]|30|644|769|801|931)|2(367|384|419|447)|3(321|387|463|672)|4(475|518|840)|5(079|095|222|308|360|474|487|717)|6((|3)64|295|466|493|653)|7(090|369|72|770|999)|9(094|205|478|512)|8874|892)$/.test(
              a,
            )
          )
            e[a] = 0;
          else {
            var o = new Promise((t, o) => (r = e[a] = [t, o]));
            t.push((r[2] = o));
            var d = f.p + f.u(a),
              l = new Error();
            f.l(
              d,
              (t) => {
                if (f.o(e, a) && (0 !== (r = e[a]) && (e[a] = void 0), r)) {
                  var o = t && ("load" === t.type ? "missing" : t.type),
                    d = t && t.target && t.target.src;
                  ((l.message =
                    "Loading chunk " + a + " failed.\n(" + o + ": " + d + ")"),
                    (l.name = "ChunkLoadError"),
                    (l.type = o),
                    (l.request = d),
                    r[1](l));
                }
              },
              "chunk-" + a,
              a,
            );
          }
      };
      var a = (a, t) => {
          var r,
            o,
            [d, l, n] = t,
            i = 0;
          if (d.some((a) => 0 !== e[a])) {
            for (r in l) f.o(l, r) && (f.m[r] = l[r]);
            n && n(f);
          }
          for (a && a(t); i < d.length; i++)
            ((o = d[i]), f.o(e, o) && e[o] && e[o][0](), (e[o] = 0));
        },
        t = (self.webpackChunklauncher = self.webpackChunklauncher || []);
      (t.forEach(a.bind(null, 0)), (t.push = a.bind(null, t.push.bind(t))));
    })(),
    (f.nc = void 0));
  var i = f(731);
  launcher = i;
})();
