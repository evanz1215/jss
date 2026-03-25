/*! For license information please see 5.js.LICENSE.txt */
"use strict";
(self.webpackChunktowerrush = self.webpackChunktowerrush || []).push([
  [5],
  {
    4005: (e, t, n) => {
      n.r(t);
      var r = n(745),
        o = n(5694),
        i = n(2413),
        a = n(1277),
        s = n(9786),
        l = n.n(s);
      function c(e) {
        return (
          (c =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          c(e)
        );
      }
      function u(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function f(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? u(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== c(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== c(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === c(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : u(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      const m = f(
        f({}, l()),
        {},
        {
          partnerInfo: f(
            f({}, l().partnerInfo),
            {},
            { partnerInfo: [], possibleWin: void 0 },
          ),
          gameInfo: {
            isIntroOpen: !1,
            activeGameId: 0,
            gameId: 0,
            duration: 0,
            second: 0,
            status: "",
            coefficients: [],
            totalBet: 0,
            isOpenTabsPopup: !1,
            check: { key: "-", salt: "-", hash: "-" },
            floorData: {
              floors: null,
              outcome: void 0,
              bonusType: void 0,
              nextFloorType: void 0,
            },
            win: void 0,
            isFinished: !1,
            isReadyThrowFloor: !1,
            isCashOutFrozen: void 0,
            isTempleFrozenWin: void 0,
            comingPossibleWin: void 0,
            isTempleFrozenWheel: void 0,
            floorDataAfterCollision: null,
            comingIsCashOutFrozen: void 0,
            templeBonusWheelWinIndex: void 0,
            bonusWheelCoefficients: [1.5, 1.5, 2, 2, 3, 3, 5, 5, 7, 4],
          },
          playerInfo: f(
            f({}, l().playerInfo),
            {},
            {
              winCoefficient: void 0,
              isGameOver: !1,
              additionalBet: void 0,
              isDisconnected: void 0,
              isDemo: void 0,
              isMobile: void 0,
              bet: void 0,
              possibleWin: void 0,
              win: void 0,
              pressed: !0,
            },
          ),
          leadersCurrent: [],
          leadersDaily: [],
          leadersMonthly: [],
          animationToggle: !1,
          gameAssetsAreLoading: !0,
        },
      );
      var d = n(3562),
        b = n(6606),
        p = n(6345);
      function y(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var h,
        g = (0, b.getTypedParamsFromURL)() || {},
        w =
          (g.token,
          g.mode,
          g.backUrl,
          g.partnerId,
          g.playerId,
          g.referer,
          g.isMobile),
        v = (g.gameKindName, g.activeGameId, g.culture),
        x = g.isDemo,
        k = g.skinningName,
        j = g.theme,
        S = w ? "mobile" : "desktop",
        I = (2,
        (function (e) {
          if (Array.isArray(e)) return e;
        })((h = (0, d.GalaxsysFrontendApi)())) ||
          (function (e, t) {
            var n =
              null == e
                ? null
                : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                  e["@@iterator"];
            if (null != n) {
              var r,
                o,
                i,
                a,
                s = [],
                l = !0,
                c = !1;
              try {
                for (
                  i = (n = n.call(e)).next, 0;
                  !(l = (r = i.call(n)).done) &&
                  (s.push(r.value), 2 !== s.length);
                  l = !0
                );
              } catch (e) {
                ((c = !0), (o = e));
              } finally {
                try {
                  if (
                    !l &&
                    null != n.return &&
                    ((a = n.return()), Object(a) !== a)
                  )
                    return;
                } finally {
                  if (c) throw o;
                }
              }
              return s;
            }
          })(h) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return y(e, 2);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? y(e, 2)
                    : void 0
              );
            }
          })(h) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })())[1],
        z = {
          imagesCDNUrl: "".concat(p.CDN_URL, "/images/towerrush"),
          fontsCDNUrl: "".concat(p.CDN_URL, "/fonts"),
          spinesCDNUrl: "".concat(p.CDN_URL, "/spines/towerrush/v2"),
          soundsCDNUrl: "".concat(p.CDN_URL, "/sounds/towerrush"),
        },
        B = {
          soundUrl: "".concat(z.soundsCDNUrl, "/sounds.mp3"),
          soundObj: {
            hang: [1e3, 1700],
            floorDrop: [4e3, 1300],
            floorDropTriple: [6e3, 3e3],
            frozenFloor: [1e4, 2200],
            templeFloor: [14e3, 2300],
            wheelRotate: [18e3, 4800],
            templeBonusMount: [24e3, 1500],
            templeBonusUnmount: [27e3, 1500],
            floorFail: [3e4, 1700],
            win: [32e3, 2600],
            bigWin: [36e3, 4e3],
          },
          musicUrl: "".concat(z.soundsCDNUrl, "/background.mp3"),
          musicObj: { background: [0, 1e7, !0] },
        },
        O = "START",
        C = "MIDDLE",
        P = "FINISH",
        _ = "TEMPLE_BONUS",
        T = "TEMPLE_BONUS_MIDDLE",
        A = 3374,
        D = "isShowIntro";
      function R(e) {
        return (
          (R =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          R(e)
        );
      }
      function F(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function M(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? F(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== R(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== R(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === R(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : F(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      const E = {
        setInitialState: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload,
            n = t.gameInfo,
            r = t.partnerInfo,
            o = t.gameResult,
            i = t.partnerConfiguration,
            a = n.possibleWin,
            s = n.floorsInfo,
            l = n.nextFloorType,
            c = n.isFrozenCashout,
            u = n.bet;
          if (
            ((e.playerInfo.win = null),
            (e.playerInfo.pressed = !1),
            (e.playerInfo.possibleWin = a),
            (e.playerInfo.bet =
              u ||
              (null == i ? void 0 : i.defaultBet) ||
              r.defaultBet ||
              r.minBet),
            (e.playerInfo.initialBet = e.playerInfo.bet),
            (e.gameInfo.isCashOutFrozen = c),
            (e.gameInfo.status = s ? C : O),
            (e.gameInfo.floorData = {
              nextFloorType: l,
              floors:
                null == s
                  ? void 0
                  : s.map(function (e) {
                      return M(
                        M({}, e),
                        {},
                        { bonusType: 3 === e.bonusType ? 1 : e.bonusType },
                      );
                    }),
            }),
            s)
          ) {
            var f = s.findIndex(function (e) {
              var t = e.bonusType;
              return 0 === t || 3 === t;
            });
            e.gameInfo.coefficients = s.map(function (e, t) {
              return { odd: e.odd, isFrozen: t <= f };
            });
          }
          ((e.gameInfo.check = {
            key: "-",
            salt: "-",
            hash: (null == o ? void 0 : o.hash) || "-",
          }),
            (e.partnerInfo = M(M({}, e.partnerInfo), r)),
            (e.isDataLoaded = !0));
        },
        setInitialStateHistory: function (e, t) {
          var n = t.payload.historyTickets;
          (n &&
            (e.history = n.filter(function (e) {
              return null !== e.win;
            })),
            (e.initialStateHistoryLoaded = !0));
        },
      };
      function N(e) {
        return (
          (N =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          N(e)
        );
      }
      function L(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function Z(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? L(Object(n), !0).forEach(function (t) {
                U(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : L(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function W(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      function U(e, t, n) {
        return (
          (t = (function (e) {
            var t = (function (e, t) {
              if ("object" !== N(e) || null === e) return e;
              var n = e[Symbol.toPrimitive];
              if (void 0 !== n) {
                var r = n.call(e, "string");
                if ("object" !== N(r)) return r;
                throw new TypeError(
                  "@@toPrimitive must return a primitive value.",
                );
              }
              return String(e);
            })(e);
            return "symbol" === N(t) ? t : String(t);
          })(t)) in e
            ? Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = n),
          e
        );
      }
      var K,
        Y,
        V = "engine",
        q = "fontSize",
        H = "deadLine",
        X = "ballonSkin",
        G = "towerBodies",
        Q = "currentTower",
        J = "towerCounter",
        $ = "scene-options",
        ee = "SceneContainer",
        te = "towersContainer",
        ne = "clouds-container",
        re = "scene-resolution",
        oe = "backgroundGraphic",
        ie = "towerCableGraphic",
        ae = "prevTowerPosition",
        se = "scene-main-container",
        le = "bodiesWorldStartPoint",
        ce = J,
        ue = G;
      const fe =
        (U((K = {}), ce, 1),
        U(K, ue, []),
        (Y = K),
        {
          get: function (e) {
            return Y[e];
          },
          set: function (e, t) {
            Y[e] = t;
          },
          actions: {
            addTowerBodies: function (e) {
              Y[ue] = [].concat(
                (function (e) {
                  return (
                    (function (e) {
                      if (Array.isArray(e)) return W(e);
                    })(e) ||
                    (function (e) {
                      if (
                        ("undefined" != typeof Symbol &&
                          null != e[Symbol.iterator]) ||
                        null != e["@@iterator"]
                      )
                        return Array.from(e);
                    })(e) ||
                    (function (e, t) {
                      if (e) {
                        if ("string" == typeof e) return W(e, t);
                        var n = Object.prototype.toString.call(e).slice(8, -1);
                        return (
                          "Object" === n &&
                            e.constructor &&
                            (n = e.constructor.name),
                          "Map" === n || "Set" === n
                            ? Array.from(e)
                            : "Arguments" === n ||
                                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                  n,
                                )
                              ? W(e, t)
                              : void 0
                        );
                      }
                    })(e) ||
                    (function () {
                      throw new TypeError(
                        "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                      );
                    })()
                  );
                })(Y[ue]),
                [e],
              );
            },
          },
          reset: function () {
            var e;
            Y = Z(Z({}, Y), {}, (U((e = {}), ce, 1), U(e, ue, []), e));
          },
          remove: function (e) {
            delete Y[e];
          },
        });
      var me;
      function de(e) {
        return (
          (de =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          de(e)
        );
      }
      function be(e, t, n) {
        return (
          (t = (function (e) {
            var t = (function (e, t) {
              if ("object" !== de(e) || null === e) return e;
              var n = e[Symbol.toPrimitive];
              if (void 0 !== n) {
                var r = n.call(e, "string");
                if ("object" !== de(r)) return r;
                throw new TypeError(
                  "@@toPrimitive must return a primitive value.",
                );
              }
              return String(e);
            })(e);
            return "symbol" === de(t) ? t : String(t);
          })(t)) in e
            ? Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = n),
          e
        );
      }
      var pe = "tower-constraint-hook",
        ye = "tower-constraint-cable",
        he = "success",
        ge = "failure",
        we = "bonus-triple",
        ve = ["frozen", "temple", "triple"],
        xe = w ? 0.75 : 1,
        ke =
          (be(
            (me = {
              tower1: { asset: "tower1", width: 191 * xe, height: 162 * xe },
              tower2: { asset: "tower2", width: 150 * xe, height: 180 * xe },
              tower3: { asset: "tower3", width: 141 * xe, height: 143 * xe },
              tower4: { asset: "tower4", width: 145 * xe, height: 173 * xe },
              tower5: { asset: "tower5", width: 143 * xe, height: 167 * xe },
            }),
            ve[0],
            { asset: "frozenTower", width: 153 * xe, height: 172 * xe },
          ),
          be(me, ve[1], {
            asset: "bonusTemple",
            width: 140 * xe,
            height: 138 * xe,
          }),
          be(me, ve[2], {
            asset: "bonusTriple",
            width: 160 * xe,
            height: 153 * xe,
          }),
          me);
      function je(e) {
        return (
          (je =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          je(e)
        );
      }
      function Se(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      function Ie(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function ze(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? Ie(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== je(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== je(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === je(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Ie(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      const Be = {
        addStake: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload,
            n = t.win,
            r = t.gameId,
            o = t.balance,
            i = t.bonusType,
            a = t.floorsInfo,
            s = t.isFinished,
            l = t.nextFloorType,
            c = t.isFrozenWheel,
            u = t.winCoefficient,
            f = t.isFrozenCashout,
            d = t.betType,
            b = r || e.gameInfo.gameId;
          ((e.playerInfo.pressed = !1),
            3 === d || 4 === d || (e.playerInfo.balance = o),
            (e.playerInfo.comingPossibleWin = n),
            (e.playerInfo.winCoefficient = u),
            (e.gameInfo.gameId = b),
            (e.gameInfo.status = C),
            (e.gameInfo.isFinished = s),
            (e.gameInfo.isReadyThrowFloor = !1),
            (e.gameInfo.isTempleFrozenWheel = c || 3 === i),
            (e.gameInfo.isTempleFrozenWin = 3 === i),
            (e.gameInfo.comingIsCashOutFrozen = f),
            (e.playerInfo.possibleWin = e.playerInfo.bet),
            (e.gameInfo.floorData = {
              nextFloorType: l,
              floors: a,
              bonusType: ve[e.gameInfo.isTempleFrozenWheel ? 1 : i],
              outcome: s ? ge : he,
            }));
        },
        step: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload,
            n = t.isFrozenWheel,
            r = t.isFinished,
            o = t.bonusType,
            i = t.floorsInfo,
            a = t.win,
            s = t.nextFloorType,
            l = t.isFrozenCashout,
            c = t.winCoefficient;
          ((e.playerInfo.pressed = !1),
            (e.playerInfo.comingPossibleWin = a),
            (e.playerInfo.winCoefficient = c),
            (e.gameInfo.status = C),
            (e.gameInfo.isFinished = r),
            (e.gameInfo.isReadyThrowFloor = !1),
            (e.gameInfo.comingIsCashOutFrozen = l),
            (e.gameInfo.isTempleFrozenWheel = n || 3 === o),
            (e.gameInfo.isTempleFrozenWin = 3 === o),
            (e.gameInfo.floorData = {
              nextFloorType: s,
              floors: i,
              bonusType: ve[e.gameInfo.isTempleFrozenWheel ? 1 : o],
              outcome: r ? ge : he,
            }));
        },
        setFinishGameState: function () {
          var e,
            t =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            n = (arguments.length > 1 ? arguments[1] : void 0).payload,
            r = n.gameId,
            o = n.win,
            i = n.hash,
            a = n.newHash,
            s = n.winCoefficient,
            l = t.playerInfo.bet;
          (t.history.unshift({
            gameId: x ? ++t.playerInfo.demoStakeId : r || t.gameInfo.gameId,
            bet: l,
            win: o,
            word: (null == i ? void 0 : i.word) || "-",
            salt: (null == i ? void 0 : i.salt) || "-",
            hash:
              (null === (e = t.gameInfo.check) || void 0 === e
                ? void 0
                : e.hash) || "-",
          }),
            (t.gameInfo.check = { key: "-", salt: "-", hash: a || "-" }),
            (t.gameInfo.status = P),
            (t.playerInfo.win = o),
            (t.playerInfo.demoGamesCount += 1),
            (t.playerInfo.pressed = !1),
            (t.playerInfo.winCoefficient = s));
        },
        setIsTabsPopupOpen: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.gameInfo.isOpenTabsPopup = t;
        },
        setPlayerPressed: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.playerInfo.pressed = t;
        },
        setGameStatus: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.gameInfo.status = t;
        },
        setBetAmount: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.playerInfo.bet = +(0, b.toNumberString)(t);
        },
        setAdditionalBetAmount: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.playerInfo.additionalBet = t;
        },
        setFloorDataAfterCollision: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload,
            n = t.odd,
            r = t.tripleIndex;
          ((e.gameInfo.floorDataAfterCollision = t),
            "number" == typeof r
              ? 2 === r &&
                ((e.playerInfo.possibleWin = e.playerInfo.comingPossibleWin),
                (e.gameInfo.isCashOutFrozen = e.gameInfo.comingIsCashOutFrozen))
              : n &&
                ((e.playerInfo.possibleWin = e.playerInfo.comingPossibleWin),
                (e.gameInfo.isCashOutFrozen =
                  e.gameInfo.comingIsCashOutFrozen)));
        },
        setIsReadyThrowFloor: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.gameInfo.isReadyThrowFloor = t;
        },
        setBonusWheelWinIndex: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = (arguments.length > 1 ? arguments[1] : void 0).payload;
          e.gameInfo.templeBonusWheelWinIndex = t;
        },
        setFrozeCoefficients: function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : m;
          ((e.gameInfo.isCashOutFrozen = !0),
            (e.gameInfo.coefficients = e.gameInfo.coefficients.map(
              function (e) {
                return ze(ze({}, e), {}, { isFrozen: !0 });
              },
            )),
            (e.playerInfo.possibleWin = e.playerInfo.comingPossibleWin));
        },
        resetFloorData: function () {
          var e,
            t,
            n =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            r = (arguments.length > 1 ? arguments[1] : void 0).payload,
            o =
              (null == r ? void 0 : r.odd) ||
              (null === (e = n.gameInfo.floorDataAfterCollision) || void 0 === e
                ? void 0
                : e.odd),
            i =
              (null == r ? void 0 : r.isFrozen) ||
              (null === (t = n.gameInfo.floorDataAfterCollision) || void 0 === t
                ? void 0
                : t.isFrozen);
          (o &&
            (n.gameInfo.coefficients = [].concat(
              (function (e) {
                return (
                  (function (e) {
                    if (Array.isArray(e)) return Se(e);
                  })(e) ||
                  (function (e) {
                    if (
                      ("undefined" != typeof Symbol &&
                        null != e[Symbol.iterator]) ||
                      null != e["@@iterator"]
                    )
                      return Array.from(e);
                  })(e) ||
                  (function (e, t) {
                    if (e) {
                      if ("string" == typeof e) return Se(e, t);
                      var n = Object.prototype.toString.call(e).slice(8, -1);
                      return (
                        "Object" === n &&
                          e.constructor &&
                          (n = e.constructor.name),
                        "Map" === n || "Set" === n
                          ? Array.from(e)
                          : "Arguments" === n ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                            ? Se(e, t)
                            : void 0
                      );
                    }
                  })(e) ||
                  (function () {
                    throw new TypeError(
                      "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                    );
                  })()
                );
              })(n.gameInfo.coefficients),
              [{ odd: o, isFrozen: i }],
            )),
            (n.gameInfo.floorDataAfterCollision = null));
        },
        clearBonusTempleData: function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : m;
          ((e.gameInfo.templeBonusWheelWinIndex = void 0),
            (e.gameInfo.isTempleFrozenWheel = void 0),
            (e.gameInfo.isTempleFrozenWin = void 0),
            (e.gameInfo.status = C));
        },
        resetActon: function () {
          (arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : m
          ).playerInfo.pressed = !1;
        },
        cleanData: function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            t = m.playerInfo,
            n = t.win,
            r = t.possibleWin,
            o = t.winCoefficient,
            i = m.gameInfo,
            a = i.coefficients,
            s = i.floorDataAfterCollision,
            l = i.isCashOutFrozen,
            c = i.floorData,
            u = i.comingIsCashOutFrozen,
            f = i.comingPossibleWin;
          ((e.playerInfo.win = n),
            (e.playerInfo.pressed = !1),
            (e.playerInfo.possibleWin = r),
            (e.playerInfo.winCoefficient = o),
            (e.gameInfo.isFinished = void 0),
            (e.gameInfo.floorData = c),
            (e.gameInfo.status = O),
            (e.gameInfo.coefficients = a),
            (e.gameInfo.isCashOutFrozen = l),
            (e.gameInfo.comingPossibleWin = f),
            (e.gameInfo.comingIsCashOutFrozen = u),
            (e.gameInfo.floorDataAfterCollision = s));
        },
        setIsIntroOpen: function (e, t) {
          var n = t.payload;
          e.gameInfo.isIntroOpen = n;
        },
      };
      function Oe(e) {
        return (
          (Oe =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          Oe(e)
        );
      }
      function Ce(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      function Pe(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function _e(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? Pe(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== Oe(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== Oe(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === Oe(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Pe(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      var Te = (0, i.createSlice)({
          name: "game",
          initialState: m,
          reducers: _e(_e(_e({}, a.actionCreators), E), Be),
          extraReducers: function (e) {
            Object.entries(a.actionCreators).forEach(function (t) {
              var n = (function (e, t) {
                  return (
                    (function (e) {
                      if (Array.isArray(e)) return e;
                    })(e) ||
                    (function (e, t) {
                      var n =
                        null == e
                          ? null
                          : ("undefined" != typeof Symbol &&
                              e[Symbol.iterator]) ||
                            e["@@iterator"];
                      if (null != n) {
                        var r,
                          o,
                          i,
                          a,
                          s = [],
                          l = !0,
                          c = !1;
                        try {
                          if (((i = (n = n.call(e)).next), 0 === t)) {
                            if (Object(n) !== n) return;
                            l = !1;
                          } else
                            for (
                              ;
                              !(l = (r = i.call(n)).done) &&
                              (s.push(r.value), s.length !== t);
                              l = !0
                            );
                        } catch (e) {
                          ((c = !0), (o = e));
                        } finally {
                          try {
                            if (
                              !l &&
                              null != n.return &&
                              ((a = n.return()), Object(a) !== a)
                            )
                              return;
                          } finally {
                            if (c) throw o;
                          }
                        }
                        return s;
                      }
                    })(e, t) ||
                    (function (e, t) {
                      if (e) {
                        if ("string" == typeof e) return Ce(e, t);
                        var n = Object.prototype.toString.call(e).slice(8, -1);
                        return (
                          "Object" === n &&
                            e.constructor &&
                            (n = e.constructor.name),
                          "Map" === n || "Set" === n
                            ? Array.from(e)
                            : "Arguments" === n ||
                                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                  n,
                                )
                              ? Ce(e, t)
                              : void 0
                        );
                      }
                    })(e, t) ||
                    (function () {
                      throw new TypeError(
                        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                      );
                    })()
                  );
                })(t, 2),
                r = n[0],
                o = n[1];
              e.addMatcher(function (e) {
                return e.type === "launcher/".concat(r);
              }, o);
            });
          },
        }),
        Ae = Te.actions;
      const De = Te.reducer,
        Re = function (e) {
          var t = e.getState,
            n = e.dispatch;
          return function (e) {
            return function (r) {
              var o = t(),
                i = o.services.bonuses,
                a = o.gameInfo.status;
              switch (null == r ? void 0 : r.type) {
                case "game/setGameStatus":
                  var s = r.payload;
                  ((i.enabled || i.disabledSwitcher) &&
                    s === O &&
                    i.disabledSwitcher &&
                    n(Ae.activateBonusService(!0)),
                    e(r));
                  break;
                case "launcher/setBonusEnabled":
                  var l,
                    c = r.payload,
                    u = null == i ? void 0 : i.list[0];
                  if (
                    u &&
                    (null == u || null === (l = u.type) || void 0 === l
                      ? void 0
                      : l.toLowerCase()) === p.BonusTypes.FreeBet
                  )
                    if (c) {
                      if (a !== O && a !== C) return;
                      n(Ae.setAdditionalBetAmount(u.bet));
                    } else n(Ae.setAdditionalBetAmount());
                  e(r);
                  break;
                default:
                  e(r);
              }
            };
          };
        };
      var Fe = (0, i.createDynamicMiddleware)(),
        Me = (0, i.configureStore)({
          reducer: De,
          devTools: !1,
          middleware: function (e) {
            return e().prepend(Fe.middleware).concat(Re);
          },
        }),
        Ee = n(8148),
        Ne = n.n(Ee),
        Le = function (e) {
          var t,
            n = e.playerInfo,
            r = e.partnerInfo,
            o = e.services,
            i = e.gameInfo,
            a = o.bonuses,
            s = i.status,
            l = i.isReadyThrowFloor,
            c = r.minBet,
            u = r.maxBet,
            f = r.defaultBet,
            m = n.additionalBet,
            d = n.win,
            b = n.pressed,
            y = n.initialBet,
            h = n.winCoefficient,
            g =
              (null == a || null === (t = a.selected) || void 0 === t
                ? void 0
                : t.type) === p.BonusTypes.FreeBet,
            w = 0 === d && s === P,
            v = Ge({ gameInfo: i }),
            x = !l || b || v;
          return {
            maxBet: u,
            status: s,
            defaultBetAmount: y || f || c,
            isDisabled: x || (g && s !== C),
            isBetButtonDisabled: x,
            isFinishAndLose: w,
            additionalBetAmount: m,
            isNotBigWin: h < 5,
          };
        },
        Ze = function (e) {
          var t,
            n = e.resources,
            r = e.services.bonuses,
            o = n.strAllIn,
            i =
              (null == r || null === (t = r.selected) || void 0 === t
                ? void 0
                : t.type) === p.BonusTypes.FreeBet;
          return { strAllIn: o, isDisabled: !x && i };
        },
        We = function () {
          var e,
            t,
            n =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : m,
            r = n.services.bonuses,
            o = n.gameInfo.status,
            i = n.resources,
            a = i.strFreeBet,
            s = i.strFreeAmount,
            l = i.strBuild;
          return {
            status: o,
            buttonText:
              x ||
              (null == r || null === (e = r.selected) || void 0 === e
                ? void 0
                : e.type) !== p.BonusTypes.FreeBet
                ? x ||
                  (null == r || null === (t = r.selected) || void 0 === t
                    ? void 0
                    : t.type) !== p.BonusTypes.FreeAmount
                  ? l
                  : s
                : a,
          };
        },
        Ue = function (e) {
          var t = e.resources,
            n = e.partnerInfo,
            r = e.playerInfo,
            o = t.strYouWin,
            i = n.currencyId;
          return { win: r.win, strYouWin: o, currencyId: i };
        },
        Ke = function (e) {
          var t;
          return null === (t = e.services.leaderBoard) ||
            void 0 === t ||
            null === (t = t.activeLeaderBoard) ||
            void 0 === t
            ? void 0
            : t.id;
        },
        Ye = function (e) {
          var t = e.resources,
            n = e.leadersMonthly,
            r = e.leadersCurrent,
            o = e.history,
            i = e.services.leaderBoard.activeLeaderBoard;
          return {
            leadersMonthly: n,
            leadersCurrent: r,
            history: o,
            resources: t,
            activeLeaderBoardId: null == i ? void 0 : i.id,
          };
        },
        Ve = function (e) {
          var t = e.partnerInfo,
            n = e.playerInfo,
            r = e.gameInfo,
            o = e.resources,
            i = t.currencyId,
            a = o.strCashout;
          return {
            possibleWin: n.possibleWin,
            strCashout: a,
            currencyId: i,
            isCashOutFrozen: r.isCashOutFrozen,
          };
        },
        qe = function (e) {
          var t = e.gameInfo,
            n = e.resources.strResults;
          return {
            coefficients: t.coefficients,
            isHide: Ge({ gameInfo: t }),
            strResults: n,
          };
        },
        He = function (e) {
          var t = e.gameInfo,
            n = t.templeBonusWheelWinIndex;
          return {
            coefficients: t.bonusWheelCoefficients,
            winIndex: n,
            isTempleFrozenWheel: t.isTempleFrozenWheel,
          };
        },
        Xe = function (e) {
          var t = e.gameInfo;
          return {
            floorData: t.floorData,
            isTempleBonusMode: Ge({ gameInfo: t }),
          };
        },
        Ge = function (e) {
          var t = e.gameInfo.status;
          return t === _ || t === T;
        },
        Qe = function (e) {
          return e.gameInfo.status === _;
        },
        Je = function (e) {
          var t = e.playerInfo,
            n = e.gameInfo,
            r = e.partnerInfo,
            o = e.resources,
            i = n.status,
            a = r.currencyId,
            s = t.win,
            l = t.winCoefficient;
          return {
            strYouWin: o.strYouWin,
            strCongratulations: o.strCongratulations,
            win: s,
            currencyId: a,
            isShow: i === P && l >= 5,
          };
        },
        $e = function (e) {
          var t = e.playerInfo,
            n = e.gameInfo.status,
            r = t.win,
            o = t.winCoefficient;
          return { isShow: n === P && (0 === r || o < 5), win: r };
        },
        et = function (e) {
          var t = e.services,
            n = e.gameInfo,
            r = t.settings,
            o = r.sound,
            i = r.music,
            a = n.status;
          return { sound: o, music: i, isHide: a === _ || a === T };
        },
        tt = function (e) {
          return !e.gameInfo.isIntroOpen;
        },
        nt = n(8416),
        rt = n(7608),
        ot = n(1350),
        it = n(433),
        at = n.n(it),
        st = n(8699),
        lt = "".concat(z.imagesCDNUrl, "/global/switchBtn.webp"),
        ct = "url(".concat(lt, ") no-repeat center/100% 100%"),
        ut = "".concat(z.imagesCDNUrl, "/global/secondaryBtn.webp"),
        ft = "url(".concat(ut, ") no-repeat center/100% 100%"),
        mt = "".concat(z.imagesCDNUrl, "/global/secondaryBtnSm.webp"),
        dt = "url(".concat(mt, ") no-repeat center/100% 100%"),
        bt = { background: ct },
        pt = "".concat(z.imagesCDNUrl, "/desktop/headerBg.webp"),
        yt = {
          gameHeader: {
            container: {
              background: "url(".concat(
                pt,
                ") no-repeat center/100% 100% #3a3a3a",
              ),
            },
          },
          promotions: { container: { borderRadius: "var(--mainRadiusBig)" } },
          checkHashCode: {
            container: { background: "var(--mainPopupBg)" },
            buttonBlock: { background: "var(--secondaryButtonLayer1)" },
            buttonInner: { background: ft },
          },
          aboutHashCode: { container: { background: "var(--mainPopupBg)" } },
          bonusAside: {
            container: { background: "var(--mainPopupBg)" },
            button: { background: "var(--secondaryButtonLayer1)" },
            buttonInner: { background: ft },
          },
          gameAsideInner: { background: "var(--gameAsideBg)" },
          bonusListBar: { container: { background: "var(--mainPopupBg)" } },
          sliderView: {
            list: { background: "rgba(var(--white), 0.14)" },
            switcherInner: bt,
          },
        },
        ht = n(5500),
        gt = n(8442),
        wt = n.n(gt);
      function vt(e) {
        return (
          (vt =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          vt(e)
        );
      }
      var xt = ["editableBody", "editableGraphic"],
        kt = ["graphicDestroy"];
      function jt(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function St(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? jt(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== vt(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== vt(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === vt(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : jt(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function It(e, t) {
        if (null == e) return {};
        var n,
          r,
          o = (function (e, t) {
            if (null == e) return {};
            var n,
              r,
              o = {},
              i = Object.keys(e);
            for (r = 0; r < i.length; r++)
              ((n = i[r]), t.indexOf(n) >= 0 || (o[n] = e[n]));
            return o;
          })(e, t);
        if (Object.getOwnPropertySymbols) {
          var i = Object.getOwnPropertySymbols(e);
          for (r = 0; r < i.length; r++)
            ((n = i[r]),
              t.indexOf(n) >= 0 ||
                (Object.prototype.propertyIsEnumerable.call(e, n) &&
                  (o[n] = e[n])));
        }
        return o;
      }
      var zt = function (e) {
          var t = e.data,
            n = e.body,
            r = e.graphic,
            o = e.graphicKey,
            i = e.bodyKey;
          return t.findIndex(function (e) {
            return n
              ? e.body === n
              : r
                ? e.graphics === r
                : o
                  ? o === e.graphic.graphicKey
                  : i
                    ? i === e.body.bodyKey
                    : e.body.graphicKey === r.graphicKey;
          });
        },
        Bt = (function () {
          var e = [];
          return {
            add: function (t) {
              return e.push(t);
            },
            get: function (t) {
              var n = t.body,
                r = t.graphic,
                o = zt({ data: e, body: n, graphic: r });
              return e[o];
            },
            edit: function (t) {
              var n = t.editableBody,
                r = t.editableGraphic,
                o = It(t, xt),
                i = zt(St({ data: e }, o));
              r ? (e[i].graphics = r) : n && (e[i].body = n);
            },
            remove: function (t) {
              var n = t.graphicDestroy,
                r = It(t, kt),
                o = zt(St({ data: e }, r));
              if (n) {
                var i = (e[o] || {}).graphics;
                i && !i._destroyed && i.destroy();
              }
              -1 !== o && e.splice(o, 1);
            },
            removeAll: function () {
              e = [];
            },
            update: function () {
              var t;
              null === (t = e) ||
                void 0 === t ||
                t.forEach(function (e) {
                  var t = e.graphics,
                    n = e.body,
                    r = e.isConstraint;
                  t &&
                    n &&
                    !t._destroyed &&
                    (r
                      ? ((t.position = n.pointB || 0),
                        (t.rotation = n.angle || 0))
                      : ((t.position = n.position || 0),
                        (t.rotation = n.angle || 0)));
                });
            },
          };
        })();
      const Ot = Bt;
      var Ct,
        Pt =
          ((Ct = { x: 0, y: 0 }),
          {
            add: function (e) {
              var t = fe.get(V);
              gt.Composite.add(t.world, e);
            },
            remove: function (e) {
              var t = e.bodies,
                n = e.graphicDestroy,
                r = fe.get(V);
              (Array.isArray(t)
                ? t.forEach(function (e) {
                    return Ot.remove({ body: e, graphicDestroy: n });
                  })
                : Ot.remove({ body: t, graphicDestroy: n }),
                gt.World.remove(r.world, t));
            },
            translate: function (e) {
              var t = e.x,
                n = e.y,
                r = fe.get(V);
              (gt.Composite.translate(r.world, {
                x: Ct.x || 0,
                y: n - Ct.y || 0,
              }),
                (Ct = { x: t, y: n }));
            },
            translateComplete: function () {
              Ct = { x: 0, y: 0 };
            },
            removeAll: function () {},
          });
      const _t = Pt;
      var Tt = {
        Sinusoidal: {
          In: function (e) {
            return 1 - Math.cos((e * Math.PI) / 2);
          },
          Out: function (e) {
            return Math.sin((e * Math.PI) / 2);
          },
          InOut: function (e) {
            return -(Math.cos(Math.PI * e) - 1) / 2;
          },
        },
        Quadratic: {
          In: function (e) {
            return e * e;
          },
          Out: function (e) {
            return 1 - (1 - e) * (1 - e);
          },
          InOut: function (e) {
            return e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2;
          },
        },
        Cubic: {
          In: function (e) {
            return e * e * e;
          },
          Out: function (e) {
            return 1 - Math.pow(1 - e, 3);
          },
          InOut: function (e) {
            return e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
          },
        },
        Quartic: {
          In: function (e) {
            return e * e * e * e;
          },
          Out: function (e) {
            return 1 - Math.pow(1 - e, 4);
          },
          InOut: function (e) {
            return e < 0.5
              ? 8 * e * e * e * e
              : 1 - Math.pow(-2 * e + 2, 4) / 2;
          },
        },
        Quintic: {
          In: function (e) {
            return e * e * e * e * e;
          },
          Out: function (e) {
            return 1 - Math.pow(1 - e, 5);
          },
          InOut: function (e) {
            return e < 0.5
              ? 16 * e * e * e * e * e
              : 1 - Math.pow(-2 * e + 2, 5) / 2;
          },
        },
        Exponential: {
          In: function (e) {
            return 0 === e ? 0 : Math.pow(2, 10 * e - 10);
          },
          Out: function (e) {
            return 1 === e ? 1 : 1 - Math.pow(2, -10 * e);
          },
          InOut: function (e) {
            return 0 === e
              ? 0
              : 1 === e
                ? 1
                : e < 0.5
                  ? Math.pow(2, 20 * e - 10) / 2
                  : (2 - Math.pow(2, -20 * e + 10)) / 2;
          },
        },
        Circular: {
          In: function (e) {
            return 1 - Math.sqrt(1 - Math.pow(e, 2));
          },
          Out: function (e) {
            return Math.sqrt(1 - Math.pow(e - 1, 2));
          },
          InOut: function (e) {
            return e < 0.5
              ? (1 - Math.sqrt(1 - Math.pow(2 * e, 2))) / 2
              : (Math.sqrt(1 - Math.pow(-2 * e + 2, 2)) + 1) / 2;
          },
        },
        Back: {
          In: function (e) {
            return 2.70158 * e * e * e - 1.70158 * e * e;
          },
          Out: function (e) {
            return (
              1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2)
            );
          },
          InOut: function (e) {
            var t = 2.5949095;
            return e < 0.5
              ? (Math.pow(2 * e, 2) * (7.189819 * e - t)) / 2
              : (Math.pow(2 * e - 2, 2) * ((t + 1) * (2 * e - 2) + t) + 2) / 2;
          },
        },
        Elastic: {
          In: function (e) {
            var t = (2 * Math.PI) / 3;
            return 0 === e
              ? 0
              : 1 === e
                ? 1
                : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * t);
          },
          Out: function (e) {
            var t = (2 * Math.PI) / 3;
            return 0 === e
              ? 0
              : 1 === e
                ? 1
                : Math.pow(2, -10 * e) * Math.sin((10 * e - 0.75) * t) + 1;
          },
          InOut: function (e) {
            var t = (2 * Math.PI) / 4.5;
            return 0 === e
              ? 0
              : 1 === e
                ? 1
                : e < 0.5
                  ? (-Math.pow(2, 20 * e - 10) *
                      Math.sin((20 * e - 11.125) * t)) /
                    2
                  : (Math.pow(2, -20 * e + 10) *
                      Math.sin((20 * e - 11.125) * t)) /
                      2 +
                    1;
          },
        },
        Bounce: {
          In: function (e) {
            return 1 - Tt.Bounce.Out(1 - e);
          },
          Out: function (e) {
            var t = 7.5625,
              n = 2.75;
            return e < 1 / n
              ? t * e * e
              : e < 2 / n
                ? t * (e -= 1.5 / n) * e + 0.75
                : e < 2.5 / n
                  ? t * (e -= 2.25 / n) * e + 0.9375
                  : t * (e -= 2.625 / n) * e + 0.984375;
          },
          InOut: function (e) {
            return e < 0.5
              ? (1 - Tt.Bounce.Out(1 - 2 * e)) / 2
              : (1 + Tt.Bounce.Out(2 * e - 1)) / 2;
          },
        },
        Quart: {
          In: function (e) {
            return e * e * e * e;
          },
        },
        Quadric: {
          InOut: function (e) {
            return e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2;
          },
          Out: function (e) {
            return 1 - (1 - e) * (1 - e);
          },
        },
        Circ: {
          Out: function (e) {
            return Math.sqrt(1 - (e - Math.pow(1, 2)));
          },
        },
        Sine: {
          In: function (e) {
            return 1 - Math.cos((e * Math.PI) / 2);
          },
          Out: function (e) {
            return Math.sin((e * Math.PI) / 2);
          },
        },
        easeExpo: {
          In: function (e) {
            return 0 === e ? 0 : Math.pow(2, 10 * e - 10);
          },
          Out: function (e) {
            return 1 === e ? 1 : 1 - Math.pow(2, -10 * e);
          },
        },
        easeQuart: {
          In: function (e) {
            return e * e * e * e;
          },
          Out: function (e) {
            return 1 - Math.pow(1 - e, 4);
          },
        },
      };
      const At = Tt;
      var Dt;
      function Rt(e) {
        return (
          (Rt =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          Rt(e)
        );
      }
      function Ft(e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          ((r.enumerable = r.enumerable || !1),
            (r.configurable = !0),
            "value" in r && (r.writable = !0),
            Object.defineProperty(e, Et(r.key), r));
        }
      }
      function Mt(e, t, n) {
        return (
          (t = Et(t)) in e
            ? Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = n),
          e
        );
      }
      function Et(e) {
        var t = (function (e, t) {
          if ("object" !== Rt(e) || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var r = n.call(e, "string");
            if ("object" !== Rt(r)) return r;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return String(e);
        })(e);
        return "symbol" === Rt(t) ? t : String(t);
      }
      var Nt = (function () {
        function e(t) {
          (!(function (e, t) {
            if (!(e instanceof t))
              throw new TypeError("Cannot call a class as a function");
          })(this, e),
            e.counter++,
            (e.instances[e.counter] = this),
            (this._start = t),
            (this._currentStart = t),
            (this.id = e.counter),
            (this._repeat = 0),
            (this.elapsed = 0),
            (this.results = {}),
            (this.repeatCounter = 0),
            (this.isYoyoInit = !1),
            (this._isStarted = !1));
        }
        var t, n, r;
        return (
          (t = e),
          (r = [
            {
              key: "removeAll",
              value: function () {
                ((e.counter = 0), (e.instances = {}));
              },
            },
          ]),
          (n = [
            {
              key: "to",
              value: function (e, t) {
                if ("number" != typeof t || Number.isNaN(t))
                  throw new Error("Tween: Invalid duration type");
                return (
                  (this._currentEnd = e),
                  (this._end = e),
                  (this._duration = t),
                  this
                );
              },
            },
            {
              key: "easing",
              value: function (e, t) {
                return ((this._easing = { default: e, specifics: t }), this);
              },
            },
            {
              key: "yoyo",
              value: function (e) {
                return ((this._yoyo = e), this);
              },
            },
            {
              key: "delay",
              value: function (e) {
                return ((this._delay = e), this);
              },
            },
            {
              key: "repeat",
              value: function (e) {
                return ((this._repeat = e), this);
              },
            },
            {
              key: "onStart",
              value: function (e) {
                return ((this._onStart = e), this);
              },
            },
            {
              key: "onUpdate",
              value: function (e) {
                return ((this._onUpdate = e), this);
              },
            },
            {
              key: "onComplete",
              value: function (e) {
                return ((this._onComplete = e), this);
              },
            },
            {
              key: "destroy",
              value: function () {
                e.instances[this.id] &&
                  ((e.instances[this.id] = !0), delete e.instances[this.id]);
              },
            },
            {
              key: "skip",
              value: function () {
                this._isSkipped = !0;
              },
            },
          ]) && Ft(t.prototype, n),
          r && Ft(t, r),
          Object.defineProperty(t, "prototype", { writable: !1 }),
          e
        );
      })();
      ((Dt = Nt),
        Mt(Nt, "counter", 0),
        Mt(Nt, "instances", {}),
        Mt(Nt, "update", function (e) {
          !(function (e) {
            var t = e.delta,
              n = e.instances;
            Object.values(n).forEach(function (e) {
              var n = e._start,
                r = e._end,
                o = e._currentStart,
                i = e._currentEnd,
                a = e._delay,
                s = e._duration,
                l = e._isStarted,
                c = e._isSkipped,
                u = e._yoyo,
                f = e._repeat,
                m = e._easing,
                d = e._onStart,
                b = e._onUpdate,
                p = e._onComplete;
              if (a > 0) e._delay -= t;
              else {
                l || ("function" == typeof d && d(), (e._isStarted = !0));
                var y = e.elapsed + t,
                  h = y / s,
                  g = h >= 1 || c;
                if (
                  ((e.elapsed = y),
                  Object.keys(o).forEach(function (t) {
                    var n,
                      r = h,
                      a = o[t],
                      s = i[t],
                      l = s;
                    if (Array.isArray(s)) {
                      var c = Math.floor(h * s.length);
                      g
                        ? ((r = 1),
                          (l = s[s.length - 1]),
                          (a = s[s.length - 2]))
                        : (c && (a = s[c - 1]),
                          (l = s[c]),
                          (r = s.length * (r % (1 / s.length))));
                    }
                    var u = m && ((m.specifics && m.specifics[t]) || m.default);
                    (u && (r = u(r)),
                      (n = g ? l : a + (l - a) * r),
                      (e.results[t] = n));
                  }),
                  "function" == typeof b && b(e.results, h),
                  g)
                )
                  if (!u || e.isYoyoInit || c) {
                    if (!e.preFinish) return void (e.preFinish = !0);
                    if (("function" == typeof p && p(e.results), f > 1))
                      return (
                        e._repeat--,
                        (e.elapsed = 0),
                        (e._currentStart = n),
                        (e._currentEnd = r),
                        (e.isYoyoInit = !1),
                        (e._isStarted = !1),
                        void (e.result = {})
                      );
                    e.destroy();
                  } else
                    ((e._currentStart = r),
                      (e._currentEnd = n),
                      (e.elapsed = 0),
                      (e.isYoyoInit = !0));
              }
            });
          })({ delta: e.delta, instances: Dt.instances });
        }));
      const Lt = Nt;
      function Zt(e, t) {
        return (
          (function (e) {
            if (Array.isArray(e)) return e;
          })(e) ||
          (function (e, t) {
            var n =
              null == e
                ? null
                : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                  e["@@iterator"];
            if (null != n) {
              var r,
                o,
                i,
                a,
                s = [],
                l = !0,
                c = !1;
              try {
                if (((i = (n = n.call(e)).next), 0 === t)) {
                  if (Object(n) !== n) return;
                  l = !1;
                } else
                  for (
                    ;
                    !(l = (r = i.call(n)).done) &&
                    (s.push(r.value), s.length !== t);
                    l = !0
                  );
              } catch (e) {
                ((c = !0), (o = e));
              } finally {
                try {
                  if (
                    !l &&
                    null != n.return &&
                    ((a = n.return()), Object(a) !== a)
                  )
                    return;
                } finally {
                  if (c) throw o;
                }
              }
              return s;
            }
          })(e, t) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return Wt(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? Wt(e, t)
                    : void 0
              );
            }
          })(e, t) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function Wt(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var Ut = V,
        Kt = oe,
        Yt = H,
        Vt = ne,
        qt = G,
        Ht = le,
        Xt = function (e) {
          var t = e.height,
            n = e.toDown,
            r = e.callback,
            o = e.skip,
            i = fe.get(Ut),
            a = fe.get(qt),
            s = fe.get(Kt),
            l = fe.get(Vt),
            c = fe.get(Ht),
            u = fe.get(X),
            f = fe.get(re);
          if (null != a && a.length && n) {
            var m = a[a.length - 1];
            new Lt({ angle: m.angle })
              .to({ angle: 0 }, 2e3)
              .easing(At.Cubic.Out)
              .onUpdate(function (e) {
                var t = e.angle;
                m && gt.Body.setAngle(m, t);
              });
          }
          if (l && !l._destroyed) {
            var d = fe.get(Yt),
              b = fe.get($),
              p = n ? c - gt.Composite.bounds(i.world).max.y : t;
            n &&
              gt.Body.setPosition(d, {
                x: d.position.x,
                y: Math.abs(p) + b.deadLine.y,
              });
            var y = {
                worldY: 0,
                backgroundY: s.position.y,
                cloudContainerY: l.position.y,
              },
              h = {
                worldY: p,
                cloudContainerY: n ? 0 : l.position.y + t / 4,
                backgroundY: n ? f.height - s.height : s.position.y + t,
              };
            (u &&
              ((y.ballonSkinY = u.position.y),
              (h.ballonSkinY = u.position.y + (n ? p / 5 : t / 2))),
              new Lt(y)
                .to(h, o ? 0 : n ? 2e3 : 500)
                .easing(At.Cubic.InOut)
                .onUpdate(function (e) {
                  var t = e.backgroundY,
                    n = e.worldY,
                    r = e.cloudContainerY,
                    o = e.ballonSkinY;
                  (_t.translate({ y: n }),
                    l && !l._destroyed && (l.position.y = r),
                    s &&
                      !s._destroyed &&
                      (null == s ? void 0 : s.position.y) <= 0 &&
                      (s.position.y = t > 0 ? 0 : t),
                    u && !u._destroyed && (u.position.y = o));
                })
                .onComplete(function () {
                  (_t.translateComplete(),
                    "function" == typeof r && r(),
                    n || gt.Body.translate(d, { x: 0, y: -t }),
                    u &&
                      !u._destroyed &&
                      new Lt({ y: u.position.y })
                        .to({ y: b.balloonSkin.yStart }, 2e3)
                        .easing(At.Quadric.InOut)
                        .onUpdate(function (e) {
                          var t = e.y;
                          u && !u._destroyed && (u.position.y = t);
                        }));
                }));
          }
        },
        Gt = function (e) {
          var t = ht.Cache.get(e);
          if (!t) throw new Error("Asset ".concat(e, " not found in cache"));
          return t;
        },
        Qt = function (e, t) {
          return Gt(e).textures[t];
        },
        Jt = function (e) {
          for (var t = e.pairs, n = e.actions, r = 0; r < t.length; r++)
            for (
              var o = t[r],
                i = { bodyA: o.bodyA, bodyB: o.bodyB },
                a = 0,
                s = Object.entries(i);
              a < s.length;
              a++
            ) {
              var l = Zt(s[a], 2),
                c = l[0],
                u = l[1],
                f = o["bodyA" === c ? "bodyB" : "bodyA"],
                m = n[u.label];
              m && "function" == typeof m && m({ firstBody: u, secondBody: f });
            }
        },
        $t = function (e) {
          return ((180 / Math.PI) * e) % 360;
        },
        en = function (e, t) {
          return e.children.find(function (e) {
            return e.name === t;
          });
        },
        tn = function () {
          var e = fe.get(Ut),
            t = gt.Composite.allBodies(e.world).filter(function (e) {
              return "tower" === e.label;
            });
          t.length > 4 &&
            _t.remove({
              bodies: t.splice(0, t.length - 4),
              graphicDestroy: !0,
            });
        },
        nn = function (e, t) {
          return ke["number" == typeof t ? ve[t] : "tower".concat(e)];
        };
      function rn(e) {
        return (
          (rn =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          rn(e)
        );
      }
      function on(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function an(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? on(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== rn(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== rn(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === rn(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : on(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      var sn = z.imagesCDNUrl,
        ln = z.fontsCDNUrl,
        cn = z.spinesCDNUrl,
        un = k ? "/skinning/".concat(k) : "",
        fn = new (function () {
          ((this.fonts = {
            RubikBlack: "".concat(ln, "/RubikBlack/RubikBlack.woff"),
          }),
            (this.afterLoadFonts = {
              RubikLight: "".concat(ln, "/RubikLight/RubikLight.woff"),
              RubikRegular: "".concat(ln, "/RubikRegular/RubikRegular.woff"),
              RubikMedium: "".concat(ln, "/RubikMedium/RubikMedium.woff"),
              RubikBold: "".concat(ln, "/RubikBold/RubikBold.woff"),
            }),
            (this.images = {
              buildBtn: "".concat(sn, "/").concat(S, "/buildBtn.webp"),
              betPartBorder: ""
                .concat(sn, "/")
                .concat(S, "/betPartBorder.webp"),
              logo: "".concat(sn).concat(un, "/").concat(S, "/logo.webp"),
            }),
            (this.spines = {
              frozenTower: {
                src: "".concat(cn, "/tr_tower_rush_frozen.json"),
                spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
              },
            }),
            (this.sprites = new (function () {
              ((this.globalBeforeLoadSpritePack = [
                "".concat(sn, "/global/beforeLoad/global.json"),
              ]),
                (this.backgroundBack = [
                  "".concat(sn, "/").concat(S, "/background-back.webp"),
                ]),
                (this.backgroundFront = [
                  "".concat(sn, "/").concat(S, "/background-front.webp"),
                ]),
                (this.bonusFrozenText = [
                  "".concat(sn, "/").concat(S, "/bonus-frozen.webp"),
                ]),
                (this.bonusTripleText = [
                  "".concat(sn, "/").concat(S, "/bonus-triple.webp"),
                ]),
                (this.basisTower = [
                  "".concat(sn, "/").concat(S, "/basis-tower.webp"),
                ]),
                k
                  ? ((this.airBalloon = ""
                      .concat(sn)
                      .concat(un, "/airballoon.webp")),
                    this.bonusFrozenText.unshift(
                      ""
                        .concat(sn)
                        .concat(un, "/")
                        .concat(S, "/bonus-frozen.webp"),
                    ),
                    this.bonusTripleText.unshift(
                      ""
                        .concat(sn)
                        .concat(un, "/")
                        .concat(S, "/bonus-triple.webp"),
                    ),
                    this.basisTower.unshift(
                      ""
                        .concat(sn)
                        .concat(un, "/")
                        .concat(S, "/basis-tower.webp"),
                    ),
                    this.backgroundFront.unshift(
                      ""
                        .concat(sn)
                        .concat(un, "/")
                        .concat(S, "/background-front.webp"),
                    ),
                    this.backgroundBack.unshift(
                      ""
                        .concat(sn)
                        .concat(un, "/")
                        .concat(S, "/background-back.webp"),
                    ),
                    this.globalBeforeLoadSpritePack.unshift(
                      ""
                        .concat(sn)
                        .concat(un, "/global/beforeLoad/global.json"),
                    ),
                    j &&
                      (this.basisTower.unshift(
                        ""
                          .concat(sn)
                          .concat(un, "/")
                          .concat(j, "/")
                          .concat(S, "/basis-tower.webp"),
                      ),
                      (this.airBalloon = ""
                        .concat(sn)
                        .concat(un, "/")
                        .concat(j, "/airballoon.webp"))))
                  : j &&
                    (this.basisTower.unshift(
                      ""
                        .concat(sn, "/")
                        .concat(j, "/")
                        .concat(S, "/basis-tower.webp"),
                    ),
                    this.backgroundFront.unshift(
                      ""
                        .concat(sn, "/")
                        .concat(j, "/")
                        .concat(S, "/background-front.webp"),
                    )));
            })()),
            (this.afterLoadSprites = new (function () {
              ((this.coefficientSmoke = {
                src: "".concat(cn, "/tr_result_smoke.json"),
                spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
              }),
                (this.bonusTempleFire = {
                  src: "".concat(cn, "/tr_bonus_torch_fire_web.json"),
                  spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
                }),
                (this.coefficientSmokeTriple = {
                  src: "".concat(cn, "/tr_triple_bonus_smoke.json"),
                  spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
                }),
                (this.bonusTempleWheelFrameHighlight = {
                  src: "".concat(cn, "/tr_bonus_wheel_stone.json"),
                  spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
                }),
                (this.bonusTempleWheelFrameSectorGlowSpine = {
                  src: "".concat(cn, "/tr_bonus_sector_glow.json"),
                  spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
                }),
                (this.dropSmoke = {
                  src: "".concat(cn, "/tr_drop_smoke.json"),
                  spineAtlasFile: "".concat(cn, "/tr_all.atlas"),
                }),
                (this.bonusTempleWheel = "".concat(
                  sn,
                  "/global/bonus-temple-wheel.webp",
                )),
                (this.bonusTempleTextShine = "".concat(
                  sn,
                  "/global/temple-text-shine.png",
                )),
                (this.bonusTempleWheelFrozen = "".concat(
                  sn,
                  "/global/bonus-temple-wheel-frozen.webp",
                )),
                (this.bonusTempleWheelArrow = "".concat(
                  sn,
                  "/global/bonus-temple-wheel-arrow.webp",
                )),
                (this.bonusTempleWheelCenter = "".concat(
                  sn,
                  "/global/bonus-temple-wheel-centre.webp",
                )),
                (this.bonusTempleWheelBackShadow = "".concat(
                  sn,
                  "/global/bonus-temple-wheel-back.webp",
                )),
                (this.bonusTempleBackground = ""
                  .concat(sn, "/")
                  .concat(S, "/bonus-temple-background.webp")),
                (this.bonusTempleWheelFrameShadow = "".concat(
                  sn,
                  "/global/bonus-temple-wheel-frame-shadow.webp",
                )),
                (this.bonusTempleText = [
                  "".concat(sn, "/").concat(S, "/bonus-temple.webp"),
                ]),
                k &&
                  this.bonusTempleText.unshift(
                    ""
                      .concat(sn)
                      .concat(un, "/")
                      .concat(S, "/bonus-temple.webp"),
                  ));
            })()),
            (this.afterLoadImages = {
              win: "".concat(sn, "/").concat(S, "/win.webp"),
              lose: "".concat(sn, "/").concat(S, "/lose.webp"),
              bigWin: "".concat(sn, "/").concat(S, "/bigWin.webp"),
              sprite: "".concat(sn, "/").concat(S, "/sprite.webp"),
              bigWinPopupBG: ""
                .concat(sn, "/")
                .concat(S, "/bigWinPopupBG.webp"),
            }));
        })(),
        mn = {
          sun: function () {
            return Qt("globalBeforeLoadSpritePack", "sun");
          },
          shine: function () {
            return Qt("globalBeforeLoadSpritePack", "shine");
          },
          hook: function () {
            return Qt("globalBeforeLoadSpritePack", "hook");
          },
          hookCable: function () {
            return Qt("globalBeforeLoadSpritePack", "hook-cable");
          },
          cloud1: function () {
            return Qt("globalBeforeLoadSpritePack", "cloud-1");
          },
          cloud2: function () {
            return Qt("globalBeforeLoadSpritePack", "cloud-2");
          },
          tower1: function () {
            return Qt("globalBeforeLoadSpritePack", "tower-1");
          },
          tower2: function () {
            return Qt("globalBeforeLoadSpritePack", "tower-2");
          },
          tower3: function () {
            return Qt("globalBeforeLoadSpritePack", "tower-3");
          },
          tower4: function () {
            return Qt("globalBeforeLoadSpritePack", "tower-4");
          },
          tower5: function () {
            return Qt("globalBeforeLoadSpritePack", "tower-5");
          },
          bonusTemple: function () {
            return Qt("globalBeforeLoadSpritePack", "bonus-temple");
          },
          bonusTriple: function () {
            return Qt("globalBeforeLoadSpritePack", "bonus-triple");
          },
        },
        dn = an(an(an(an({}, fn.fonts), fn.spines), fn.sprites), fn.images),
        bn = an(
          an(an({}, fn.afterLoadSprites), fn.afterLoadImages),
          fn.afterLoadFonts,
        ),
        pn = [
          "".concat(p.CDN_URL, "/fonts/RubikLight/RubikLight.woff"),
          "".concat(p.CDN_URL, "/fonts/RubikRegular/RubikRegular.woff"),
          "".concat(p.CDN_URL, "/fonts/RubikMedium/RubikMedium.woff"),
          "".concat(p.CDN_URL, "/fonts/RubikBold/RubikBold.woff"),
        ],
        yn = "".concat(p.CDN_URL, "/fonts/index.css"),
        hn = ""
          .concat(p.CDN_URL, "/images/")
          .concat("towerrush", "/favicon/favicon.ico"),
        gn = "".concat(p.CDN_URL, "/gifs/rotate.gif"),
        wn = {
          "--appBg": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/desktop/bg.webp)"),
          "--resultItemFrozen": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/global/resultItemFrozen.webp)"),
          "--bigWinPopupBG": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/bigWinPopupBG.webp)"),
          "--bigWinBg": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/bigWin.webp)"),
          "--bigWinPopupSprite": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/sprite.webp)"),
          "--winBg": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/win.webp)"),
          "--loseBg": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/lose.webp)"),
          "--betPartBorder": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/betPartBorder.webp)"),
          "--cashoutBtn": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/cashoutBtn.webp)"),
          "--cashoutBtnFrozen": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/cashoutBtnFrozen.webp)"),
          "--buildBtn": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/buildBtn.webp)"),
          "--buildBtnBolt": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/global/buildBtnBolt.webp)"),
          "--betInputBackground": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/global/betInputBackground.webp)"),
          "--quickBtnBackground": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/global/quickBtnBackground.webp)"),
          "--buildBtnLines": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/buildBtnLines.webp)"),
          "--buildSnow": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/winter/mobile/buildSnow.webp)"),
          "--halfBuildSnow": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/winter/mobile/halfBuildSnow.webp)"),
          "--cashoutSnow": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/winter/mobile/cashoutSnow.webp)"),
          "--boardItem": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/intro/boardItem.webp)"),
          "--boardItemArrow": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/intro/boardItemArrow.webp)"),
          "--resultRow": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/intro/resultRow.webp)"),
          "--resultRowArrow": "url("
            .concat(p.CDN_URL, "/images/")
            .concat("towerrush", "/")
            .concat(S, "/intro/resultRowArrow.webp)"),
        },
        vn = "".concat(z.imagesCDNUrl, "/mobile/headerBg.webp"),
        xn = {
          gameHeader: {
            container: {
              background: "url(".concat(
                vn,
                ") no-repeat center/100% 100% #3a3a3a",
              ),
            },
          },
          aside: { logoImg: fn.images.logo },
          bonusListBar: { container: { background: "var(--mainPopupBg)" } },
          keyboard: { okButton: { background: dt } },
          checkHashCode: {
            container: { background: "var(--mainPopupBg)" },
            buttonInner: { background: ft },
          },
          aboutHashCode: { container: { background: "var(--mainPopupBg)" } },
          sliderView: {
            header: { height: "auto" },
            switcherInner: bt,
            list: {
              background: "rgba(var(--white),0.14)",
              width: "calc(100% - 0.5em)",
              border: "1px solid ",
              borderColor: " var(--mainLayoutBorderColor)",
              borderRadius: "3em",
            },
          },
          table: {
            container: { height: "100%", padding: 0 },
            header: { paddingRight: "0.5em" },
            body: {
              height: "calc(100% - 6em)",
              paddingRight: "0.5em",
              overflowY: "auto",
            },
          },
          backdrop: { container: { zIndex: 5 } },
          mobileHistory: {
            historyContainer: { background: "var(--historyContainerBg)" },
            boxTable: {
              row: {
                background: "rgba(var(--white),0.04)",
                borderColor: "rgba(var(--white),0.24)",
              },
              winRow: {
                background: "var(--winRowBg)",
                borderColor: "var(--winRowBorderColor)",
              },
            },
          },
          chatBtn: {
            container: {
              height: "1.625em",
              width: "1.625em",
              padding: "0.25em",
              border: "0 none",
              background:
                "radial-gradient(100% 100% at 50% 0%, #92d0de 11.46%, #0086b0 100%)",
            },
          },
        },
        kn = n(5439),
        jn = n.n(kn),
        Sn = n(5893);
      function In(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var zn = function (e) {
        var t = e.isShowSlash,
          n = e.item,
          r = (0, o.useSelector)(function (e) {
            return e.resources;
          }),
          i = (function (e) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e) {
                if (
                  ("undefined" != typeof Symbol &&
                    null != e[Symbol.iterator]) ||
                  null != e["@@iterator"]
                )
                  return Array.from(e);
              })(e) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return In(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? In(e, t)
                        : void 0
                  );
                }
              })(e) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })(n.split(":")),
          a = i[0],
          s = i.slice(1),
          l = s[0].includes("x") ? "" : s[0].toLowerCase(),
          c = s.map(function (e, t, n) {
            if (e.includes("x"))
              return (
                l &&
                  (1 === t && (e = "(".concat(e)),
                  t === n.length - 1 && (e = "".concat(e, ")"))),
                e
              );
            var o = r["str".concat(e)] || "_".concat(e);
            return 0 !== t ? " ".concat(o) : o;
          });
        return (0, Sn.jsxs)("div", {
          className: "".concat(l, " item"),
          children: [
            (0, Sn.jsxs)("span", {
              children: ["".concat(t ? "/" : "").concat(a), ":"],
            }),
            (0, Sn.jsx)("span", { children: c }),
          ],
        });
      };
      zn.propTypes = {
        item: jn().string.isRequired,
        isShowSlash: jn().bool.isRequired,
      };
      const Bn = (0, nt.memo)(zn);
      var On = n(3379),
        Cn = n.n(On),
        Pn = n(7795),
        _n = n.n(Pn),
        Tn = n(569),
        An = n.n(Tn),
        Dn = n(3565),
        Rn = n.n(Dn),
        Fn = n(9216),
        Mn = n.n(Fn),
        En = n(4589),
        Nn = n.n(En),
        Ln = n(3774),
        Zn = {};
      ((Zn.styleTagTransform = Nn()),
        (Zn.setAttributes = Rn()),
        (Zn.insert = An().bind(null, "head")),
        (Zn.domAPI = _n()),
        (Zn.insertStyleElement = Mn()),
        Cn()(Ln.Z, Zn));
      const Wn = Ln.Z && Ln.Z.locals ? Ln.Z.locals : void 0;
      var Un = n(8994),
        Kn = {};
      ((Kn.styleTagTransform = Nn()),
        (Kn.setAttributes = Rn()),
        (Kn.insert = An().bind(null, "head")),
        (Kn.domAPI = _n()),
        (Kn.insertStyleElement = Mn()),
        Cn()(Un.Z, Kn));
      const Yn = Un.Z && Un.Z.locals ? Un.Z.locals : void 0;
      function Vn(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var qn = w ? Wn : Yn;
      const Hn = function (e) {
        var t = e.result,
          n = void 0 === t ? null : t,
          r = (0, nt.useRef)(),
          i = (0, o.useSelector)(function (e) {
            return e.resources.strMore;
          }),
          a = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return Vn(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? Vn(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, nt.useState)(), 2),
          s = a[0],
          l = a[1];
        if (
          ((0, rt.useOutsideClick)(function () {
            return l(!1);
          }, r),
          n)
        ) {
          var c = n.split("/"),
            u = c.splice(4);
          return (0, Sn.jsxs)("div", {
            className: "".concat(
              w ? "gameResultMb" : "gameResultWeb",
              " gameResult",
            ),
            children: [
              c.map(function (e, t) {
                return (0, Sn.jsx)(Bn, { item: e, isShowSlash: 0 !== t }, t);
              }),
              !!u.length &&
                (0, Sn.jsxs)("div", {
                  className: qn.tooltipContainer,
                  ref: r,
                  children: [
                    (0, Sn.jsx)("button", {
                      className: qn.tooltipButton,
                      onClick: function () {
                        return l(function (e) {
                          return !e;
                        });
                      },
                      children: i || "_more",
                    }),
                    s &&
                      (0, Sn.jsx)("div", {
                        className: qn.tooltipInner,
                        children: u.map(function (e, t) {
                          return (
                            e &&
                            (0, Sn.jsx)(
                              Bn,
                              { item: e, isShowSlash: 0 !== t },
                              t,
                            )
                          );
                        }),
                      }),
                  ],
                }),
            ],
          });
        }
      };
      var Xn = n(2480),
        Gn = n(701),
        Qn = n(3953),
        Jn = n(248);
      function $n(e) {
        return (
          ($n =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          $n(e)
        );
      }
      function er(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function tr(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? er(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== $n(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== $n(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === $n(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : er(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      var nr = Object.freeze({
          Step: "Step",
          Cashout: "Cashout",
          AddStake: "AddStake",
          FinishGame: "FinishGame",
          StepValidation: "StepValidation",
          CashoutValidation: "CashoutValidation",
          AddStakeValidation: "AddStakeValidation",
        }),
        rr = function (e) {
          return function (t) {
            var n = { name: e };
            return (t && (n.model = tr({}, t)), n);
          };
        },
        or = Object.freeze(
          tr(
            tr({}, (0, Jn.BaseHubRequests)("2")),
            {},
            {
              Step: rr(nr.Step),
              Cashout: rr(nr.Cashout),
              AddStake: rr(nr.AddStake),
            },
          ),
        ),
        ir = tr(
          tr({}, Jn.BaseHubResponseModels),
          {},
          {
            GetBalance: { balance: 0 },
            History: {
              history: [
                {
                  gameId: 0,
                  betId: 0,
                  bet: 0,
                  win: 0,
                  winCoefficient: 0,
                  bonusCoefficient: 0,
                  gameResult: 0,
                  endDate: "1 January, 1970, 00:00:00 UTC",
                  hash: { word: "", salt: "", sha512: "" },
                },
              ],
            },
            GetInitialState: {
              gameData: {
                gameInfo: { gameId: 0 },
                gameResult: "",
                playerId: 14,
                partnerConfiguration: {
                  coinRate: 0,
                  currencyId: "",
                  quickBets: [],
                  precision: 0,
                  defaultBet: 0,
                  minBet: 0,
                  maxBet: 0,
                  maxWin: 0,
                },
                resources: "",
                underConstruction: null,
                balance: 0,
                freeBetInfo: [],
                token: null,
                winners: {
                  currentWinners: [
                    {
                      playerNickName: "0",
                      playerId: 0,
                      currencyId: "",
                      betCoin: 0,
                      bet: 0,
                      win: 0,
                      winCoin: 0,
                      betTime: "2022-08-02T13:14:53.793",
                    },
                  ],
                  dailyMaxWinners: [
                    {
                      playerNickName: "0",
                      playerId: 0,
                      currencyId: "",
                      betCoin: 0,
                      bet: 0,
                      win: 0,
                      winCoin: 0,
                      betTime: "2022-08-02T13:14:53.793",
                    },
                  ],
                  monthlyMaxWinners: [
                    {
                      playerNickName: "0",
                      playerId: 0,
                      currencyId: "",
                      betCoin: 0,
                      bet: 0,
                      win: 0,
                      winCoin: 0,
                      betTime: "2022-08-02T13:14:53.793",
                    },
                  ],
                },
                historyTickets: [
                  {
                    gameId: 0,
                    betId: 0,
                    bet: 0,
                    win: 0,
                    gameResult: 0,
                    endDate: "1 January, 1970, 00:00:00 UTC",
                    hash: { word: "", salt: "", sha512: "" },
                  },
                ],
                partnerInstanceName: "TotoGaming",
                gameTypeNames: [],
              },
            },
            UpdateWinners: {
              currentWinners: [
                {
                  playerNickName: "0",
                  playerId: 0,
                  currencyId: "",
                  betCoin: 0,
                  bet: 0,
                  win: 0,
                  winCoin: 0,
                  betTime: "2022-08-02T13:14:53.793",
                },
              ],
              dailyMaxWinners: [
                {
                  playerNickName: "0",
                  playerId: 0,
                  currencyId: "",
                  betCoin: 0,
                  bet: 0,
                  win: 0,
                  winCoin: 0,
                  betTime: "2022-08-02T13:14:53.793",
                },
              ],
              monthlyMaxWinners: [
                {
                  playerNickName: "0",
                  playerId: 0,
                  currencyId: "",
                  betCoin: 0,
                  bet: 0,
                  win: 0,
                  winCoin: 0,
                  betTime: "2022-08-02T13:14:53.793",
                },
              ],
            },
            AddStake: {
              gameId: 0,
              validation: 0,
              hash: null,
              newHash: null,
              bonusType: null,
              floorsInfo: [{ odd: 0, floorType: 1, bonusType: null }],
              win: 0,
              playerId: 0,
              nextFloorType: 1,
              isFinished: !1,
            },
            Step: {
              validation: 0,
              hash: null,
              newHash: null,
              bonusType: null,
              floorsInfo: [{ odd: 0, floorType: 1, bonusType: null }],
              win: 0,
              playerId: 0,
              nextFloorType: 1,
              isFinished: !1,
            },
            AddStakeValidation: { validation: 0 },
          },
        );
      function ar(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      function sr(e) {
        return (
          (sr =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          sr(e)
        );
      }
      function lr(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function cr(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? lr(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== sr(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== sr(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === sr(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : lr(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      const ur = function (e) {
        var t = e.assets,
          n = e.loader,
          r = Object.keys(t);
        if ("pixi" === n) {
          var o = function (e, t) {
            return (
              ht.Assets.add(e),
              ht.Assets.load(t).catch(function (e) {
                return console.log(e);
              })
            );
          };
          return Promise.all(
            r.map(function (e) {
              var n = t[e],
                r = Array.isArray(n),
                i = { alias: e, data: {} };
              if (null != n && n.spineAtlasFile) {
                var a = n.src,
                  s = n.spineAtlasFile;
                ((i.src = a), (i.data.spineAtlasFile = s));
              } else i.src = r ? n[0] : n;
              return r
                ? new Promise(function (t) {
                    fetch(i.src)
                      .then(function (n) {
                        if (!n.ok) throw new Error();
                        o(i, e).then(t);
                      })
                      .catch(function () {
                        var r = n[1];
                        r
                          ? o(cr(cr({}, i), {}, { src: r }), e)
                              .catch(function (e) {
                                return console.error(e, "Asset 2");
                              })
                              .finally(t)
                          : t();
                      });
                  })
                : o(i, e);
            }),
          );
        }
        return Promise.all(
          r.map(function (e) {
            return fetch(t[e]).catch(function () {
              return console.error(
                "AssetsLoadService: Asset "
                  .concat(e, " ")
                  .concat(t[e], " not found"),
              );
            });
          }),
        );
      };
      function fr(e) {
        return (
          (fr =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          fr(e)
        );
      }
      function mr() {
        mr = function () {
          return t;
        };
        var e,
          t = {},
          n = Object.prototype,
          r = n.hasOwnProperty,
          o =
            Object.defineProperty ||
            function (e, t, n) {
              e[t] = n.value;
            },
          i = "function" == typeof Symbol ? Symbol : {},
          a = i.iterator || "@@iterator",
          s = i.asyncIterator || "@@asyncIterator",
          l = i.toStringTag || "@@toStringTag";
        function c(e, t, n) {
          return (
            Object.defineProperty(e, t, {
              value: n,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            }),
            e[t]
          );
        }
        try {
          c({}, "");
        } catch (e) {
          c = function (e, t, n) {
            return (e[t] = n);
          };
        }
        function u(e, t, n, r) {
          var i = t && t.prototype instanceof h ? t : h,
            a = Object.create(i.prototype),
            s = new P(r || []);
          return (o(a, "_invoke", { value: z(e, n, s) }), a);
        }
        function f(e, t, n) {
          try {
            return { type: "normal", arg: e.call(t, n) };
          } catch (e) {
            return { type: "throw", arg: e };
          }
        }
        t.wrap = u;
        var m = "suspendedStart",
          d = "suspendedYield",
          b = "executing",
          p = "completed",
          y = {};
        function h() {}
        function g() {}
        function w() {}
        var v = {};
        c(v, a, function () {
          return this;
        });
        var x = Object.getPrototypeOf,
          k = x && x(x(_([])));
        k && k !== n && r.call(k, a) && (v = k);
        var j = (w.prototype = h.prototype = Object.create(v));
        function S(e) {
          ["next", "throw", "return"].forEach(function (t) {
            c(e, t, function (e) {
              return this._invoke(t, e);
            });
          });
        }
        function I(e, t) {
          function n(o, i, a, s) {
            var l = f(e[o], e, i);
            if ("throw" !== l.type) {
              var c = l.arg,
                u = c.value;
              return u && "object" == fr(u) && r.call(u, "__await")
                ? t.resolve(u.__await).then(
                    function (e) {
                      n("next", e, a, s);
                    },
                    function (e) {
                      n("throw", e, a, s);
                    },
                  )
                : t.resolve(u).then(
                    function (e) {
                      ((c.value = e), a(c));
                    },
                    function (e) {
                      return n("throw", e, a, s);
                    },
                  );
            }
            s(l.arg);
          }
          var i;
          o(this, "_invoke", {
            value: function (e, r) {
              function o() {
                return new t(function (t, o) {
                  n(e, r, t, o);
                });
              }
              return (i = i ? i.then(o, o) : o());
            },
          });
        }
        function z(t, n, r) {
          var o = m;
          return function (i, a) {
            if (o === b) throw new Error("Generator is already running");
            if (o === p) {
              if ("throw" === i) throw a;
              return { value: e, done: !0 };
            }
            for (r.method = i, r.arg = a; ; ) {
              var s = r.delegate;
              if (s) {
                var l = B(s, r);
                if (l) {
                  if (l === y) continue;
                  return l;
                }
              }
              if ("next" === r.method) r.sent = r._sent = r.arg;
              else if ("throw" === r.method) {
                if (o === m) throw ((o = p), r.arg);
                r.dispatchException(r.arg);
              } else "return" === r.method && r.abrupt("return", r.arg);
              o = b;
              var c = f(t, n, r);
              if ("normal" === c.type) {
                if (((o = r.done ? p : d), c.arg === y)) continue;
                return { value: c.arg, done: r.done };
              }
              "throw" === c.type &&
                ((o = p), (r.method = "throw"), (r.arg = c.arg));
            }
          };
        }
        function B(t, n) {
          var r = n.method,
            o = t.iterator[r];
          if (o === e)
            return (
              (n.delegate = null),
              ("throw" === r &&
                t.iterator.return &&
                ((n.method = "return"),
                (n.arg = e),
                B(t, n),
                "throw" === n.method)) ||
                ("return" !== r &&
                  ((n.method = "throw"),
                  (n.arg = new TypeError(
                    "The iterator does not provide a '" + r + "' method",
                  )))),
              y
            );
          var i = f(o, t.iterator, n.arg);
          if ("throw" === i.type)
            return (
              (n.method = "throw"),
              (n.arg = i.arg),
              (n.delegate = null),
              y
            );
          var a = i.arg;
          return a
            ? a.done
              ? ((n[t.resultName] = a.value),
                (n.next = t.nextLoc),
                "return" !== n.method && ((n.method = "next"), (n.arg = e)),
                (n.delegate = null),
                y)
              : a
            : ((n.method = "throw"),
              (n.arg = new TypeError("iterator result is not an object")),
              (n.delegate = null),
              y);
        }
        function O(e) {
          var t = { tryLoc: e[0] };
          (1 in e && (t.catchLoc = e[1]),
            2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
            this.tryEntries.push(t));
        }
        function C(e) {
          var t = e.completion || {};
          ((t.type = "normal"), delete t.arg, (e.completion = t));
        }
        function P(e) {
          ((this.tryEntries = [{ tryLoc: "root" }]),
            e.forEach(O, this),
            this.reset(!0));
        }
        function _(t) {
          if (t || "" === t) {
            var n = t[a];
            if (n) return n.call(t);
            if ("function" == typeof t.next) return t;
            if (!isNaN(t.length)) {
              var o = -1,
                i = function n() {
                  for (; ++o < t.length; )
                    if (r.call(t, o))
                      return ((n.value = t[o]), (n.done = !1), n);
                  return ((n.value = e), (n.done = !0), n);
                };
              return (i.next = i);
            }
          }
          throw new TypeError(fr(t) + " is not iterable");
        }
        return (
          (g.prototype = w),
          o(j, "constructor", { value: w, configurable: !0 }),
          o(w, "constructor", { value: g, configurable: !0 }),
          (g.displayName = c(w, l, "GeneratorFunction")),
          (t.isGeneratorFunction = function (e) {
            var t = "function" == typeof e && e.constructor;
            return (
              !!t &&
              (t === g || "GeneratorFunction" === (t.displayName || t.name))
            );
          }),
          (t.mark = function (e) {
            return (
              Object.setPrototypeOf
                ? Object.setPrototypeOf(e, w)
                : ((e.__proto__ = w), c(e, l, "GeneratorFunction")),
              (e.prototype = Object.create(j)),
              e
            );
          }),
          (t.awrap = function (e) {
            return { __await: e };
          }),
          S(I.prototype),
          c(I.prototype, s, function () {
            return this;
          }),
          (t.AsyncIterator = I),
          (t.async = function (e, n, r, o, i) {
            void 0 === i && (i = Promise);
            var a = new I(u(e, n, r, o), i);
            return t.isGeneratorFunction(n)
              ? a
              : a.next().then(function (e) {
                  return e.done ? e.value : a.next();
                });
          }),
          S(j),
          c(j, l, "Generator"),
          c(j, a, function () {
            return this;
          }),
          c(j, "toString", function () {
            return "[object Generator]";
          }),
          (t.keys = function (e) {
            var t = Object(e),
              n = [];
            for (var r in t) n.push(r);
            return (
              n.reverse(),
              function e() {
                for (; n.length; ) {
                  var r = n.pop();
                  if (r in t) return ((e.value = r), (e.done = !1), e);
                }
                return ((e.done = !0), e);
              }
            );
          }),
          (t.values = _),
          (P.prototype = {
            constructor: P,
            reset: function (t) {
              if (
                ((this.prev = 0),
                (this.next = 0),
                (this.sent = this._sent = e),
                (this.done = !1),
                (this.delegate = null),
                (this.method = "next"),
                (this.arg = e),
                this.tryEntries.forEach(C),
                !t)
              )
                for (var n in this)
                  "t" === n.charAt(0) &&
                    r.call(this, n) &&
                    !isNaN(+n.slice(1)) &&
                    (this[n] = e);
            },
            stop: function () {
              this.done = !0;
              var e = this.tryEntries[0].completion;
              if ("throw" === e.type) throw e.arg;
              return this.rval;
            },
            dispatchException: function (t) {
              if (this.done) throw t;
              var n = this;
              function o(r, o) {
                return (
                  (s.type = "throw"),
                  (s.arg = t),
                  (n.next = r),
                  o && ((n.method = "next"), (n.arg = e)),
                  !!o
                );
              }
              for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var a = this.tryEntries[i],
                  s = a.completion;
                if ("root" === a.tryLoc) return o("end");
                if (a.tryLoc <= this.prev) {
                  var l = r.call(a, "catchLoc"),
                    c = r.call(a, "finallyLoc");
                  if (l && c) {
                    if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
                    if (this.prev < a.finallyLoc) return o(a.finallyLoc);
                  } else if (l) {
                    if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
                  } else {
                    if (!c)
                      throw new Error("try statement without catch or finally");
                    if (this.prev < a.finallyLoc) return o(a.finallyLoc);
                  }
                }
              }
            },
            abrupt: function (e, t) {
              for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var o = this.tryEntries[n];
                if (
                  o.tryLoc <= this.prev &&
                  r.call(o, "finallyLoc") &&
                  this.prev < o.finallyLoc
                ) {
                  var i = o;
                  break;
                }
              }
              i &&
                ("break" === e || "continue" === e) &&
                i.tryLoc <= t &&
                t <= i.finallyLoc &&
                (i = null);
              var a = i ? i.completion : {};
              return (
                (a.type = e),
                (a.arg = t),
                i
                  ? ((this.method = "next"), (this.next = i.finallyLoc), y)
                  : this.complete(a)
              );
            },
            complete: function (e, t) {
              if ("throw" === e.type) throw e.arg;
              return (
                "break" === e.type || "continue" === e.type
                  ? (this.next = e.arg)
                  : "return" === e.type
                    ? ((this.rval = this.arg = e.arg),
                      (this.method = "return"),
                      (this.next = "end"))
                    : "normal" === e.type && t && (this.next = t),
                y
              );
            },
            finish: function (e) {
              for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.finallyLoc === e)
                  return (this.complete(n.completion, n.afterLoc), C(n), y);
              }
            },
            catch: function (e) {
              for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.tryLoc === e) {
                  var r = n.completion;
                  if ("throw" === r.type) {
                    var o = r.arg;
                    C(n);
                  }
                  return o;
                }
              }
              throw new Error("illegal catch attempt");
            },
            delegateYield: function (t, n, r) {
              return (
                (this.delegate = { iterator: _(t), resultName: n, nextLoc: r }),
                "next" === this.method && (this.arg = e),
                y
              );
            },
          }),
          t
        );
      }
      function dr(e, t, n, r, o, i, a) {
        try {
          var s = e[i](a),
            l = s.value;
        } catch (e) {
          return void n(e);
        }
        s.done ? t(l) : Promise.resolve(l).then(r, o);
      }
      var br,
        pr,
        yr,
        hr,
        gr,
        wr,
        vr,
        xr = Me.getState,
        kr = Me.dispatch,
        jr = Me.subscribe,
        Sr = (function () {
          var e,
            t =
              ((e = mr().mark(function e() {
                var t, n, r;
                return mr().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return (
                          (n = xr()),
                          (r = n.gameInfo.floorData),
                          (
                            null === (t = r.floors) || void 0 === t
                              ? void 0
                              : t.slice(-3).some(function (e) {
                                  return 0 === e.bonusType;
                                })
                          )
                            ? (dn.frozenTower = fn.spines.frozenTower)
                            : (bn.frozenTower = fn.spines.frozenTower),
                          (e.next = 5),
                          ur({
                            loader: "pixi",
                            assets: dn,
                            onProgress: function (e) {
                              return Me.dispatch(Ae.setProgress(e));
                            },
                          })
                        );
                      case 5:
                        (kr(Ae.setGameAssetsAreLoading(!1)),
                          ur({ assets: bn, loader: "pixi" }));
                      case 7:
                      case "end":
                        return e.stop();
                    }
                }, e);
              })),
              function () {
                var t = this,
                  n = arguments;
                return new Promise(function (r, o) {
                  var i = e.apply(t, n);
                  function a(e) {
                    dr(i, r, o, a, s, "next", e);
                  }
                  function s(e) {
                    dr(i, r, o, a, s, "throw", e);
                  }
                  a(void 0);
                });
              });
          return function () {
            return t.apply(this, arguments);
          };
        })(),
        Ir = function () {
          return kr(Ae.openPopup({ name: p.BASE_POPUP_NAMES.CHAT_POPUP }));
        },
        zr = function () {
          var e = xr().gameInfo.check;
          Pr({ name: p.BASE_POPUP_NAMES.CHECK_HASH_CODE, args: e });
        },
        Br = function (e) {
          if (!x) {
            var t = xr().playerInfo;
            I("GalaxsysRound", {
              state: "finish",
              data: { bet: t.bet, win: e },
            });
          }
        },
        Or = function () {
          (xr().playerInfo.token, kr(Ae.setPlayerPressed(!0)));
          var e = new or.Cashout();
          (0, Qn.requestToServer)(e);
        },
        Cr = function () {
          (xr().playerInfo.token, kr(Ae.setPlayerPressed(!0)));
          var e = new or.Step();
          (0, Qn.requestToServer)(e);
        },
        Pr = function (e) {
          var t = e.name,
            n = e.args;
          return kr(Ae.openPopup({ name: t, args: n }));
        },
        _r = function (e) {
          return kr(Ae.setGameStatus(e));
        },
        Tr = function () {
          var e = xr().gameInfo,
            t = e.bonusWheelCoefficients,
            n = e.floorData.floors,
            r = e.isTempleFrozenWin,
            o = n[0].odd,
            i = r ? 9 : t.indexOf(o);
          kr(Ae.setBonusWheelWinIndex(-1 === i ? void 0 : i));
        },
        Ar = function (e) {
          return kr(Ae.setIsTabsPopupOpen(e));
        },
        Dr = function () {
          return kr(Ae.setFrozeCoefficients());
        },
        Rr = function (e) {
          return kr(Ae.resetFloorData(e));
        },
        Fr = function (e) {
          return kr(Ae.setIsReadyThrowFloor(e));
        },
        Mr = function (e) {
          return kr(Ae.setFloorDataAfterCollision(e));
        },
        Er = function () {
          var e = xr().services.leaderBoard.activeLeaderBoard;
          Pr({
            name: p.BASE_POPUP_NAMES.LEADER_BOARD,
            args: { leaderBoardId: null == e ? void 0 : e.id },
          });
        };
      function Nr(e) {
        return (
          (Nr =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          Nr(e)
        );
      }
      function Lr(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function Zr(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? Lr(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== Nr(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== Nr(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === Nr(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Lr(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function Wr(e) {
        return (
          (function (e) {
            if (Array.isArray(e)) return Ur(e);
          })(e) ||
          (function (e) {
            if (
              ("undefined" != typeof Symbol && null != e[Symbol.iterator]) ||
              null != e["@@iterator"]
            )
              return Array.from(e);
          })(e) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return Ur(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? Ur(e, t)
                    : void 0
              );
            }
          })(e) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function Ur(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      ((vr = []),
        (hr = {
          add: function (e) {
            vr = [].concat(
              (function (e) {
                return (
                  (function (e) {
                    if (Array.isArray(e)) return ar(e);
                  })(e) ||
                  (function (e) {
                    if (
                      ("undefined" != typeof Symbol &&
                        null != e[Symbol.iterator]) ||
                      null != e["@@iterator"]
                    )
                      return Array.from(e);
                  })(e) ||
                  (function (e, t) {
                    if (e) {
                      if ("string" == typeof e) return ar(e, t);
                      var n = Object.prototype.toString.call(e).slice(8, -1);
                      return (
                        "Object" === n &&
                          e.constructor &&
                          (n = e.constructor.name),
                        "Map" === n || "Set" === n
                          ? Array.from(e)
                          : "Arguments" === n ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                            ? ar(e, t)
                            : void 0
                      );
                    }
                  })(e) ||
                  (function () {
                    throw new TypeError(
                      "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                    );
                  })()
                );
              })(vr),
              [e],
            );
          },
          getLength: function () {
            return vr.length;
          },
          clear: function () {
            vr = [];
          },
          call: function (e) {
            var t;
            if (null !== (t = vr) && void 0 !== t && t.length)
              for (var n = 0; n <= vr.length; n++)
                vr[n] && "function" == typeof vr[n] && vr[n]();
            ((vr = []), "function" == typeof e && e());
          },
          firstCall: function () {
            var e = vr[0];
            ("function" == typeof e && e(), vr.shift());
          },
          lastCall: function () {
            var e = vr[vr.length - 1];
            ("function" == typeof e && e(), vr.pop());
          },
        }),
        (gr = hr.add),
        (wr = hr.call),
        jr(function () {
          var e = Me.getState(),
            t = e.services.settings.music,
            n = e.partnerInfo.maxWin,
            r = e.playerInfo.possibleWin,
            o = e.gameAssetsAreLoading,
            i = t && t.isOn && t.isLoaded;
          if (
            (i && !br && Gn.settings.playMusic("background"),
            pr !== r && ((pr = r), r && r >= n))
          ) {
            var a = function () {
              var e = xr().resources;
              kr(Ae.addNotification((0, b.getNotificationById)(e, 998)));
            };
            o ? gr(a) : a();
          }
          (yr && !o && ((yr = o), wr()), (br = i), (pr = r), (yr = o));
        }));
      var Kr,
        Yr,
        Vr,
        qr,
        Hr,
        Xr,
        Gr = w ? xn : yt,
        Qr = Me.getState,
        Jr = function (e, t, n) {
          var r = Qr(),
            o = n.strDrawId,
            i = n.strBet,
            s = n.strWin,
            l = n.strCheck,
            c = n.strExpireDate,
            u = n.strCanceled,
            f = n.strGameResult,
            m = (0, a.selectPartnerUIConfig)(r),
            d = m.hideHashCode,
            y = m.historyHighlightAnyWin;
          return {
            headers: [
              o,
              i,
              s,
              (0, Sn.jsx)(
                "div",
                {
                  className: "".concat(
                    w ? "gameResultMb" : "gameResultWeb",
                    " gameResult",
                  ),
                  children: f,
                },
                "result",
              ),
              c,
            ].concat(Wr(d ? [] : [l || "_Check"])),
            body: e.map(function (e) {
              var n = e.word,
                r = e.salt,
                o = e.hash,
                i = e.gameId,
                a = e.bet,
                s = e.win,
                l = e.result;
              return Zr(
                {
                  key: i,
                  betId: i,
                  bet: a,
                  win: null === s ? u || "Canceled" : s,
                  result: (0, Sn.jsx)(Hn, { result: l }),
                  endDate: (0, b.getFormattedDateTime)(e.endDate, !0),
                },
                d
                  ? {}
                  : {
                      hash: (0, Sn.jsx)(st.CheckBtn, {
                        onClick: function () {
                          return t(p.BASE_POPUP_NAMES.CHECK_HASH_CODE, {
                            key: n || "-",
                            salt: r || "-",
                            hash: o || "-",
                          });
                        },
                      }),
                    },
              );
            }),
            selectedIndex: -1,
            winBy: y ? "win" : "bet",
            onSelect: function () {},
          };
        },
        $r = n(6499),
        eo =
          ((Kr = 1),
          (Yr = 0),
          (Vr = 1),
          (qr = {}),
          (Hr = {}),
          (Xr = performance.now()),
          requestAnimationFrame(function e() {
            var t =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : 0,
              n = t - Xr;
            Xr = t;
            var r = 1e3 / 60;
            switch ((requestAnimationFrame(e), !0)) {
              case n > 20 && n < 1e3 / 30:
                r = 1e3 / 30;
                break;
              case n < 1e3 / 70:
                r = 1e3 / 120;
            }
            ((Vr = r / (1e3 / 60)),
              (Yr += r * Kr),
              Object.values(qr).forEach(function (e) {
                return (
                  "function" == typeof e && e({ delta: r * Kr, correction: Vr })
                );
              }),
              Object.values(Hr).forEach(function (e) {
                var t = e.start,
                  n = e.timeout,
                  r = e.key,
                  o = e.callback;
                t + n <= Yr && (o(), delete Hr[r]);
              }));
          }),
          {
            add: function (e) {
              var t = e.name,
                n = e.callback;
              qr[t] = n;
            },
            addTimeOut: function (e, t) {
              var n = new Date().getUTCMilliseconds() + Math.random();
              return (
                (Hr[n] = { callback: e, timeout: t, key: n, start: Yr }),
                n
              );
            },
            remove: function (e) {
              delete qr[e];
            },
            removeTimeOut: function (e) {
              delete Hr[e];
            },
            removeAll: function () {
              ((qr = {}), (Hr = {}));
            },
            setScale: function (e) {
              Kr = e;
            },
          });
      const to = eo;
      function no(e) {
        return (
          (no =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          no(e)
        );
      }
      var ro = [
        "index",
        "type",
        "height",
        "isBonusTriple",
        "swayingTowerDirectionIsRight",
        "posY",
        "bonusTypeKey",
      ];
      function oo(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      const io = function (e) {
          var t = e.index,
            n = e.type,
            r = e.height,
            o = e.isBonusTriple,
            i = e.swayingTowerDirectionIsRight,
            a = e.posY,
            s = e.bonusTypeKey,
            l = (function (e, t) {
              if (null == e) return {};
              var n,
                r,
                o = (function (e, t) {
                  if (null == e) return {};
                  var n,
                    r,
                    o = {},
                    i = Object.keys(e);
                  for (r = 0; r < i.length; r++)
                    ((n = i[r]), t.indexOf(n) >= 0 || (o[n] = e[n]));
                  return o;
                })(e, t);
              if (Object.getOwnPropertySymbols) {
                var i = Object.getOwnPropertySymbols(e);
                for (r = 0; r < i.length; r++)
                  ((n = i[r]),
                    t.indexOf(n) >= 0 ||
                      (Object.prototype.propertyIsEnumerable.call(e, n) &&
                        (o[n] = e[n])));
              }
              return o;
            })(e, ro),
            c = fe.get($),
            u = c.tower.width,
            f = c.swayingTower,
            m = f.xStart,
            d = f.xEnd,
            b = f.yStart,
            p = l.isStatic,
            y = a || b,
            h = fe.get(ae).x,
            g = fe.get(re).width,
            w = p ? g / 2 : o ? h : i ? m : d,
            v = (function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var n = null != arguments[t] ? arguments[t] : {};
                t % 2
                  ? oo(Object(n), !0).forEach(function (t) {
                      var r, o, i;
                      ((r = e),
                        (o = t),
                        (i = n[t]),
                        (o = (function (e) {
                          var t = (function (e, t) {
                            if ("object" !== no(e) || null === e) return e;
                            var n = e[Symbol.toPrimitive];
                            if (void 0 !== n) {
                              var r = n.call(e, "string");
                              if ("object" !== no(r)) return r;
                              throw new TypeError(
                                "@@toPrimitive must return a primitive value.",
                              );
                            }
                            return String(e);
                          })(e);
                          return "symbol" === no(t) ? t : String(t);
                        })(o)) in r
                          ? Object.defineProperty(r, o, {
                              value: i,
                              enumerable: !0,
                              configurable: !0,
                              writable: !0,
                            })
                          : (r[o] = i));
                    })
                  : Object.getOwnPropertyDescriptors
                    ? Object.defineProperties(
                        e,
                        Object.getOwnPropertyDescriptors(n),
                      )
                    : oo(Object(n)).forEach(function (t) {
                        Object.defineProperty(
                          e,
                          t,
                          Object.getOwnPropertyDescriptor(n, t),
                        );
                      });
              }
              return e;
            })(
              {
                index: t,
                friction: 1,
                label: "tower",
                modelType: n,
                restitution: 0,
                frictionAir: 0.05,
              },
              l,
            ),
            x =
              1 === n && void 0 === s
                ? gt.Bodies.fromVertices(
                    w,
                    y,
                    [
                      { x: 140 * xe, y: 0 },
                      { x: 170 * xe, y: 80 * xe },
                      { x: 140 * xe, y: 160 * xe },
                      { x: 0, y: 160 * xe },
                      { x: -30 * xe, y: 80 * xe },
                      { x: 0, y: 0 },
                    ],
                    v,
                  )
                : gt.Bodies.rectangle(w, y, u, r, v);
          return (
            o && (x.outcome = we),
            (x.height = r),
            _t.add(x),
            { body: x }
          );
        },
        ao = function (e) {
          var t = e.bonusType,
            n = new ht.Container();
          ((n.scale = { x: 0, y: 0 }), (n.zIndex = 1));
          var r,
            o,
            i =
              ((r = Gt("shine")),
              ((o = ht.Sprite.from(r)).alpha = 0.4),
              (o.anchor = { x: 0.5, y: 0.5 }),
              (o.scale = { x: 0.4, y: 0.4 }),
              (o.blendMode = ht.BLEND_MODES.ADD),
              o);
          n.addChild(i);
          var a =
            t === ve[0]
              ? "bonusFrozenText"
              : t === ve[2]
                ? "bonusTripleText"
                : "";
          if (a) {
            var s = Gt(a),
              l = ht.Sprite.from(s),
              c = w ? 0.9 : 0.75;
            (l.anchor.set(0.5, 0.5), l.scale.set(c), n.addChild(l));
          }
          return (
            new Lt({ angle: 0 })
              .to({ angle: 360 }, 4e3)
              .repeat(1 / 0)
              .onUpdate(function (e) {
                var t = e.angle;
                i && !i._destroyed && (i.angle = t);
              }),
            new Lt({ scale: 0 })
              .to({ scale: xe }, 1e3)
              .easing(At.Cubic.Out)
              .onUpdate(function (e) {
                var t = e.scale;
                n && !n._destroyed && (n.scale = { x: t, y: t });
              }),
            n
          );
        },
        so = function (e) {
          var t = e.towerContainer,
            n = e.index,
            r = ve[2],
            o = ke[r],
            i = o.asset,
            a = o.width,
            s = o.height,
            l = mn[i](),
            c = ao({ index: n, bonusType: r });
          return (
            t.addChild(c),
            (t.zIndex = 3),
            { graphic: l, asset: i, width: a, height: s }
          );
        },
        lo = function (e) {
          var t = e.towerContainer,
            n = e.index,
            r = ve[0],
            o = ke[r],
            i = o.asset,
            a = o.width,
            s = o.height,
            l = Gt(i),
            c = new $r.Spine(l.spineData);
          ((c.pivot.y = -85.5),
            w && c.scale.set(xe),
            c.state.setAnimation(0, "frozen_web", !1));
          var u = ao({ index: n, bonusType: r });
          return (
            (t.zIndex = 3),
            t.addChild(u),
            { spine: c, width: a, height: s }
          );
        },
        co = function () {
          var e = ke[ve[1]],
            t = e.asset,
            n = e.width,
            r = e.height;
          return { graphic: mn[t](), asset: t, width: n, height: r };
        };
      function uo(e) {
        return (
          (uo =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          uo(e)
        );
      }
      function fo(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      var mo = function (e) {
          var t = e.bonusType,
            n = e.graphics,
            r = e.body,
            o = e.index;
          if (t) {
            var i,
              a = n.children[0];
            switch (t) {
              case ve[0]:
                i = ke[ve[0]];
                var s = lo({ index: o, towerContainer: n }).spine;
                (a.destroy(), n.addChild(s));
                break;
              case ve[1]:
                var l = fe.get(re),
                  c = fe.get(se);
                i = ke[ve[1]];
                var u = co(),
                  f = u.graphic,
                  m = u.width,
                  d = u.height;
                ((a.texture = f), (a.width = m), (a.height = d));
                var b = l.height / 2,
                  p = l.width / 2;
                setTimeout(function () {
                  (Gn.settings.playSound("templeBonusMount"),
                    _r(T),
                    new Lt({ scale: 1 })
                      .to({ scale: 120 }, 1250)
                      .easing(At.Cubic.In)
                      .onUpdate(function (e) {
                        var t = e.scale;
                        c && !c._destroyed && (c.scale = { x: t, y: t });
                      }),
                    new Lt({ pivotX: p, pivotY: b })
                      .to(
                        {
                          pivotX: n.position.x,
                          pivotY: w ? l.height - 270 : b + 70,
                        },
                        1e3,
                      )
                      .easing(At.Cubic.Out)
                      .onUpdate(function (e) {
                        var t = e.pivotY,
                          n = e.pivotX;
                        c && !c._destroyed && (c.pivot = { x: n, y: t });
                      }),
                    setTimeout(function () {
                      return _r(_);
                    }, 500));
                }, 1e3);
                break;
              case ve[2]:
                i = ke[ve[2]];
                var y = so({ index: o, towerContainer: n }),
                  h = y.graphic,
                  g = y.width,
                  v = y.height;
                ((a.texture = h), (a.width = g), (a.height = v));
            }
            r &&
              ((r.height = i.height),
              gt.Body.setVertices(r, [
                { x: i.width, y: 0 },
                { x: i.width, y: i.height },
                { x: 0, y: i.height },
                { x: 0, y: 0 },
              ]));
          }
        },
        bo = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t = e.type,
            n = e.bonusTypeKey;
          if (t) {
            var r = fe.get(J),
              o = fe.get(te);
            fe.set(J, r + 1);
            var i = new ht.Container();
            ((i.name = "tower-container"),
              (i.sortableChildren = !0),
              (i.position = { x: -200, y: -200 }));
            var a =
                "number" == typeof n
                  ? 0 === n
                    ? lo({ index: r, towerContainer: i })
                    : 1 === n
                      ? co()
                      : so({ index: r, towerContainer: i })
                  : nn(t),
              s = a.asset,
              l = a.spine,
              c = a.height,
              u = a.width,
              f = io(
                (function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2
                      ? fo(Object(n), !0).forEach(function (t) {
                          var r, o, i;
                          ((r = e),
                            (o = t),
                            (i = n[t]),
                            (o = (function (e) {
                              var t = (function (e, t) {
                                if ("object" !== uo(e) || null === e) return e;
                                var n = e[Symbol.toPrimitive];
                                if (void 0 !== n) {
                                  var r = n.call(e, "string");
                                  if ("object" !== uo(r)) return r;
                                  throw new TypeError(
                                    "@@toPrimitive must return a primitive value.",
                                  );
                                }
                                return String(e);
                              })(e);
                              return "symbol" === uo(t) ? t : String(t);
                            })(o)) in r
                              ? Object.defineProperty(r, o, {
                                  value: i,
                                  enumerable: !0,
                                  configurable: !0,
                                  writable: !0,
                                })
                              : (r[o] = i));
                        })
                      : Object.getOwnPropertyDescriptors
                        ? Object.defineProperties(
                            e,
                            Object.getOwnPropertyDescriptors(n),
                          )
                        : fo(Object(n)).forEach(function (t) {
                            Object.defineProperty(
                              e,
                              t,
                              Object.getOwnPropertyDescriptor(n, t),
                            );
                          });
                  }
                  return e;
                })({ index: r, height: c }, e),
              ),
              m = f.body;
            fe.actions.addTowerBodies(m);
            var d = (function (e) {
              var t = e.asset,
                n = e.spine,
                r = e.height,
                o = e.width,
                i = e.index,
                a = n;
              if (!n) {
                var s = mn[t]();
                ((a = ht.Sprite.from(s)).anchor.set(0.5),
                  (a.height = r),
                  (a.width = o));
              }
              return ((a.label = "tower"), (a.index = i), a);
            })({ asset: s, spine: l, height: c, width: u, index: r });
            return (
              i.addChild(d),
              Ot.add({ body: m, graphics: i }),
              o.addChild(i),
              { height: c, body: m, graphics: d }
            );
          }
        },
        po = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t = e.callback,
            n = e.forceFinish;
          fe.set(J, n ? 2 : 1);
          var r = fe.get(G),
            o = [];
          (n &&
            (r = r.filter(function (e) {
              return (e.isStatic || ((e.index = 1), o.push(e)), e.isStatic);
            })),
            r.length < 2 && !n
              ? (setTimeout(function () {
                  return _t.remove({ bodies: r, graphicDestroy: !0 });
                }, 500),
                t())
              : (_t.remove({ bodies: r, graphicDestroy: !0 }),
                setTimeout(
                  function () {
                    return Xt({ toDown: !0, callback: t });
                  },
                  n ? 500 : 0,
                )),
            fe.set(G, o));
        },
        yo = Me.dispatch;
      function ho(e) {
        var t = function (e) {
            var t, n, r;
            (yo(Ae.setFinishGameState(e)),
              (n = 1500),
              (r = (
                (null === (t = xr()) || void 0 === t ? void 0 : t.uiConfigs) ||
                {}
              ).BetsInterval) && (n = 1e3 * r),
              setTimeout(function () {
                kr(Ae.cleanData());
              }, n));
          },
          n = function (e, n) {
            var r,
              o = e.isFinished,
              i = e.bonusType;
            ((r = o
              ? "floorFail"
              : 0 === i
                ? "frozenFloor"
                : 1 === i
                  ? "templeFloor"
                  : 2 === i
                    ? "floorDropTriple"
                    : "floorDrop"),
              Gn.settings.playSound(r),
              yo(Ae[n ? "addStake" : "step"](e)),
              o &&
                setTimeout(function () {
                  return t(e);
                }, 1e3));
          },
          r = function () {
            (po({ forceFinish: !0 }),
              Fr(!1),
              setTimeout(function () {
                return yo(Ae.cleanData());
              }, 1500),
              setTimeout(function () {
                return Fr(!0);
              }, 2e3));
          };
        e.on(Jn.BaseHubMethodNames.GetInitialState, function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : ir.GetInitialState;
          null != e && e.gameInfo && !e.validation && yo(Ae.setInitialState(e));
        });
        var i = new Map();
        (i
          .set(Jn.BaseHubMethodNames.History, function (e) {
            yo(Ae.setInitialStateHistory({ historyTickets: e.history || e }));
          })
          .set(nr.AddStake, function () {
            var e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : ir.AddStake,
              t = Me.getState().resources;
            ((0, o.batch)(function () {
              yo(Ae.addNotification((0, b.getNotificationById)(t, 0)));
            }),
              n(e, !0),
              e.isFinished && Br(0));
          })
          .set(nr.Step, function () {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : ir.Step;
            (n(e), e.isFinished && Br(e.win));
          })
          .set(nr.AddStakeValidation, function () {
            var e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : ir.AddStakeValidation,
              t = Me.getState(),
              n = t.resources,
              i = t.partnerInfo,
              a = i.minBet,
              s = i.maxBet,
              l = null,
              c = e.validation;
            switch (c) {
              case 2:
                l = a;
                break;
              case 12:
                l = s;
                break;
              case 27:
                c = 115;
            }
            (0, o.batch)(function () {
              (28 === c && r(),
                yo(Ae.resetActon()),
                yo(Ae.addNotification((0, b.getNotificationById)(n, c, l))));
            });
          })
          .set(nr.StepValidation, function (e) {
            var t = Me.getState().resources,
              n = e.validation;
            (0, o.batch)(function () {
              (28 === n && r(),
                yo(Ae.resetActon()),
                yo(Ae.addNotification((0, b.getNotificationById)(t, n))));
            });
          })
          .set(nr.FinishGame, function () {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : ir.AddStake;
            ((0, o.batch)(function () {
              (yo(
                Ae.updateSharedBigWinCoefficient(
                  null == e ? void 0 : e.winCoefficient,
                ),
              ),
                t(e),
                Fr(!1));
            }),
              Br(e.win),
              setTimeout(function () {
                return po({
                  forceFinish: !0,
                  callback: function () {
                    return Fr(!0);
                  },
                });
              }, 100));
          })
          .set(nr.CashoutValidation, function (e) {
            var t = Me.getState().resources,
              n = e.validation;
            (0, o.batch)(function () {
              (28 === n && r(),
                yo(Ae.resetActon()),
                yo(Ae.addNotification((0, b.getNotificationById)(t, 999))));
            });
          }),
          i.forEach(function (t, n) {
            e.on(n, t);
          }));
      }
      var go = n(2351),
        wo = n(4364);
      function vo(e) {
        return (
          (vo =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          vo(e)
        );
      }
      function xo(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function ko(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? xo(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== vo(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== vo(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === vo(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : xo(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function jo(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var So = w ? xn : yt,
        Io = (0, nt.lazy)(function () {
          return n.e(334).then(n.t.bind(n, 4334, 23));
        }),
        zo = (0, nt.lazy)(function () {
          return n.e(303).then(n.t.bind(n, 1303, 23));
        }),
        Bo = (0, nt.lazy)(function () {
          return n.e(8).then(n.t.bind(n, 1008, 23));
        });
      function Oo() {
        var e = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return jo(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? jo(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, rt.useTabControls)(), 2),
          t = e[0],
          n = e[1],
          r = (0, a.shallowSelector)(Ye),
          o = r.resources,
          i = r.leadersMonthly,
          s = r.leadersCurrent,
          l = r.history,
          c = r.activeLeaderBoardId,
          u = (0, a.shallowSelector)(a.selectPartnerUIConfig),
          f = u.hidePlayers,
          m = u.hideHistory,
          d = u.hideMonthly,
          y = (0, nt.useMemo)(
            function () {
              var e = o.strHistory,
                t = o.strTop,
                n = o.strPlayers,
                r = o.strLeaderBoard,
                i = [];
              return (
                m || i.push(e),
                d || i.push(t),
                c ? (w && !f && i.unshift(n), i.unshift(r)) : f || i.unshift(n),
                i
              );
            },
            [o, c],
          ),
          h = (0, nt.useMemo)(
            function () {
              return (function (e) {
                var t = e.tickets,
                  n = Qr(),
                  r = n.resources,
                  o = n.partnerInfo.currencyId;
                return {
                  headers: [
                    r.strPlayerId,
                    (0, Sn.jsx)(
                      ot.AmountBox,
                      {
                        currencyId: o,
                        culture: v,
                        text: r.strBet,
                        styles: Gr.amountBox,
                      },
                      "",
                    ),
                    (0, Sn.jsx)(
                      ot.AmountBox,
                      {
                        currencyId: o,
                        culture: v,
                        text: r.strWin,
                        styles: Gr.amountBox,
                      },
                      "",
                    ),
                    r.strBetTime,
                  ],
                  body:
                    (null == t
                      ? void 0
                      : t.map(function (e, t) {
                          return {
                            key: t,
                            playerId: e.playerId,
                            bet: (0, b.numberToSpacedStringLocal)(e.bet),
                            win: e.win
                              ? (0, b.numberToSpacedStringLocal)(e.win)
                              : "-",
                            betTime: (0, b.getFormattedTime)(e.betTime, !0),
                          };
                        })) || [],
                  onSelect: function () {},
                };
              })({ tickets: s });
            },
            [s],
          ),
          g = (0, nt.useMemo)(
            function () {
              return (function (e) {
                var t = e.tickets,
                  n = Qr(),
                  r = n.resources,
                  o = n.partnerInfo.currencyId;
                return {
                  headers: [
                    r.strPlayerId,
                    r.strX,
                    (0, Sn.jsx)(
                      ot.AmountBox,
                      {
                        currencyId: o,
                        culture: v,
                        text: r.strWin,
                        styles: Gr.amountBox,
                      },
                      "",
                    ),
                  ],
                  body:
                    (null == t
                      ? void 0
                      : t.map(function (e, t) {
                          return {
                            key: t,
                            playerId: e.playerId,
                            coefficient: "x".concat(e.coefficient),
                            win: e.win
                              ? (0, b.numberToSpacedStringLocal)(e.win)
                              : "-",
                          };
                        })) || [],
                  onSelect: function () {},
                };
              })({ tickets: i });
            },
            [i],
          ),
          x = (0, nt.useMemo)(
            function () {
              return (function (e) {
                var t = e.tickets,
                  n = Qr(),
                  r = n.resources,
                  o = n.partnerInfo.currencyId,
                  i = (0, a.selectPartnerUIConfig)(n),
                  s = i.hideHashCode,
                  l = i.historyHighlightAnyWin;
                return {
                  headers: [
                    r.strDrawId || "_Draw Id",
                    (0, Sn.jsx)(
                      ot.AmountBox,
                      {
                        currencyId: o,
                        culture: v,
                        text: r.strBet,
                        styles: Gr.amountBox,
                      },
                      "",
                    ),
                    (0, Sn.jsx)(
                      ot.AmountBox,
                      {
                        currencyId: o,
                        culture: v,
                        text: r.strWin,
                        styles: Gr.amountBox,
                      },
                      "",
                    ),
                  ].concat(Wr(s ? [] : [r.strCheck || "_Check"])),
                  body:
                    (null == t
                      ? void 0
                      : t.map(function (e) {
                          return Zr(
                            {
                              key: e.gameId,
                              gameId: e.gameId,
                              bet: (0, b.numberToSpacedStringLocal)(e.bet),
                              win: e.win
                                ? (0, b.numberToSpacedStringLocal)(e.win)
                                : "-",
                            },
                            s
                              ? {}
                              : {
                                  hash: (0, Sn.jsx)(st.CheckBtn, {
                                    onClick: function () {
                                      return Pr({
                                        name: p.BASE_POPUP_NAMES
                                          .CHECK_HASH_CODE,
                                        args: {
                                          key: e.word || "-",
                                          salt: e.salt || "-",
                                          hash: e.hash || "-",
                                        },
                                      });
                                    },
                                  }),
                                },
                          );
                        })) || [],
                  winBy: l ? "win" : "bet",
                  onSelect: function () {},
                };
              })({ tickets: l });
            },
            [l],
          );
        if (0 === y.length) return null;
        var k = [];
        (m ||
          k.push({
            Component: (0, Sn.jsx)(zo, {
              children: (0, Sn.jsx)(
                go.Table,
                ko(ko({}, x), {}, { styles: So.table }),
              ),
            }),
          }),
          d || k.push(g),
          c
            ? (w && !f && k.unshift(h),
              k.unshift({ Component: (0, Sn.jsx)(Io, { openBoard: Er }) }))
            : f || k.unshift(h));
        var j = (k[t] || {}).Component;
        return (0, Sn.jsxs)(Sn.Fragment, {
          children: [
            (0, Sn.jsx)(wo.SliderTabs, {
              activeIndex: t,
              handleClick: n,
              tabList: y || [],
              styles: So.sliderView,
            }),
            (0, Sn.jsx)(nt.Suspense, {
              fallback: null,
              children:
                j ||
                (0, Sn.jsx)(Bo, {
                  children: (0, Sn.jsx)(
                    go.Table,
                    ko(ko({}, k[t]), {}, { styles: So.table }),
                  ),
                }),
            }),
          ],
        });
      }
      Oo.propTypes = { style: jn().object.isRequired };
      const Co = (0, nt.memo)(Oo);
      var Po = n(1458);
      function _o(e) {
        return (
          (_o =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          _o(e)
        );
      }
      var To = ["children"];
      function Ao(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function Do(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? Ao(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== _o(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== _o(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === _o(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Ao(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      var Ro = o.ReactReduxContext.Consumer,
        Fo = o.ReactReduxContext.Provider,
        Mo = function (e) {
          var t = e.children,
            n = (function (e, t) {
              if (null == e) return {};
              var n,
                r,
                o = (function (e, t) {
                  if (null == e) return {};
                  var n,
                    r,
                    o = {},
                    i = Object.keys(e);
                  for (r = 0; r < i.length; r++)
                    ((n = i[r]), t.indexOf(n) >= 0 || (o[n] = e[n]));
                  return o;
                })(e, t);
              if (Object.getOwnPropertySymbols) {
                var i = Object.getOwnPropertySymbols(e);
                for (r = 0; r < i.length; r++)
                  ((n = i[r]),
                    t.indexOf(n) >= 0 ||
                      (Object.prototype.propertyIsEnumerable.call(e, n) &&
                        (o[n] = e[n])));
              }
              return o;
            })(e, To);
          return (0, Sn.jsx)(Ro, {
            children: function (e) {
              return (0, Sn.jsx)(
                Po.Stage,
                Do(
                  Do({}, n),
                  {},
                  { children: (0, Sn.jsx)(Fo, { value: e, children: t }) },
                ),
              );
            },
          });
        };
      Mo.propTypes = { children: jn().node.isRequired };
      const Eo = Mo;
      var No = {
        shake: function () {
          var e = fe.get(ee);
          new Lt({ value: 0 })
            .to({ value: [5, -5, 5, -5, 0] }, 150)
            .onUpdate(function (t) {
              var n = t.value;
              e.position = { x: n, y: n };
            })
            .easing(At.Cubic.Out);
        },
      };
      const Lo = No;
      var Zo,
        Wo = ae,
        Uo = V,
        Ko = Q;
      var Yo,
        Vo,
        qo =
          ((Yo = gt.Runner.create()),
          ((Vo = gt.Engine.create()).gravity.y = 5),
          fe.set(V, Vo),
          {
            update: function (e) {
              for (var t = e.correction || 1, n = 0; n < t; n++)
                gt.Runner.tick(Yo, Vo, 1);
            },
            clear: function () {
              for (var e = Vo.world.bodies, t = e.length - 1; t >= 0; t--)
                gt.World.remove(Vo.world, e[t]);
            },
          });
      const Ho = qo;
      function Xo(e) {
        return (
          (function (e) {
            if (Array.isArray(e)) return Go(e);
          })(e) ||
          (function (e) {
            if (
              ("undefined" != typeof Symbol && null != e[Symbol.iterator]) ||
              null != e["@@iterator"]
            )
              return Array.from(e);
          })(e) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return Go(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? Go(e, t)
                    : void 0
              );
            }
          })(e) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function Go(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var Qo = {
        setup: function () {
          (to.add({
            name: "updater",
            callback: function (e) {
              var t = e.delta,
                n = e.correction;
              (Lt.update({ delta: t }),
                Ho.update({ correction: n }),
                Ot.update());
            },
          }),
            (function () {
              var e = fe.get(Uo);
              (gt.Events.on(e, "collisionStart", function (e) {
                Jt({
                  pairs: e.pairs,
                  actions: {
                    ground: function (e) {
                      var t = e.secondBody;
                      ((t.outcome = void 0),
                        (Zo = void 0),
                        (t.friction = 1),
                        fe.remove(Ko));
                    },
                    deadLine: function (e) {
                      var t = e.secondBody;
                      if (!t.crashed) {
                        var n = t.odd,
                          r = t.outcome;
                        "number" == typeof n &&
                          void 0 !== r &&
                          (Mr({ odd: n }), (t.crashed = !0));
                      }
                    },
                  },
                });
              }),
                gt.Events.on(e, "collisionActive", function (e) {
                  Jt({
                    pairs: e.pairs,
                    actions: {
                      tower: function (e) {
                        var t = e.firstBody,
                          n = e.secondBody,
                          r = t.angle,
                          o = t.outcome,
                          i = t.odd,
                          a = t.modelType,
                          s = t.bonusType,
                          l = t.collisionEndCallbacks,
                          c = t.tripleIndex,
                          u = t.index,
                          f = t.index - n.index == 1,
                          m = f && o === he,
                          d = o === we;
                        if (
                          (f && !t.isShaken && ((t.isShaken = !0), Lo.shake()),
                          m || d)
                        ) {
                          var b = $t(r);
                          if (b > -10 && b < 10) {
                            var p = l || {},
                              y = p.beforeWorldTranslate,
                              h = p.afterWorldTranslate,
                              g = nn(a),
                              w = g.height;
                            if (s) {
                              var v = ke[s].height;
                              ((w = v),
                                gt.Body.scale(t, 1, v / g.height),
                                gt.Body.translate(t, {
                                  x: 0,
                                  y: (g.height - v) / 2,
                                }),
                                s === ve[0] &&
                                  setTimeout(function () {
                                    (Dr(), Mr({ odd: i, isFrozen: !0 }));
                                  }, 1e3));
                            } else Mr({ odd: i, tripleIndex: c });
                            var x = Ot.get({ body: t }).graphics;
                            (!(function (e) {
                              var t = e.children[0],
                                n = Gt("dropSmoke");
                              if (n && (null == n || !n.spine)) {
                                var r = new $r.Spine(n.spineData);
                                ((r.zIndex = 2),
                                  (r.pivot.y = -t.height / 2),
                                  r.state.setAnimation(0, "drop_smoke", !1),
                                  e.addChild(r));
                              }
                            })(x),
                              "function" == typeof y &&
                                y({
                                  bonusType: s,
                                  body: t,
                                  graphics: x,
                                  index: u,
                                }),
                              s !== ve[1] &&
                                m &&
                                setTimeout(
                                  function () {
                                    Xt({
                                      height: w,
                                      callback: function () {
                                        (tn(), "function" == typeof h && h());
                                      },
                                    });
                                  },
                                  s === ve[0] ? 1e3 : 0,
                                ),
                              gt.Body.setPosition(t, {
                                x: t.position.x,
                                y:
                                  n.position.y -
                                  (n.height / 2 +
                                    (s ? ke[s].height : t.height) / 2),
                              }),
                              gt.Body.setAngle(t, 0),
                              (t.isStatic = !0),
                              (t.outcome = void 0),
                              (Zo = void 0),
                              fe.remove(Ko),
                              fe.set(Wo, t.position));
                          }
                        }
                      },
                    },
                  });
                }),
                gt.Events.on(e, "afterUpdate", function (e) {
                  var t = e.source.detector,
                    n = fe.get(Q);
                  if (n && (null == n || !n.crashed)) {
                    var r = n.angle,
                      o = n.velocity,
                      i = n.position,
                      a = n.index,
                      s = n.outcome,
                      l = $t(r),
                      c = l > -1 && l < 1;
                    if (s) {
                      (Zo || (Zo = o.x > 0 ? "right" : "left"),
                        c ||
                          s !== he ||
                          gt.Body.setAngle(
                            n,
                            r + 0.1 * Math.abs(r) * (r > 0 ? -1 : 1),
                          ));
                      var u =
                        fe.get(Wo) ||
                        t.bodies.find(function (e) {
                          return "tower" === e.label && e.index === a - 1;
                        }).position;
                      if (u && i) {
                        var f = fe.get($),
                          m = f.tower.width / 2;
                        if (s === he) {
                          var d = fe.get(re).ratio,
                            b = w ? d : 1,
                            p = f.swayingTower.xStart + m - i.x,
                            y =
                              Math.abs(0.1 * p) > 2.5
                                ? 3 * (p > 0 ? 1 : -1) * b
                                : 0.1 * p;
                          p && gt.Body.setVelocity(n, { x: y, y: o.y });
                        } else {
                          var h = u.x - i.x,
                            g = Math.abs(h),
                            v = "right" === Zo;
                          if (((n.friction = 0), g > m)) {
                            if ((v && h > 0) || (!v && h < 0)) {
                              var x = (2 / (g / m)) * (v ? -1 : 1);
                              gt.Body.setVelocity(n, { x, y: o.y });
                            }
                          } else {
                            var k = h / 100 + 4 * (v ? 1 : -1);
                            gt.Body.setVelocity(n, { x: k, y: o.y });
                          }
                        }
                      }
                    }
                  }
                }));
            })());
        },
        clear: function () {
          var e = fe.get(V).world,
            t = e.constraints,
            n = e.bodies;
          wt().World.remove(e, [].concat(Xo(n), Xo(t)));
        },
      };
      const Jo = Qo;
      var $o = function (e) {
        var t = e.children,
          n = (0, Po.useApp)(),
          r = (0, o.useSelector)(function (e) {
            return e.gameAssetsAreLoading;
          });
        return (
          (0, nt.useEffect)(
            function () {
              n &&
                ((n.renderer.view.style.touchAction = "auto"),
                (n.renderer.events.autoPreventDefault = !1));
            },
            [n],
          ),
          (0, nt.useEffect)(function () {
            return (
              Jo.setup(),
              function () {
                (to.removeAll(), fe.reset(), Jo.clear(), Ot.removeAll());
              }
            );
          }, []),
          !r && t
        );
      };
      $o.propTypes = { children: jn().node.isRequired };
      const ei = $o;
      function ti(e) {
        return (
          (function (e) {
            if (Array.isArray(e)) return ni(e);
          })(e) ||
          (function (e) {
            if (
              ("undefined" != typeof Symbol && null != e[Symbol.iterator]) ||
              null != e["@@iterator"]
            )
              return Array.from(e);
          })(e) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return ni(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? ni(e, t)
                    : void 0
              );
            }
          })(e) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function ni(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var ri = function () {
        var e = (0, nt.useRef)({}),
          t = fe.get(re),
          n = t.width,
          r = t.height;
        return (
          (0, nt.useEffect)(function () {
            (fe.set(ne, e.current),
              e.current.children.forEach(function (e, t, o) {
                e &&
                  (function (e) {
                    var t = e.graphic,
                      o = e.index,
                      i = e.length,
                      a = r / 1.5,
                      s = t.width / 2,
                      l = a - a / (o + 1) + (0 === o ? 0 : 80),
                      c = l + a / i + (0 === o ? -40 : 0),
                      u =
                        Math.floor(Math.random() * (c - l)) +
                        l -
                        (a - (w ? 60 : 120));
                    ((t.position.y = u),
                      (function e(r) {
                        var o;
                        void 0 === r &&
                          ((o = Math.random()), (r = Math.random() >= 0.5));
                        var i =
                            void 0 !== o
                              ? 1e5 * (r ? 1 - o : o)
                              : 1e5 * (Math.random() / 2 + 0.5),
                          a = r ? n + s : -s;
                        new Lt({
                          x:
                            void 0 !== o
                              ? n * o + s * (r ? 1 : -1)
                              : r
                                ? -s
                                : n + s,
                        })
                          .to({ x: a }, i)
                          .easing(At.Quadratic.InOut)
                          .onUpdate(function (e) {
                            var n = e.x;
                            t && !t._destroyed && (t.position.x = n);
                          })
                          .onComplete(function () {
                            e(r);
                          });
                      })());
                  })({ graphic: e, index: t, length: o.length });
              }));
          }, []),
          (0, Sn.jsx)(Po.Container, {
            name: "clouds-container",
            zIndex: 1,
            ref: e,
            children: ti(Array(2).keys()).map(function (e) {
              var t = mn["cloud".concat(e + 1)]();
              return (
                t &&
                (0, Sn.jsx)(
                  Po.Sprite,
                  {
                    anchor: 0.5,
                    texture: t,
                    scale: (Math.random() / 3 + 0.2) * xe,
                  },
                  e,
                )
              );
            }),
          })
        );
      };
      const oi = (0, nt.memo)(ri),
        ii = function () {
          var e = (0, nt.useRef)(),
            t = fe.get($).tower;
          return (
            (0, nt.useEffect)(function () {
              (fe.set(ie, e.current),
                w &&
                  ((e.current.pivot.y = 0), (e.current.scale.y *= 1.35 * xe)));
            }, []),
            (0, Sn.jsx)(Po.Sprite, {
              ref: e,
              graphicKey: "tower-cable",
              name: ye,
              texture: mn.hookCable(),
              width: t.width,
              zIndex: 2,
            })
          );
        },
        ai = function () {
          return (0, Sn.jsx)(Po.Sprite, {
            name: pe,
            image: "hook",
            scale: xe,
            anchor: { x: 0.55, y: 0.99 },
          });
        };
      function si(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var li = pe,
        ci = ye,
        ui = function (e) {
          var t = e.initialTower,
            n = void 0 === t ? null : t,
            r = (0, a.shallowSelector)(Xe),
            o = r.floorData,
            i = r.isTempleBonusMode,
            s = (0, nt.useRef)({}),
            l = (0, nt.useRef)(),
            c = (0, nt.useRef)({}),
            u = (function (e, t) {
              return (
                (function (e) {
                  if (Array.isArray(e)) return e;
                })(e) ||
                (function (e, t) {
                  var n =
                    null == e
                      ? null
                      : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                        e["@@iterator"];
                  if (null != n) {
                    var r,
                      o,
                      i,
                      a,
                      s = [],
                      l = !0,
                      c = !1;
                    try {
                      if (((i = (n = n.call(e)).next), 0 === t)) {
                        if (Object(n) !== n) return;
                        l = !1;
                      } else
                        for (
                          ;
                          !(l = (r = i.call(n)).done) &&
                          (s.push(r.value), s.length !== t);
                          l = !0
                        );
                    } catch (e) {
                      ((c = !0), (o = e));
                    } finally {
                      try {
                        if (
                          !l &&
                          null != n.return &&
                          ((a = n.return()), Object(a) !== a)
                        )
                          return;
                      } finally {
                        if (c) throw o;
                      }
                    }
                    return s;
                  }
                })(e, t) ||
                (function (e, t) {
                  if (e) {
                    if ("string" == typeof e) return si(e, t);
                    var n = Object.prototype.toString.call(e).slice(8, -1);
                    return (
                      "Object" === n &&
                        e.constructor &&
                        (n = e.constructor.name),
                      "Map" === n || "Set" === n
                        ? Array.from(e)
                        : "Arguments" === n ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                          ? si(e, t)
                          : void 0
                    );
                  }
                })(e, t) ||
                (function () {
                  throw new TypeError(
                    "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                  );
                })()
              );
            })((0, nt.useState)(), 2),
            f = u[0],
            m = u[1];
          return (
            (0, nt.useEffect)(
              function () {
                if (s.current.prevFloorData && null != o && o.floors) {
                  var e = s.current.constraints,
                    t = o.outcome,
                    n = o.floors,
                    r = o.bonusType,
                    i = o.nextFloorType;
                  (!(function (e) {
                    var t = e.constraintA,
                      n = e.constraintB;
                    ((t.bodyA = null), (n.bodyA = null));
                    var r = fe.get("recursiveMoveTween"),
                      o = fe.get("towerDropTween");
                    (null == o || o.destroy(),
                      null == r || r.destroy(),
                      new Lt({ y: t.pointB.y })
                        .to({ y: t.pointB.y - 100 }, 500)
                        .easing(At.Quadric.InOut)
                        .onUpdate(function (e) {
                          var r = e.y;
                          ((t.pointB.y = r), (n.pointB.y = r));
                        })
                        .onComplete(function () {
                          _t.remove({ bodies: [t, n] });
                        }));
                  })(e),
                    (c = function () {
                      (m(),
                        setTimeout(function () {
                          t === he
                            ? !r && m(i)
                            : setTimeout(function () {
                                po({
                                  callback: function () {
                                    return m(i);
                                  },
                                });
                              }, 1200);
                        }, 0));
                    }),
                    (u = fe.get(ie)) &&
                      !u._destroyed &&
                      new Lt({ height: u.height })
                        .to({ height: 0 }, 300)
                        .easing(At.Cubic.InOut)
                        .onUpdate(function (e) {
                          var t = e.height;
                          u && !u._destroyed && (u.height = t);
                        })
                        .onComplete(function () {
                          (Ot.remove({ graphic: u }),
                            "function" == typeof c && c());
                        }));
                  var a = {
                      beforeWorldTranslate: mo,
                      afterWorldTranslate: function () {
                        switch (r) {
                          case ve[0]:
                            var e = Math.floor(4 * Math.random()) + 1;
                            m(e);
                            break;
                          case ve[2]:
                            !(function (e) {
                              var t = e.callback,
                                n = 0;
                              e.floors.forEach(function (e, r) {
                                var o = e.odd,
                                  i = e.floorType;
                                ((n += nn(i).height),
                                  to.addTimeOut(function () {
                                    (bo({
                                      type: i,
                                      odd: o,
                                      isBonusTriple: !0,
                                      tripleIndex: r,
                                    }),
                                      2 === r &&
                                        setTimeout(function () {
                                          return Xt({ height: n, callback: t });
                                        }, 500));
                                  }, 500 * r));
                              });
                            })({
                              callback: function () {
                                (m(i), tn());
                              },
                              floors: n,
                            });
                        }
                      },
                    },
                    l = s.current.currentTowerBody;
                  ((l.outcome = t),
                    (l.bonusType = r),
                    (l.collisionEndCallbacks = a),
                    (r && r !== ve[0]) || (l.odd = n[0].odd),
                    fe.set(Q, l));
                }
                var c, u;
                s.current.prevFloorData = o;
              },
              [o],
            ),
            (0, nt.useEffect)(function () {
              fe.set(te, l.current);
            }, []),
            (0, nt.useEffect)(
              function () {
                f &&
                  (function (e) {
                    var t = Math.random() < 0.5,
                      n = bo({ type: e, swayingTowerDirectionIsRight: t }),
                      r = n.height,
                      o = n.body,
                      i = en(c.current, li),
                      a = (function (e) {
                        var t = e.body,
                          n = e.height,
                          r = e.swayingTowerDirectionIsRight,
                          o = !1,
                          i = fe.get($),
                          a = i.tower.width,
                          s = i.swayingTower,
                          l = s.xStart,
                          c = s.xEnd,
                          u = s.time,
                          f = s.y,
                          m = s.yStart,
                          d = { x: t.position.x, y: -n / 2 + m - 35 * xe },
                          b = {
                            bodyA: t,
                            stiffness: 0.4,
                            pointA: { x: -a / 2, y: -n / 2 },
                            pointB: d,
                          },
                          p = {
                            bodyA: t,
                            stiffness: 0.4,
                            pointA: { x: a / 2, y: -n / 2 },
                            pointB: d,
                          };
                        w && ((b.length = 66), (p.length = 66));
                        var y = gt.Constraint.create(b),
                          h = gt.Constraint.create(p),
                          g = new Lt({ y: y.pointB.y })
                            .to({ y: f }, 1e3)
                            .easing(At.Quadric.InOut)
                            .onUpdate(function (e, t) {
                              var n = e.y;
                              ((y.pointB.y = n),
                                (h.pointB.y = n),
                                t > 0.5 && Fr(!0));
                            })
                            .onComplete(function () {
                              o = !0;
                            });
                        return (
                          fe.set("towerDropTween", g),
                          (function e(t) {
                            var n = new Lt({ x: d.x, y: y.pointB.y })
                              .to(
                                {
                                  x: r ? c : l,
                                  y: [y.pointB.y + 16 * xe, y.pointB.y],
                                },
                                u,
                              )
                              .easing(At.Quadric.InOut)
                              .onUpdate(function (e) {
                                var n = e.x,
                                  r = e.y;
                                ((y.pointB.x = n),
                                  (h.pointB.x = n),
                                  t && ((y.pointB.y = r), (h.pointB.y = r)));
                              })
                              .onComplete(function () {
                                ((r = !r), e(o));
                              });
                            fe.set("recursiveMoveTween", n);
                          })(),
                          Gn.settings.playSound("hang"),
                          _t.add([y, h]),
                          { constraintA: y, constraintB: h }
                        );
                      })({
                        body: o,
                        height: r,
                        swayingTowerDirectionIsRight: t,
                      }),
                      l = a.constraintA,
                      u = a.constraintB;
                    (Ot.add({ body: l, graphics: i, isConstraint: !0 }),
                      (s.current.constraints = {
                        constraintA: l,
                        constraintB: u,
                      }),
                      (s.current.currentTowerBody = o));
                    var f = en(c.current, ci);
                    (Ot.add({ body: o, graphics: f }),
                      (f.anchor = { x: 0.5, y: 1 + r / 87 }));
                  })(f);
              },
              [f],
            ),
            (0, nt.useEffect)(
              function () {
                m(n);
              },
              [n],
            ),
            (0, nt.useEffect)(
              function () {
                if (s.current.prevIsTempleBonusMode && !i) {
                  var e = o.nextFloorType;
                  (setTimeout(function () {
                    return m(e);
                  }, 500),
                    (n = (t = xr().gameInfo).isTempleFrozenWin),
                    (r = t.floorData.floors),
                    n && Dr(),
                    Mr({ odd: r[0].odd, disableSmoke: !0, isFrozen: n }),
                    Xt({ height: ke[ve[1]].height, callback: tn }),
                    kr(Ae.clearBonusTempleData()));
                }
                var t, n, r;
                s.current.prevIsTempleBonusMode = i;
              },
              [i],
            ),
            (0, Sn.jsxs)(Po.Container, {
              name: "tower-composition-container",
              ref: c,
              zIndex: 1,
              children: [
                (0, Sn.jsx)(ai, {}),
                !!f && (0, Sn.jsx)(ii, {}),
                (0, Sn.jsx)(Po.Container, {
                  ref: l,
                  name: "towers-container",
                  zIndex: 1,
                  sortableChildren: !0,
                }),
              ],
            })
          );
        };
      const fi = (0, nt.memo)(ui);
      var mi = function () {
        var e = (0, nt.useRef)(),
          t = (0, nt.useRef)(),
          n = fe.get(re),
          r = n.width,
          o = n.height;
        return (
          (0, nt.useLayoutEffect)(function () {
            var n, i;
            ((e.current.position.y = o - e.current.height),
              fe.set(oe, e.current),
              (t.current.position.y = A),
              t.current.children.forEach(function (e) {
                "background-sun" === e.name
                  ? (n = e)
                  : "background-front" === e.name && (i = e);
              }),
              n &&
                ((n.anchor = { x: 0.5, y: 0.5 }),
                (n.position = { x: r / 2, y: -n.height / 1.45 })),
              (i.anchor = { x: 0, y: 1 }),
              w ? (i.height = 385) : (i.scale.y = i.scale.x),
              new Lt({ angle: 0 })
                .to({ angle: 360 }, 15e3)
                .onUpdate(function (e) {
                  var t = e.angle;
                  n && !n._destroyed && (n.angle = t);
                })
                .repeat(1 / 0));
          }, []),
          (0, Sn.jsxs)(Po.Container, {
            ref: e,
            name: "background-container",
            zIndex: 1,
            children: [
              (0, Sn.jsx)(Po.Sprite, {
                name: "background-back",
                image: "backgroundBack",
                width: r + 10,
                height: A,
                position: { x: -5, y: 0 },
              }),
              (0, Sn.jsxs)(Po.Container, {
                name: "background-front-container",
                ref: t,
                children: [
                  mn.sun() &&
                    (0, Sn.jsx)(Po.Sprite, {
                      name: "background-sun",
                      texture: mn.sun(),
                      scale: w ? 0.4 : 0.5,
                    }),
                  (0, Sn.jsx)(Po.Sprite, {
                    name: "background-front",
                    image: "backgroundFront",
                    width: r + 10,
                    position: { x: -5, y: w ? 0 : 4 },
                  }),
                ],
              }),
              (0, Sn.jsx)(Po.Sprite, {
                anchor: 0.5,
                name: "basis-tower",
                image: "basisTower",
                width: w ? 250 : 344,
                height: w ? 155 : 211,
                position: { x: r / 2, y: A - (w ? 190 : 230) },
              }),
            ],
          })
        );
      };
      const di = (0, nt.memo)(mi);
      var bi = function () {
        var e = (0, nt.useRef)({}),
          t = fe.get($).balloonSkin,
          n = t.xStart,
          r = t.xEnd,
          o = t.yStart,
          i = t.scale;
        return (
          (0, nt.useEffect)(function () {
            (!(function () {
              var t = e.current;
              !(function e() {
                var o =
                    !(arguments.length > 0 && void 0 !== arguments[0]) ||
                    arguments[0],
                  i = t.position.x,
                  a = o ? r : n;
                new Lt({ x: i })
                  .to({ x: a }, 1e4)
                  .onUpdate(function (e) {
                    var n = e.x;
                    t && !t._destroyed && (t.position.x = n);
                  })
                  .easing(At.Quadric.InOut)
                  .onComplete(function () {
                    e(!o);
                  });
              })();
            })(),
              fe.set(X, e.current));
          }, []),
          (0, Sn.jsx)(Po.Container, {
            name: "balloon-skin-container",
            zIndex: 1,
            ref: e,
            scale: i,
            anchor: { x: 0, y: 0 },
            position: { x: n, y: o },
            children: (0, Sn.jsx)(Po.Sprite, { image: "airBalloon" }),
          })
        );
      };
      const pi = (0, nt.memo)(bi);
      function yi(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var hi = function (e) {
        return 2 === e ? void 0 : e;
      };
      const gi = function () {
        var e = (0, nt.useRef)(),
          t = fe.get(re),
          n = t.width,
          r = t.height,
          i = (0, o.useSelector)(function (e) {
            return e.gameInfo.floorData;
          }),
          a = i.nextFloorType,
          s = i.floors,
          l = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return yi(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? yi(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, nt.useState)(s ? null : a), 2),
          c = l[0],
          u = l[1];
        return (
          (0, nt.useEffect)(function () {
            if ((fe.set(se, e.current), s)) {
              var t = s.reduce(function (e, t) {
                  var n = t.floorType,
                    r = t.bonusType;
                  return e + nn(n, hi(r)).height;
                }, 0),
                n = fe.get($),
                r = s[s.length - 1],
                o = s[s.length - 2],
                i = s[s.length - 3],
                l = hi(r.bonusType),
                c = hi(null == o ? void 0 : o.bonusType),
                f = hi(null == i ? void 0 : i.bonusType),
                m = nn(r.floorType, l),
                d = nn(null == o ? void 0 : o.floorType, c),
                b = nn(null == i ? void 0 : i.floorType, c),
                p = n.basisTower.y - n.tower.height / 2 - t;
              (i &&
                bo({
                  isStatic: !0,
                  type: i.floorType,
                  bonusTypeKey: f,
                  posY: p + m.height + d.height + b.height / 2,
                }),
                o &&
                  bo({
                    isStatic: !0,
                    type: o.floorType,
                    bonusTypeKey: c,
                    posY: p + m.height + d.height / 2,
                  }),
                bo({
                  isStatic: !0,
                  type: r.floorType,
                  bonusTypeKey: l,
                  posY: p + m.height / 2,
                }),
                Xt({
                  skip: !0,
                  height: t,
                  callback: function () {
                    u(a);
                  },
                }));
            }
          }, []),
          (0, Sn.jsxs)(Po.Container, {
            ref: e,
            name: "scene-main-container",
            pivot: { x: n / 2, y: r / 2 },
            position: { x: n / 2, y: r / 2 },
            children: [
              (0, Sn.jsx)(di, {}),
              (0, Sn.jsx)(oi, {}),
              k && (0, Sn.jsx)(pi, {}),
              (0, Sn.jsx)(fi, { initialTower: c }),
            ],
          })
        );
      };
      var wi = "result_smoke",
        vi = "triple_bonus_smoke",
        xi = function (e) {
          var t = Gt(e ? "coefficientSmokeTriple" : "coefficientSmoke"),
            n = new $r.Spine(t.spineData);
          return (
            (n.state.timeScale = e ? 1.5 : 1),
            n.state.setAnimation(0, e ? vi : wi, !1),
            n.state.addListener({
              complete: function (e) {
                var t = e.animation.name;
                (t !== wi && t !== vi) ||
                  setTimeout(function () {
                    return !n._destroyed && n.destroy();
                  }, 0);
              },
            }),
            n
          );
        };
      const ki = function () {
          var e = (0, nt.useRef)(),
            t = (0, nt.useRef)(),
            n = (0, o.useSelector)(function (e) {
              return e.gameInfo.floorDataAfterCollision;
            }),
            r = fe.get(re),
            i = r.width,
            a = r.height,
            s = r.scale,
            l = n || {},
            c = l.tripleIndex,
            u = l.odd,
            f = l.disableSmoke,
            m = l.isFrozen;
          return (
            (0, nt.useEffect)(
              function () {
                if (n) {
                  var r = t.current,
                    o = void 0 !== c;
                  (f || (o ? 0 === c && (l = xi(!0)) : (l = xi())),
                    l && e.current.addChild(l),
                    new Lt({ scale: 0 })
                      .to({ scale: 1 }, o ? 100 : 200)
                      .easing(At.Cubic.Out)
                      .onUpdate(function (e) {
                        var t = e.scale;
                        r && !r._destroyed && (r.scale = { x: t, y: t });
                      })
                      .onComplete(function () {
                        u &&
                          setTimeout(
                            function () {
                              if (r && !r._destroyed) {
                                var e = fe.get(q);
                                new Lt({
                                  x: r.position.x,
                                  y: r.position.y,
                                  scale: 1,
                                  alpha: 1,
                                })
                                  .to(
                                    {
                                      x: r.position.x + i / 2 - (w ? 50 : 100),
                                      y:
                                        r.position.y +
                                        (w ? e * s * 13.2 - a / 4 : 125),
                                      scale: 0.2,
                                      alpha: 0,
                                    },
                                    o ? 100 : 300,
                                  )
                                  .easing(At.Cubic.In)
                                  .onUpdate(function (e) {
                                    var t = e.x,
                                      n = e.y,
                                      o = e.scale,
                                      i = e.alpha;
                                    r &&
                                      !r._destroyed &&
                                      ((r.alpha = i),
                                      (r.position = { x: t, y: n }),
                                      (r.scale = { x: o, y: o }));
                                  })
                                  .onComplete(function () {
                                    return Rr({ odd: u, isFrozen: m });
                                  });
                              } else Rr({ odd: u, isFrozen: m });
                            },
                            o ? 100 : 300,
                          );
                      }));
                }
                var l;
              },
              [n],
            ),
            (0, Sn.jsx)(Po.Container, {
              name: "coefficient-container",
              ref: e,
              zIndex: 1,
              position: { x: i / 2, y: a / 4 },
              scale: xe,
              children:
                n &&
                (0, Sn.jsx)(Po.Text, {
                  ref: t,
                  text: "x".concat(u),
                  anchor: 0.5,
                  scale: 0,
                  style: new ht.TextStyle({
                    align: "center",
                    fontFamily: '"RubikBold", sans-serif',
                    fontSize: 96,
                    fontWeight: "700",
                    fill: u ? "#F5AD18" : "#D83333",
                    stroke: "#FFFFFF",
                    strokeThickness: w ? 2.5 : 3,
                    dropShadow: !0,
                    dropShadowColor: "#FFFFFF",
                    dropShadowAlpha: 0.7,
                    dropShadowDistance: 2,
                    dropShadowAngle: Math.PI / 2,
                  }),
                }),
            })
          );
        },
        ji = function () {
          var e = (0, nt.useRef)(),
            t = fe.get(re),
            n = t.width,
            r = t.height;
          return (
            (0, nt.useEffect)(function () {
              var t,
                n = e.current.children.find(function (e) {
                  return "temple_shine" === e.name;
                });
              return (
                n &&
                  (t = new Lt({ angle: 0 })
                    .to({ angle: 360 }, 4e3)
                    .repeat(1 / 0)
                    .onUpdate(function (e) {
                      var t = e.angle;
                      n && !n._destroyed && (n.angle = t);
                    })),
                function () {
                  var e;
                  null === (e = t) || void 0 === e || e.destroy();
                }
              );
            }, []),
            (0, Sn.jsxs)(Po.Container, {
              name: "temple-bonus-text",
              ref: e,
              sortableChildren: !0,
              scale: xe,
              position: { x: n / 2, y: r / 8 },
              children: [
                (0, Sn.jsx)(Po.Sprite, {
                  name: "temple_shine",
                  anchor: 0.5,
                  alpha: 0.1,
                  scale: 0.5,
                  blendMode: ht.BLEND_MODES.ADD,
                  image: "bonusTempleTextShine",
                }),
                (0, Sn.jsx)(Po.Sprite, {
                  name: "bonus-temple-text",
                  scale: w ? n / 300 : 1,
                  anchor: 0.5,
                  image: "bonusTempleText",
                }),
              ],
            })
          );
        },
        Si = function () {
          var e = (0, nt.useRef)(),
            t = fe.get(re),
            n = t.height,
            r = t.width;
          return (
            (0, nt.useEffect)(function () {
              var t = w ? (r >= 400 ? 65 : r < 330 ? 48 : 56) : 105,
                n = Gt("bonusTempleFire");
              if (n) {
                var o = new $r.Spine(n.spineData),
                  i = new $r.Spine(n.spineData);
                ((o.position.x = t),
                  (i.position.x = r - t - (w ? 3 : 0)),
                  w && (o.scale.set(0.5), i.scale.set(0.5)),
                  o.state.setAnimation(0, "torch_fire_web", !0),
                  i.state.setAnimation(0, "torch_fire_web", !0),
                  e.current.addChild(o, i));
              }
            }, []),
            (0, Sn.jsx)(Po.Container, {
              ref: e,
              name: "temple-bonus-fires",
              y: w
                ? n > 800
                  ? 36
                  : n > 750
                    ? 33
                    : n > 700
                      ? 30
                      : n > 600
                        ? 23
                        : 18
                : 34.5,
            })
          );
        };
      var Ii = function (e) {
        var t = e.rotateEndCallback,
          n = e.coefficients,
          r = e.winIndex,
          o = e.isFrozen,
          i = (0, nt.useRef)();
        return (
          (0, nt.useEffect)(
            function () {
              var e, o, a, s, l, c;
              "number" == typeof r &&
                (Gn.settings.playSound("wheelRotate"),
                (function (e) {
                  var t = e.rotateTo,
                    n = e.graphic,
                    r = e.callback;
                  if (n) {
                    var o = Math.PI / 20;
                    new Lt({ rotation: n.rotation })
                      .to({ rotation: n.rotation + t + o }, 4e3)
                      .easing(At.Quadratic.InOut)
                      .onUpdate(function (e) {
                        var t = e.rotation;
                        n && !n._destroyed && (n.rotation = t);
                      })
                      .onComplete(function () {
                        n &&
                          new Lt({ rotation: n.rotation })
                            .to({ rotation: n.rotation - o }, 1e3)
                            .easing(At.Quadratic.Out)
                            .onUpdate(function (e) {
                              var t = e.rotation;
                              n && !n._destroyed && (n.rotation = t);
                            })
                            .onComplete(function () {
                              "function" == typeof r && r();
                            });
                      });
                  }
                })({
                  rotateTo:
                    ((e = {
                      count: null == n ? void 0 : n.length,
                      index: r,
                      round: 9,
                    }),
                    (o = e.count),
                    (a = e.index),
                    (s = e.prevIndex),
                    (l = e.round),
                    (c = (a - (s || 0)) * ((2 * Math.PI) / o)),
                    l * Math.PI * 2 - c),
                  callback: t,
                  graphic: i.current,
                  time: 2e3,
                }));
            },
            [r],
          ),
          (0, Sn.jsxs)(Po.Container, {
            ref: i,
            name: "wheel-frame-container",
            anchor: 0.5,
            zIndex: 1,
            children: [
              (0, Sn.jsx)(Po.Sprite, {
                image: o ? "bonusTempleWheelFrozen" : "bonusTempleWheel",
                anchor: 0.5,
              }),
              (0, Sn.jsx)(Po.Sprite, {
                image: "bonusTempleWheelCenter",
                anchor: 0.5,
              }),
              null == n
                ? void 0
                : n.map(function (e, t) {
                    var r = (function (e) {
                        var t,
                          n,
                          r = e.radius,
                          o = e.index,
                          i = e.sectorAngle,
                          a = Math.PI / 2,
                          s = o * i,
                          l = s % a,
                          c = 2 * Math.PI + s;
                        return (
                          s >= 0 && s < a
                            ? ((t = r * Math.sin(l)),
                              (n = r * Math.cos(l) * -1))
                            : s >= a && s < 2 * a
                              ? ((t = r * Math.cos(l)), (n = r * Math.sin(l)))
                              : s >= 2 * a && s < 3 * a
                                ? ((t = r * Math.sin(l) * -1),
                                  (n = r * Math.cos(l)))
                                : s >= 3 * a &&
                                  s < 4 * a &&
                                  ((t = r * Math.cos(l) * -1),
                                  (n = r * Math.sin(l) * -1)),
                          { x: t, y: n, rotation: c }
                        );
                      })({
                        index: t,
                        radius: 356,
                        sectorAngle: (2 * Math.PI) / n.length,
                      }),
                      i = r.x,
                      a = r.y,
                      s = r.rotation;
                    return (
                      !(o && t === n.length - 1) &&
                      (0, Sn.jsx)(
                        Po.Text,
                        {
                          text: "x".concat(e),
                          rotation: s,
                          x: i,
                          y: a,
                          anchor: 0.5,
                          style: new ht.TextStyle({
                            fontFamily: '"RubikBlack", sans-serif',
                            fontSize: 52,
                            fontWeight: 800,
                            fill: "#FFEDD8",
                            align: "center",
                            dropShadow: !0,
                            dropShadowAngle: 1.5,
                            dropShadowColor: "#624213",
                            dropShadowDistance: 5,
                            lineJoin: "round",
                          }),
                        },
                        t,
                      )
                    );
                  }),
            ],
          })
        );
      };
      Ii.propTypes = {
        isFrozen: jn().bool.isRequired,
        winIndex: jn().number.isRequired,
        coefficients: jn().array.isRequired,
        rotateEndCallback: jn().func.isRequired,
      };
      const zi = (0, nt.memo)(Ii);
      var Bi = function (e) {
        var t = e.rotateEndCallback,
          n = (0, nt.useRef)(),
          r = (0, a.shallowSelector)(He),
          o = r.coefficients,
          i = r.winIndex,
          s = r.isTempleFrozenWheel,
          l = fe.get(re),
          c = l.width,
          u = l.height,
          f = l.ratio,
          m = w ? c / (f > 1 ? 6 * (f - 1) : f + 0.3) : 600,
          d = (0, nt.useCallback)(function () {
            var e = Gt("bonusTempleWheelFrameSectorGlowSpine"),
              r = new $r.Spine(e.spineData);
            (r.state.setAnimation(0, "sector_glow", !1),
              (r.y = -270),
              r.scale.set(2.5),
              (r.zIndex = 3),
              n.current.addChild(r),
              t());
          }, []);
        return (
          (0, nt.useEffect)(function () {
            ((n.current.width = m), (n.current.height = m));
            var e = Gt("bonusTempleWheelFrameHighlight"),
              t = new $r.Spine(null == e ? void 0 : e.spineData);
            (t.scale.set(2.05),
              (t.zIndex = 3),
              t.state.setAnimation(0, "wheel_stone_idle", !1),
              n.current.addChild(t),
              (n.current.spine = t),
              (n.current.spineGraphic = e));
          }, []),
          (0, nt.useEffect)(
            function () {
              "number" == typeof i &&
                n.current.spine.state.setAnimation(0, "wheel_stone_glow", !1);
            },
            [i],
          ),
          (0, Sn.jsxs)(Po.Container, {
            name: "bonus-wheel-container",
            ref: n,
            sortableChildren: !0,
            width: m,
            height: m,
            position: { x: c / 2, y: u / (w ? 1.8 : 1.95) },
            children: [
              (0, Sn.jsx)(Po.Sprite, {
                image: "bonusTempleWheelBackShadow",
                anchor: 0.5,
                scale: 2,
                zIndex: 0,
              }),
              (0, Sn.jsx)(zi, {
                winIndex: i,
                coefficients: o,
                isFrozen: s,
                rotateEndCallback: d,
              }),
              (0, Sn.jsx)(Po.Sprite, {
                image: "bonusTempleWheelFrameShadow",
                anchor: 0.5,
                zIndex: 2,
              }),
              (0, Sn.jsx)(Po.Sprite, {
                image: "bonusTempleWheelArrow",
                anchor: 0.5,
                y: -436,
                zIndex: 2,
              }),
            ],
          })
        );
      };
      Bi.propTypes = { rotateEndCallback: jn().func.isRequired };
      const Oi = (0, nt.memo)(Bi),
        Ci = function () {
          var e = fe.get(re),
            t = e.width,
            n = e.height;
          return (0, Sn.jsx)(Po.Container, {
            name: "temple_bonus_background-container",
            zIndex: 1,
            children: (0, Sn.jsx)(Po.Sprite, {
              image: "bonusTempleBackground",
              width: t,
              height: n,
            }),
          });
        };
      function Pi(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      const _i = function () {
          var e = (0, nt.useRef)({}),
            t = fe.get(re),
            n = t.width,
            r = t.height,
            o = n / 2,
            i = r / 2,
            a = (function (e, t) {
              return (
                (function (e) {
                  if (Array.isArray(e)) return e;
                })(e) ||
                (function (e, t) {
                  var n =
                    null == e
                      ? null
                      : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                        e["@@iterator"];
                  if (null != n) {
                    var r,
                      o,
                      i,
                      a,
                      s = [],
                      l = !0,
                      c = !1;
                    try {
                      if (((i = (n = n.call(e)).next), 0 === t)) {
                        if (Object(n) !== n) return;
                        l = !1;
                      } else
                        for (
                          ;
                          !(l = (r = i.call(n)).done) &&
                          (s.push(r.value), s.length !== t);
                          l = !0
                        );
                    } catch (e) {
                      ((c = !0), (o = e));
                    } finally {
                      try {
                        if (
                          !l &&
                          null != n.return &&
                          ((a = n.return()), Object(a) !== a)
                        )
                          return;
                      } finally {
                        if (c) throw o;
                      }
                    }
                    return s;
                  }
                })(e, t) ||
                (function (e, t) {
                  if (e) {
                    if ("string" == typeof e) return Pi(e, t);
                    var n = Object.prototype.toString.call(e).slice(8, -1);
                    return (
                      "Object" === n &&
                        e.constructor &&
                        (n = e.constructor.name),
                      "Map" === n || "Set" === n
                        ? Array.from(e)
                        : "Arguments" === n ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                          ? Pi(e, t)
                          : void 0
                    );
                  }
                })(e, t) ||
                (function () {
                  throw new TypeError(
                    "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                  );
                })()
              );
            })((0, nt.useState)(!1), 2),
            s = a[0],
            l = a[1],
            c = (0, nt.useCallback)(function () {
              setTimeout(function () {
                return l(!0);
              }, 2e3);
            }, []);
          return (
            (0, nt.useEffect)(function () {
              new Lt({ alpha: 0 })
                .to({ alpha: 1 }, 1500)
                .easing(At.Cubic.In)
                .onUpdate(function (t) {
                  var n = t.alpha;
                  e.current && !e.current._destroyed && (e.current.alpha = n);
                })
                .onComplete(function () {
                  return setTimeout(Tr, 500);
                });
            }, []),
            (0, nt.useEffect)(
              function () {
                s &&
                  new Lt({ alpha: 1 })
                    .to({ alpha: 0 }, 500)
                    .easing(At.Cubic.In)
                    .onUpdate(function (t) {
                      var n = t.alpha;
                      e.current &&
                        !e.current._destroyed &&
                        (e.current.alpha = n);
                    })
                    .onComplete(function () {
                      Gn.settings.playSound("templeBonusUnmount");
                      var e = fe.get(se);
                      (new Lt({ scale: e.scale.x })
                        .to({ scale: 1 }, 1500)
                        .easing(At.Cubic.Out)
                        .onUpdate(function (t) {
                          var n = t.scale;
                          e && !e._destroyed && (e.scale = { x: n, y: n });
                        })
                        .onComplete(function () {
                          _r(C);
                        }),
                        new Lt({ pivotX: e.pivot.x, pivotY: e.pivot.y })
                          .to({ pivotX: o, pivotY: i }, 1500)
                          .easing(At.Quart.In)
                          .onUpdate(function (t) {
                            var n = t.pivotY,
                              r = t.pivotX;
                            e && !e._destroyed && (e.pivot = { x: r, y: n });
                          }));
                    });
              },
              [s],
            ),
            (0, Sn.jsxs)(Po.Container, {
              ref: e,
              alpha: 0,
              name: "scene-bonus-temple-container",
              pivot: { x: o, y: i },
              position: { x: o, y: i },
              children: [
                (0, Sn.jsx)(Ci, {}),
                (0, Sn.jsx)(Si, {}),
                (0, Sn.jsx)(ji, {}),
                (0, Sn.jsx)(Oi, { rotateEndCallback: c }),
              ],
            })
          );
        },
        Ti = function () {
          return (0, o.useSelector)(Qe) && (0, Sn.jsx)(_i, {});
        },
        Ai = function () {
          var e = (0, nt.useRef)();
          return (
            (0, nt.useLayoutEffect)(function () {
              var t, n;
              ((function () {
                var e = fe.get($).deadLine,
                  t = gt.Bodies.rectangle(e.x, e.y, e.width, e.height, {
                    isStatic: !0,
                    isSensor: !0,
                    label: "deadLine",
                  });
                (_t.add(t), fe.set(H, t));
              })(),
                (t = fe.get($).ground),
                (n = gt.Bodies.rectangle(t.x, t.y, t.width, t.height, {
                  isStatic: !0,
                  index: 0,
                  label: "ground",
                  friction: 1,
                  restitution: 0,
                })),
                _t.add(n),
                (function () {
                  var e = fe.get($),
                    t = e.basisTower,
                    n = e.tower,
                    r = gt.Bodies.rectangle(t.x, t.y, n.width, n.height, {
                      isStatic: !0,
                      index: 0,
                      label: "basis-tower",
                      slop: 2,
                    });
                  ((r.bodyKey = "basis-tower"),
                    (r.height = n.height),
                    _t.add(r),
                    fe.set(ae, r.position));
                })());
              var r = fe.get(V);
              (fe.set(le, gt.Composite.bounds(r.world).max.y),
                fe.set(ee, e.current));
            }, []),
            (0, Sn.jsxs)(Po.Container, {
              ref: e,
              name: "scene-container",
              sortableChildren: !0,
              children: [
                (0, Sn.jsx)(gi, {}),
                (0, Sn.jsx)(Ti, {}),
                (0, Sn.jsx)(ki, {}),
              ],
            })
          );
        };
      var Di = n(9173),
        Ri = {};
      ((Ri.styleTagTransform = Nn()),
        (Ri.setAttributes = Rn()),
        (Ri.insert = An().bind(null, "head")),
        (Ri.domAPI = _n()),
        (Ri.insertStyleElement = Mn()),
        Cn()(Di.Z, Ri));
      const Fi = Di.Z && Di.Z.locals ? Di.Z.locals : void 0;
      function Mi(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      const Ei = function () {
        var e = (0, nt.useRef)({}),
          t = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return Mi(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? Mi(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, nt.useState)((0, b.getIsPortraitOrientation)()), 2),
          n = t[0],
          r = t[1],
          o = function (t) {
            (clearTimeout(e.current.timeout),
              (e.current.timeout = setTimeout(
                function () {
                  return r(t.matches);
                },
                (0, b.getIsMobileChrome)() ? 100 : 0,
              )));
          };
        return (
          (0, nt.useEffect)(function () {
            return (
              window
                .matchMedia("(orientation: portrait)")
                .addEventListener("change", o),
              function () {
                return window
                  .matchMedia("(orientation: portrait)")
                  .removeEventListener("change", o);
              }
            );
          }, []),
          n
        );
      };
      function Ni(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      const Li = function () {
        var e = (0, nt.useRef)(),
          t = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return Ni(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? Ni(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, nt.useState)(), 2),
          n = t[0],
          r = t[1],
          o = Ei();
        return (
          (0, nt.useLayoutEffect)(
            function () {
              (w && !o) ||
                (function (e) {
                  var t = e.current,
                    n = e.setResolution,
                    r = t.clientWidth,
                    o = t.clientHeight,
                    i = r / o,
                    a = 1;
                  r > 500
                    ? ((a = 500 / r), i > 0.8 && (a *= 1.2 * i))
                    : (a *= i * (600 / r));
                  var s = {
                    scale: a,
                    ratio: i,
                    width: w ? r * a : 1080,
                    height: w ? o * a : 810,
                  };
                  (fe.set(re, s),
                    (function () {
                      var e = fe.get(re),
                        t = e.width,
                        n = e.height,
                        r = e.ratio,
                        o = w
                          ? t / 2.5 + (r > 1 ? 50 * (r - 1) : 20 * (r - 1))
                          : 450,
                        i = new (function () {
                          ((this.hook = { hookY: -95 }),
                            (this.swayingTower = {
                              y: 50 * xe,
                              time: w ? 1200 : 1400,
                              yStart: -200 * xe,
                              xStart: o,
                              xEnd: t - o,
                            }),
                            (this.tower = {
                              width: 140 * xe,
                              height: 175 * xe,
                            }),
                            (this.balloonSkin = {
                              scale: w ? 0.0013 * t : 0.55,
                              xStart: w ? 0.01 * t : 50,
                              xEnd: w
                                ? o - this.tower.width > 0
                                  ? o - this.tower.width
                                  : 0
                                : 250,
                              yStart: w ? 0.3 * n : 200,
                              yEnd: w ? 0.4 * n : 300,
                            }),
                            (this.ground = {
                              height: 15,
                              width: 1.5 * t,
                              x: t / 2,
                              y: n - (w ? 105 : 120),
                            }),
                            (this.deadLine = {
                              height: 15,
                              width: t,
                              x: t / 2,
                              y: n - (w ? 200 : 250),
                            }),
                            (this.basisTower = {
                              x: t / 2,
                              y:
                                this.ground.y -
                                this.tower.height / 2 -
                                this.ground.height / 2,
                            }));
                        })();
                      fe.set($, i);
                    })(),
                    n(s));
                })({ current: e.current, setResolution: r });
            },
            [o],
          ),
          (0, Sn.jsx)("div", {
            className: Fi.sceneApp,
            ref: e,
            id: "scene-app",
            children:
              n &&
              (0, Sn.jsx)(Eo, {
                width: n.width,
                height: n.height,
                options: { backgroundAlpha: 0, resolution: 2 },
                children: (0, Sn.jsx)(ei, { children: (0, Sn.jsx)(Ai, {}) }),
              }),
          })
        );
      };
      var Zi = n(1100),
        Wi = n.n(Zi),
        Ui = n(223),
        Ki = n(7327),
        Yi = {};
      ((Yi.styleTagTransform = Nn()),
        (Yi.setAttributes = Rn()),
        (Yi.insert = An().bind(null, "head")),
        (Yi.domAPI = _n()),
        (Yi.insertStyleElement = Mn()),
        Cn()(Ki.Z, Yi));
      const Vi = Ki.Z && Ki.Z.locals ? Ki.Z.locals : void 0;
      var qi = n(6199),
        Hi = {};
      ((Hi.styleTagTransform = Nn()),
        (Hi.setAttributes = Rn()),
        (Hi.insert = An().bind(null, "head")),
        (Hi.domAPI = _n()),
        (Hi.insertStyleElement = Mn()),
        Cn()(qi.Z, Hi));
      const Xi = qi.Z && qi.Z.locals ? qi.Z.locals : void 0;
      function Gi(e, t) {
        return (
          (function (e) {
            if (Array.isArray(e)) return e;
          })(e) ||
          (function (e, t) {
            var n =
              null == e
                ? null
                : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                  e["@@iterator"];
            if (null != n) {
              var r,
                o,
                i,
                a,
                s = [],
                l = !0,
                c = !1;
              try {
                if (((i = (n = n.call(e)).next), 0 === t)) {
                  if (Object(n) !== n) return;
                  l = !1;
                } else
                  for (
                    ;
                    !(l = (r = i.call(n)).done) &&
                    (s.push(r.value), s.length !== t);
                    l = !0
                  );
              } catch (e) {
                ((c = !0), (o = e));
              } finally {
                try {
                  if (
                    !l &&
                    null != n.return &&
                    ((a = n.return()), Object(a) !== a)
                  )
                    return;
                } finally {
                  if (c) throw o;
                }
              }
              return s;
            }
          })(e, t) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return Qi(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? Qi(e, t)
                    : void 0
              );
            }
          })(e, t) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function Qi(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var Ji = w ? Vi : Xi;
      const $i = function () {
        var e = (0, o.useDispatch)(),
          t = (0, a.shallowSelector)(a.selectPartnerUIConfig),
          n = t.showIntroWithCoefficient,
          r = t.hideIntro,
          i = (0, a.shallowSelector)(a.selectResources),
          s = Gi(
            (0, nt.useState)(
              n ||
                null ===
                  (null === Wi() || void 0 === Wi()
                    ? void 0
                    : Wi().getItem(D)) ||
                "true" ===
                  (null === Wi() || void 0 === Wi() ? void 0 : Wi().getItem(D)),
            ),
            2,
          ),
          l = s[0],
          c = s[1],
          u = i.strBonusFloors,
          f = i.strBonusFloorsDescription,
          m = i.strWinningOdds,
          d = i.strWinningOddsDescription,
          b = i.strResults,
          p = Gi((0, nt.useState)(1), 2),
          y = p[0],
          h = p[1],
          g = n ? 2 : 1;
        (0, nt.useEffect)(function () {
          l && e(Ae.setIsIntroOpen(!0));
        }, []);
        var w = function (e) {
            e < 1 || e > g || h(e);
          },
          v = function () {
            (null === Wi() || void 0 === Wi() || Wi().setItem(D, !1),
              e(Ae.setIsIntroOpen(!1)),
              c(!1));
          };
        return r && !n
          ? null
          : l &&
              (0, Sn.jsxs)("div", {
                className: Ji.introPopup,
                onClick: function () {
                  1 === g || y === g ? v() : w(y + 1);
                },
                children: [
                  (0, Sn.jsx)("div", { className: Ji.introPopup__backdrop }),
                  (0, Sn.jsx)("button", {
                    type: "button",
                    className: Ji.introPopup__close,
                    onClick: v,
                    children: (0, Sn.jsx)(Ui.Close, {
                      color: "rgb(var(--white))",
                    }),
                  }),
                  y === g
                    ? (0, Sn.jsxs)("div", {
                        className: Ji.introPopup__content,
                        children: [
                          (0, Sn.jsxs)("div", {
                            className: Ji.introPopup__boardItem,
                            children: [
                              (0, Sn.jsx)("div", {
                                className: Ji.introPopup__boardItem_image,
                              }),
                              (0, Sn.jsx)("div", {
                                className: Ji.introPopup__boardItem_arrow,
                              }),
                              (0, Sn.jsxs)("div", {
                                className: Ji.introPopup__boardItem_textBlock,
                                children: [
                                  (0, Sn.jsx)("p", {
                                    className: Ji.introPopup__title,
                                    children: u || "_Bonus floors",
                                  }),
                                  (0, Sn.jsx)("p", {
                                    className: Ji.introPopup__text,
                                    children:
                                      f ||
                                      "_Get bonus floors in a random round.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, Sn.jsxs)("div", {
                            className: Ji.introPopup__resultRow,
                            children: [
                              (0, Sn.jsxs)("div", {
                                className: Ji.introPopup__resultRow_main,
                                children: [
                                  (0, Sn.jsx)("p", {
                                    className: Ji.introPopup__resultRow_title,
                                    children: (0, Sn.jsx)("span", {
                                      children: b || "_Results",
                                    }),
                                  }),
                                  (0, Sn.jsx)("div", {
                                    className: Ji.introPopup__resultRow_image,
                                  }),
                                ],
                              }),
                              (0, Sn.jsx)("div", {
                                className: Ji.introPopup__resultRow_arrow,
                              }),
                              (0, Sn.jsxs)("div", {
                                className: Ji.introPopup__resultRow_textBlock,
                                children: [
                                  (0, Sn.jsx)("p", {
                                    className: Ji.introPopup__title,
                                    children: m || "_Winning odds",
                                  }),
                                  (0, Sn.jsx)("p", {
                                    className: Ji.introPopup__text,
                                    children:
                                      d ||
                                      "_Winning is composed by multiplying your bet by odds. ",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, Sn.jsx)(ot.IntroCoeffBlock, {
                        minCoeff: "0.4",
                        isMaxWinUnlimited: !0,
                        resources: i,
                      }),
                  n &&
                    (0, Sn.jsx)(ot.IntroPaginationBlock, {
                      allPointsCount: g,
                      currentPoint: y,
                      onChangePoint: w,
                      onClose: function (e) {
                        (e.stopPropagation(), v());
                      },
                    }),
                ],
              });
      };
      var ea = n(9234),
        ta = n(6469),
        na = {};
      ((na.styleTagTransform = Nn()),
        (na.setAttributes = Rn()),
        (na.insert = An().bind(null, "head")),
        (na.domAPI = _n()),
        (na.insertStyleElement = Mn()),
        Cn()(ta.Z, na));
      const ra = ta.Z && ta.Z.locals ? ta.Z.locals : void 0;
      var oa = n(1956),
        ia = {};
      ((ia.styleTagTransform = Nn()),
        (ia.setAttributes = Rn()),
        (ia.insert = An().bind(null, "head")),
        (ia.domAPI = _n()),
        (ia.insertStyleElement = Mn()),
        Cn()(oa.Z, ia));
      const aa = oa.Z && oa.Z.locals ? oa.Z.locals : void 0;
      function sa(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var la = w ? ra : aa,
        ca = null,
        ua = null;
      function fa(e) {
        var t = e.children,
          n = void 0 === t ? null : t,
          r = e.className,
          o = void 0 === r ? "" : r,
          i = e.handleClick,
          a = void 0 === i ? function () {} : i,
          s = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return sa(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? sa(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, nt.useState)(!1), 2),
          l = s[0],
          c = s[1],
          u = function () {
            return c(!0);
          },
          f = function () {
            return c(!1);
          };
        return (
          (0, nt.useEffect)(
            function () {
              return (
                clearInterval(ca),
                clearTimeout(ua),
                l &&
                  (ua = setTimeout(function () {
                    ca = setInterval(a, 150);
                  }, 300)),
                function () {
                  (clearInterval(ca), clearTimeout(ua));
                }
              );
            },
            [l],
          ),
          (0, Sn.jsx)("button", {
            type: "button",
            className: "".concat(la.spinnerBtn, " ").concat(o),
            onClick: a,
            onMouseDown: u,
            onTouchStart: u,
            onMouseUp: f,
            onMouseLeave: f,
            onTouchEnd: f,
            children: n,
          })
        );
      }
      const ma = (0, nt.memo)(fa, function (e, t) {
        return e.handleClick === t.handleClick && e.className === t.className;
      });
      function da(e) {
        var t = e.setBet,
          n = e.bet,
          r = void 0 === n ? 0 : n,
          o = e.classNames,
          i = void 0 === o ? {} : o,
          a = e.handleBetInputKey,
          s = e.handleBetInputChange,
          l = e.incrementBetValue,
          c = void 0 === l ? function () {} : l,
          u = e.decrementBetValue,
          f = void 0 === u ? function () {} : u,
          m = (0, nt.useCallback)(
            function () {
              c();
            },
            [c],
          ),
          d = (0, nt.useCallback)(
            function () {
              f();
            },
            [f],
          );
        return (0, Sn.jsxs)("div", {
          className: i.betInput,
          children: [
            (0, Sn.jsx)(ma, {
              handleClick: d,
              children: (0, Sn.jsx)(Ui.Minus, { color: "rgba($white, 0.7)" }),
            }),
            w
              ? (0, Sn.jsxs)(Sn.Fragment, {
                  children: [
                    (0, Sn.jsx)("input", { type: "hidden" }),
                    (0, Sn.jsx)("div", {
                      className: i.betInput__field,
                      onClick: function () {
                        return (function (e) {
                          var t = e.bet,
                            n = e.setBet,
                            r = xr().resources.strBetAmount;
                          Pr({
                            name: p.BASE_POPUP_NAMES.KEYBOARD,
                            args: {
                              title: r,
                              getter: t,
                              setter: n,
                              config: { extended: !0, dot: !0 },
                            },
                          });
                        })({ bet: r, setBet: t });
                      },
                      children: (0, b.numberToSpacedStringBetValue)({
                        number: r,
                        isMobile: w,
                      }),
                    }),
                  ],
                })
              : (0, Sn.jsx)("input", {
                  type: "text",
                  onKeyDown: a,
                  onKeyUp: a,
                  onClick: function (e, t) {
                    ((t = e.target.value),
                      (e.target.value = ""),
                      (e.target.value = t));
                  },
                  onPaste: function (e) {
                    return e.preventDefault();
                  },
                  onChange: s,
                  "data-bet": r,
                  value: (0, b.numberToSpacedStringBetValue)({ number: r }),
                  "data-testid": "bp-inp",
                }),
            (0, Sn.jsx)(ma, {
              handleClick: m,
              children: (0, Sn.jsx)(Ui.Plus, { color: "rgba($white, 0.7)" }),
            }),
          ],
        });
      }
      const ba = (0, nt.memo)(da);
      function pa(e) {
        var t = e.classNames,
          n = e.handleAllIn,
          r = (0, a.shallowSelector)(Ze),
          o = r.isDisabled,
          i = r.strAllIn;
        return (0, Sn.jsx)("button", {
          type: "button",
          onClick: n,
          className: ""
            .concat(t.quickBetButton, " ")
            .concat(t.allInBtn, "\n\t\t\t\t")
            .concat(o ? "disabled" : ""),
          children: (0, Sn.jsx)("span", {
            className: t.quickBetText,
            children: i || "_All IN",
          }),
        });
      }
      pa.propTypes = {
        handleAllIn: jn().func.isRequired,
        classNames: jn().object.isRequired,
      };
      const ya = (0, nt.memo)(pa);
      var ha = n(7504),
        ga = {};
      ((ga.styleTagTransform = Nn()),
        (ga.setAttributes = Rn()),
        (ga.insert = An().bind(null, "head")),
        (ga.domAPI = _n()),
        (ga.insertStyleElement = Mn()),
        Cn()(ha.Z, ga));
      const wa = ha.Z && ha.Z.locals ? ha.Z.locals : void 0;
      var va = n(2092),
        xa = {};
      ((xa.styleTagTransform = Nn()),
        (xa.setAttributes = Rn()),
        (xa.insert = An().bind(null, "head")),
        (xa.domAPI = _n()),
        (xa.insertStyleElement = Mn()),
        Cn()(va.Z, xa));
      const ka = va.Z && va.Z.locals ? va.Z.locals : void 0;
      var ja = w ? wa : ka;
      function Sa(e) {
        var t = e.disabled,
          n = e.setBet,
          r = (0, a.shallowSelector)(We),
          o = r.status,
          i = r.buttonText,
          s = ""
            .concat(ja.betBtn, " ")
            .concat(
              "".concat(
                "POST_START" === o ? ja.cancel : o === O ? "" : ja.halfButton,
              ),
              " ",
            );
        return (0, Sn.jsxs)("button", {
          type: "button",
          className: "".concat(s, " ").concat(t ? "disabled" : "", " "),
          onClick:
            o === O
              ? function () {
                  return (function (e) {
                    var t = xr(),
                      n = t.playerInfo,
                      r = t.services,
                      o = t.resources,
                      i = t.partnerInfo,
                      a = r.bonuses,
                      s = i.minBet,
                      l = i.maxBet,
                      c = (n.token, n.balance),
                      u = n.bet,
                      f = a.selected,
                      m = (function (e) {
                        var t = 1;
                        if (e)
                          switch (e.type) {
                            case p.BonusTypes.FreeBet:
                              t = 3;
                              break;
                            case p.BonusTypes.FreeAmount:
                              t = 4;
                          }
                        return t;
                      })(f);
                    if (((u = +(0, b.toNumberString)(u || 0)), x && c - u < 0))
                      return (
                        kr(
                          Ae.addNotification((0, b.getNotificationById)(o, 4)),
                        ),
                        void (c >= l && e({ value: l, validationValue: u }))
                      );
                    if (!u || u < s) e({ value: s, validationValue: u });
                    else if (u > l) e({ value: l, validationValue: u });
                    else {
                      kr(Ae.setPlayerPressed(!0));
                      var d = new or.AddStake({
                        bet: u,
                        betType: m,
                        bonusId: (null == f ? void 0 : f.id) || 0,
                      });
                      (0, Qn.requestToServer)(d);
                    }
                  })(n);
                }
              : Cr,
          "data-testid": "b-btn",
          onKeyDown: function (e) {
            return e.preventDefault();
          },
          children: [
            (0, Sn.jsx)("div", { className: ja.linesBackgroundLayer }),
            (0, Sn.jsx)("span", {
              className: ja.betBtn_Txt,
              children: i || "_build",
            }),
          ],
        });
      }
      Sa.propTypes = {
        disabled: jn().bool.isRequired,
        setBet: jn().func.isRequired,
      };
      const Ia = (0, nt.memo)(Sa);
      var za = w ? wa : ka;
      function Ba(e) {
        var t = e.disabled,
          n = (0, a.shallowSelector)(Ve),
          r = n.strCashout,
          o = n.currencyId,
          i = n.possibleWin,
          s = n.isCashOutFrozen;
        return (0, Sn.jsx)("button", {
          className: ""
            .concat(za.cashoutBtn, " ")
            .concat(s ? za.frozen : "", " ")
            .concat(t ? "disabled" : ""),
          onClick: Or,
          children: (0, Sn.jsxs)("div", {
            className: za.cashoutBtnInner,
            children: [
              (0, Sn.jsx)("span", {
                className: za.cashoutTxt,
                children: r || "_Cashout",
              }),
              (0, Sn.jsx)(ot.AmountBox, {
                currencyId: o,
                culture: v,
                text: i || 0,
              }),
            ],
          }),
        });
      }
      const Oa = (0, nt.memo)(Ba);
      var Ca = n(2274),
        Pa = {};
      ((Pa.styleTagTransform = Nn()),
        (Pa.setAttributes = Rn()),
        (Pa.insert = An().bind(null, "head")),
        (Pa.domAPI = _n()),
        (Pa.insertStyleElement = Mn()),
        Cn()(Ca.Z, Pa));
      const _a = Ca.Z && Ca.Z.locals ? Ca.Z.locals : void 0;
      var Ta = n(8470),
        Aa = {};
      ((Aa.styleTagTransform = Nn()),
        (Aa.setAttributes = Rn()),
        (Aa.insert = An().bind(null, "head")),
        (Aa.domAPI = _n()),
        (Aa.insertStyleElement = Mn()),
        Cn()(Ta.Z, Aa));
      const Da = Ta.Z && Ta.Z.locals ? Ta.Z.locals : void 0;
      var Ra = w ? _a : Da;
      const Fa = function () {
        var e = (0, o.useSelector)(function (e) {
          return e.resources.strOops;
        });
        return (0, Sn.jsx)("div", {
          className: Ra.loseBox,
          children: (0, Sn.jsx)("h4", {
            className: Ra.loseBox__title,
            children: e || "OOPs",
          }),
        });
      };
      var Ma = w ? _a : Da;
      const Ea = function () {
        var e = (0, a.shallowSelector)(Ue),
          t = e.currencyId,
          n = e.strYouWin,
          r = e.win;
        return (0, Sn.jsxs)("div", {
          className: Ma.winBox,
          children: [
            (0, Sn.jsx)("h4", {
              className: Ma.winBox__title,
              "data-testid": "win-pu",
              children: n || "_You Win",
            }),
            (0, Sn.jsx)("div", {
              className: Ma.winBox__amount,
              children: (0, Sn.jsx)(ot.AmountBox, {
                currencyId: t,
                culture: v,
                text: r,
              }),
            }),
          ],
        });
      };
      var Na = function () {
        var e = (0, a.shallowSelector)($e),
          t = e.win,
          n = e.isShow;
        return (
          (0, nt.useEffect)(
            function () {
              n && t && Gn.settings.playSound("win");
            },
            [n, t],
          ),
          n ? (0 === t ? (0, Sn.jsx)(Fa, {}) : (0, Sn.jsx)(Ea, {})) : null
        );
      };
      const La = (0, nt.memo)(Na);
      function Za(e) {
        return (
          (Za =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          Za(e)
        );
      }
      function Wa(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function Ua(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? Wa(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== Za(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== Za(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === Za(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Wa(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function Ka(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var Ya = w ? wa : ka;
      const Va = function () {
        var e = (0, a.shallowSelector)(Le),
          t = e.status,
          n = e.defaultBetAmount,
          r = e.isDisabled,
          o = e.isBetButtonDisabled,
          i = e.isFinishAndLose,
          s = e.additionalBetAmount,
          l = e.isNotBigWin,
          c = t === O,
          u = (0, nt.useRef)({ counterKey: 0 }),
          f = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return Ka(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? Ka(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })(
            (0, nt.useState)({
              key: 0,
              isActive: !1,
              animationName: c ? "hideCashout" : "showCashout",
            }),
            2,
          ),
          m = f[0],
          d = f[1],
          b = (0, ea.useBetPartInput)({ defaultValue: n }),
          p = b.inputValue,
          y = b.handleSetInputValue,
          h = b.handleNumberInputChange,
          g = b.handleNumberInputKey,
          v = b.incrementBetValue,
          k = b.decrementBetValue,
          j = b.doubleBetValue,
          S = b.handleAllIn,
          z = b.numberValue;
        ((0, nt.useEffect)(
          function () {
            (!(function (e) {
              kr(Ae.setBetAmount(e));
            })(p),
              x || I("GalaxsysBet", { bet: z }));
          },
          [p],
        ),
          (0, nt.useEffect)(
            function () {
              s && y(s);
            },
            [s],
          ),
          (0, nt.useEffect)(
            function () {
              var e,
                n =
                  (u.prevStatus === O && t === C) || (u.prevStatus === P && c),
                r = c ? "hideCashout" : "showCashout";
              (d(function (e) {
                var t = { animationName: r };
                return (
                  n ? ((t.key = e.key + 1), (t.isActive = !0)) : (t.key = 0),
                  Ua(Ua({}, e), t)
                );
              }),
                (u.prevStatus = t),
                (e = t !== O),
                kr(Ae.toggleDisableSwitcher(e)));
            },
            [t],
          ));
        var B = r || m.isActive;
        return (0, Sn.jsx)("div", {
          className: ""
            .concat(Ya.betPartContainer, " ")
            .concat(i ? Ya.losePopup : ""),
          children:
            t === P && l
              ? (0, Sn.jsx)(La, {})
              : (0, Sn.jsxs)(
                  "div",
                  {
                    className: ""
                      .concat(Ya.betPart, " ")
                      .concat(m.key ? Ya.animationOn : "", " ")
                      .concat(Ya[m.animationName]),
                    children: [
                      (0, Sn.jsx)("div", {
                        className: ""
                          .concat(Ya.betPart__leftBock, " ")
                          .concat(B ? "disabled" : ""),
                        onAnimationStart: function () {
                          return d(function (e) {
                            return Ua(Ua({}, e), {}, { isActive: !0 });
                          });
                        },
                        onAnimationEnd: function () {
                          return d(function (e) {
                            return Ua(Ua({}, e), {}, { isActive: !1 });
                          });
                        },
                        children: (0, Sn.jsxs)("div", {
                          className: "".concat(Ya.betPart__leftBock_inner, " "),
                          children: [
                            (0, Sn.jsxs)("div", {
                              className: "".concat(Ya.betPart__inner, " "),
                              children: [
                                (0, Sn.jsx)(ya, {
                                  handleAllIn: S,
                                  classNames: Ya,
                                }),
                                (0, Sn.jsx)(ba, {
                                  setBet: y,
                                  bet: p,
                                  classNames: Ya,
                                  handleBetInputChange: h,
                                  handleBetInputKey: g,
                                  incrementBetValue: v,
                                  decrementBetValue: k,
                                }),
                                (0, Sn.jsx)("button", {
                                  type: "button",
                                  onClick: j,
                                  className: ""
                                    .concat(Ya.quickBetButton, " ")
                                    .concat(Ya.doubleBtn),
                                  children: (0, Sn.jsx)("span", {
                                    className: Ya.quickBetText,
                                    children: "x2",
                                  }),
                                }),
                              ],
                            }),
                            w ? null : (0, Sn.jsx)(Oa, {}),
                          ],
                        }),
                      }),
                      (0, Sn.jsx)("div", {
                        className: Ya.betCashoutBtnsBlock,
                        children: (0, Sn.jsxs)("div", {
                          className: Ya.betCashoutBtnsBlockInner,
                          children: [
                            w ? (0, Sn.jsx)(Oa, { disabled: r }) : null,
                            (0, Sn.jsx)(Ia, {
                              disabled: m.isActive || o,
                              setBet: y,
                            }),
                          ],
                        }),
                      }),
                    ],
                  },
                  m.key,
                ),
        });
      };
      var qa = n(1816),
        Ha = {};
      ((Ha.styleTagTransform = Nn()),
        (Ha.setAttributes = Rn()),
        (Ha.insert = An().bind(null, "head")),
        (Ha.domAPI = _n()),
        (Ha.insertStyleElement = Mn()),
        Cn()(qa.Z, Ha));
      const Xa = qa.Z && qa.Z.locals ? qa.Z.locals : void 0;
      var Ga = n(4466),
        Qa = {};
      ((Qa.styleTagTransform = Nn()),
        (Qa.setAttributes = Rn()),
        (Qa.insert = An().bind(null, "head")),
        (Qa.domAPI = _n()),
        (Qa.insertStyleElement = Mn()),
        Cn()(Ga.Z, Qa));
      const Ja = Ga.Z && Ga.Z.locals ? Ga.Z.locals : void 0;
      var $a = w ? Xa : Ja;
      const es = function (e) {
        var t = e.coefficient,
          n = e.isOuter,
          r = void 0 !== n && n,
          o = e.isFrozen,
          i = void 0 !== o && o;
        return (0, Sn.jsx)("div", {
          className: ""
            .concat($a.resultItem, " ")
            .concat(r ? $a.outerAnimated : $a.innerAnimated),
          children: (0, Sn.jsx)("div", {
            children: (0, Sn.jsxs)("div", {
              className: ""
                .concat($a.resultItemInner, " ")
                .concat(i ? $a.frozen : ""),
              children: [
                (0, Sn.jsx)("span", { children: "x" }),
                (0, Sn.jsx)("span", { className: $a.resultValue, children: t }),
              ],
            }),
          }),
        });
      };
      function ts(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var ns = w ? Xa : Ja;
      const rs = function () {
        var e,
          t = (0, nt.useRef)(),
          n = (0, a.shallowSelector)(qe),
          r = n.coefficients,
          o = n.isHide,
          i = n.strResults,
          s = r.length,
          l = (0, nt.useMemo)(
            function () {
              return (function (e) {
                return (
                  (function (e) {
                    if (Array.isArray(e)) return ts(e);
                  })(e) ||
                  (function (e) {
                    if (
                      ("undefined" != typeof Symbol &&
                        null != e[Symbol.iterator]) ||
                      null != e["@@iterator"]
                    )
                      return Array.from(e);
                  })(e) ||
                  (function (e, t) {
                    if (e) {
                      if ("string" == typeof e) return ts(e, t);
                      var n = Object.prototype.toString.call(e).slice(8, -1);
                      return (
                        "Object" === n &&
                          e.constructor &&
                          (n = e.constructor.name),
                        "Map" === n || "Set" === n
                          ? Array.from(e)
                          : "Arguments" === n ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                            ? ts(e, t)
                            : void 0
                      );
                    }
                  })(e) ||
                  (function () {
                    throw new TypeError(
                      "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                    );
                  })()
                );
              })(r).reverse();
            },
            [r],
          );
        return (
          (0, nt.useEffect)(
            function () {
              var e;
              s &&
                t.current &&
                (null === (e = t.current) ||
                  void 0 === e ||
                  e.scrollTo({ top: 0, behavior: "smooth" }));
            },
            [s],
          ),
          !!s &&
            (0, Sn.jsxs)("div", {
              className: ns.resultBoxContainer,
              children: [
                !o &&
                  (0, Sn.jsx)("p", {
                    className: ns.title,
                    children: (0, Sn.jsx)("span", {
                      children: i || "_Results",
                    }),
                  }),
                (0, Sn.jsxs)("div", {
                  className: ns.resultBox,
                  children: [
                    (null === (e = l[0]) || void 0 === e ? void 0 : e.odd) &&
                      (0, Sn.jsx)("div", {
                        className: ns.resultBoxHelper,
                        children: (0, Sn.jsx)(
                          es,
                          { isOuter: !0, coefficient: l[0].odd },
                          s,
                        ),
                      }),
                    !o &&
                      (0, Sn.jsx)("div", {
                        className: ns.resultBoxMainBlock,
                        children: (0, Sn.jsx)("div", {
                          ref: t,
                          className: ns.resultBoxInner,
                          children: l.map(function (e, t) {
                            var n = e.odd,
                              r = e.isFrozen;
                            return (0, Sn.jsx)(
                              es,
                              { coefficient: n, isFrozen: r },
                              s - t,
                            );
                          }),
                        }),
                      }),
                  ],
                }),
              ],
            })
        );
      };
      var os = n(9887),
        is = {};
      ((is.styleTagTransform = Nn()),
        (is.setAttributes = Rn()),
        (is.insert = An().bind(null, "head")),
        (is.domAPI = _n()),
        (is.insertStyleElement = Mn()),
        Cn()(os.Z, is));
      const as = os.Z && os.Z.locals ? os.Z.locals : void 0;
      var ss = n(7095),
        ls = {};
      ((ls.styleTagTransform = Nn()),
        (ls.setAttributes = Rn()),
        (ls.insert = An().bind(null, "head")),
        (ls.domAPI = _n()),
        (ls.insertStyleElement = Mn()),
        Cn()(ss.Z, ls));
      const cs = ss.Z && ss.Z.locals ? ss.Z.locals : void 0;
      var us = w ? as : cs,
        fs = w ? xn : yt,
        ms = { container: { zIndex: 5 } };
      const ds = function () {
        var e = (0, a.shallowSelector)(Je),
          t = e.strYouWin,
          n = e.win,
          r = e.currencyId,
          o = e.strCongratulations,
          i = e.isShow;
        return (
          (0, nt.useEffect)(
            function () {
              i && Gn.settings.playSound("bigWin");
            },
            [i],
          ),
          i &&
            (0, Sn.jsxs)(Sn.Fragment, {
              children: [
                (0, Sn.jsx)(ot.Backdrop, { styles: ms }),
                (0, Sn.jsxs)("div", {
                  className: us.container,
                  children: [
                    (0, Sn.jsx)("div", {
                      className: us.imageBox,
                      children: (0, Sn.jsx)("div", {
                        className: us.imageBox__sprite,
                      }),
                    }),
                    (0, Sn.jsxs)("div", {
                      className: us.popupInner,
                      children: [
                        (0, Sn.jsx)("p", {
                          className: us.title,
                          children: (0, Sn.jsx)("span", {
                            children: o || "_Congratulations",
                          }),
                        }),
                        (0, Sn.jsx)("p", {
                          className: us.title__sm,
                          children: (0, Sn.jsx)("span", {
                            children: t || "_You Win",
                          }),
                        }),
                        (0, Sn.jsx)("div", {
                          className: us.winAmount,
                          children: (0, Sn.jsx)(ot.AmountBox, {
                            culture: v,
                            currencyId: r,
                            styles: fs.amountBox,
                            text: (0, b.numberToSpacedStringLocal)(n || 0),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
        );
      };
      var bs = n(9138),
        ps = {};
      ((ps.styleTagTransform = Nn()),
        (ps.setAttributes = Rn()),
        (ps.insert = An().bind(null, "head")),
        (ps.domAPI = _n()),
        (ps.insertStyleElement = Mn()),
        Cn()(bs.Z, ps));
      var ys = bs.Z && bs.Z.locals ? bs.Z.locals : void 0;
      const hs = function () {
        return (
          !(0, o.useSelector)(Ge) &&
          (0, Sn.jsx)("div", {
            className: ys.logoContainer,
            children: (0, Sn.jsx)("img", {
              src: fn.images.logo,
              alt: "towerRush",
            }),
          })
        );
      };
      var gs,
        ws,
        vs,
        xs = n(9411),
        ks = n.n(xs),
        js = (0, nt.memo)(
          ks().button(
            gs ||
              ((ws = [
                "\n\twidth: 100%;\n\theight: 100%;\n\tfont-size: 1em;\n\toutline: 0 none;\n\tborder: 0 none;\n\tcursor: pointer;\n",
              ]),
              vs || (vs = ws.slice(0)),
              (gs = Object.freeze(
                Object.defineProperties(ws, {
                  raw: { value: Object.freeze(vs) },
                }),
              ))),
          ),
        ),
        Ss = function (e) {
          var t = e.onClick,
            n = e.color,
            r = void 0 === n ? "#fff" : n,
            o = e.className,
            i = void 0 === o ? "" : o;
          return (0, Sn.jsx)(js, {
            type: "button",
            onClick: t,
            className: i,
            children: (0, Sn.jsx)(Ui.Check, { color: r }),
          });
        };
      const Is = (0, nt.memo)(Ss);
      function zs(e) {
        var t = e.color,
          n = void 0 === t ? "black" : t;
        return (0, Sn.jsx)("svg", {
          width: "100%",
          height: "100%",
          viewBox: "0 0 24 24",
          fill: n,
          children: (0, Sn.jsx)("path", {
            d: "M7.33333 10.6665C7.68696 10.6665 8.02609 10.807 8.27614 11.057C8.52619 11.3071 8.66667 11.6462 8.66667 11.9998C8.66667 12.3535 8.52619 12.6926 8.27614 12.9426C8.02609 13.1927 7.68696 13.3332 7.33333 13.3332C6.97971 13.3332 6.64057 13.1927 6.39052 12.9426C6.14048 12.6926 6 12.3535 6 11.9998C6 11.6462 6.14048 11.3071 6.39052 11.057C6.64057 10.807 6.97971 10.6665 7.33333 10.6665ZM12 10.6665C12.3536 10.6665 12.6928 10.807 12.9428 11.057C13.1929 11.3071 13.3333 11.6462 13.3333 11.9998C13.3333 12.3535 13.1929 12.6926 12.9428 12.9426C12.6928 13.1927 12.3536 13.3332 12 13.3332C11.6464 13.3332 11.3072 13.1927 11.0572 12.9426C10.8071 12.6926 10.6667 12.3535 10.6667 11.9998C10.6667 11.6462 10.8071 11.3071 11.0572 11.057C11.3072 10.807 11.6464 10.6665 12 10.6665ZM16.6667 10.6665C17.0203 10.6665 17.3594 10.807 17.6095 11.057C17.8595 11.3071 18 11.6462 18 11.9998C18 12.3535 17.8595 12.6926 17.6095 12.9426C17.3594 13.1927 17.0203 13.3332 16.6667 13.3332C16.313 13.3332 15.9739 13.1927 15.7239 12.9426C15.4738 12.6926 15.3333 12.3535 15.3333 11.9998C15.3333 11.6462 15.4738 11.3071 15.7239 11.057C15.9739 10.807 16.313 10.6665 16.6667 10.6665Z",
          }),
        });
      }
      const Bs = (0, nt.memo)(zs);
      var Os = n(66),
        Cs = {};
      ((Cs.styleTagTransform = Nn()),
        (Cs.setAttributes = Rn()),
        (Cs.insert = An().bind(null, "head")),
        (Cs.domAPI = _n()),
        (Cs.insertStyleElement = Mn()),
        Cn()(Os.Z, Cs));
      const Ps = Os.Z && Os.Z.locals ? Os.Z.locals : void 0;
      var _s = n(4680),
        Ts = {};
      ((Ts.styleTagTransform = Nn()),
        (Ts.setAttributes = Rn()),
        (Ts.insert = An().bind(null, "head")),
        (Ts.domAPI = _n()),
        (Ts.insertStyleElement = Mn()),
        Cn()(_s.Z, Ts));
      const As = _s.Z && _s.Z.locals ? _s.Z.locals : void 0;
      function Ds(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      var Rs = w ? Ps : As,
        Fs = w ? xn : yt;
      const Ms = function () {
        var e = (0, nt.useRef)(),
          t = (function (e, t) {
            return (
              (function (e) {
                if (Array.isArray(e)) return e;
              })(e) ||
              (function (e, t) {
                var n =
                  null == e
                    ? null
                    : ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                      e["@@iterator"];
                if (null != n) {
                  var r,
                    o,
                    i,
                    a,
                    s = [],
                    l = !0,
                    c = !1;
                  try {
                    if (((i = (n = n.call(e)).next), 0 === t)) {
                      if (Object(n) !== n) return;
                      l = !1;
                    } else
                      for (
                        ;
                        !(l = (r = i.call(n)).done) &&
                        (s.push(r.value), s.length !== t);
                        l = !0
                      );
                  } catch (e) {
                    ((c = !0), (o = e));
                  } finally {
                    try {
                      if (
                        !l &&
                        null != n.return &&
                        ((a = n.return()), Object(a) !== a)
                      )
                        return;
                    } finally {
                      if (c) throw o;
                    }
                  }
                  return s;
                }
              })(e, t) ||
              (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return Ds(e, t);
                  var n = Object.prototype.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? Ds(e, t)
                        : void 0
                  );
                }
              })(e, t) ||
              (function () {
                throw new TypeError(
                  "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                );
              })()
            );
          })((0, nt.useState)(!1), 2),
          n = t[0],
          r = t[1],
          i = (0, a.shallowSelector)(et),
          s = i.sound,
          l = i.music,
          c = i.isHide,
          u = (0, a.shallowSelector)(a.selectPartnerUIConfig),
          f = u.hideHashCode,
          m = u.hidePlayers,
          d = u.hideHistory,
          b = u.hideMonthly,
          p = (0, o.useSelector)(Ke),
          y = m && d && b && !p;
        return (
          (0, rt.useOutsideClick)(function () {
            return r(!1);
          }, e),
          !c &&
            (0, Sn.jsx)("div", {
              className: ""
                .concat(Rs.iconsToggleBox, " ")
                .concat(w ? Rs.open : ""),
              ref: e,
              children: w
                ? (0, Sn.jsxs)(Sn.Fragment, {
                    children: [
                      (0, Sn.jsx)("button", {
                        className: Rs.iconsToggleBoxButton,
                        onClick: function () {
                          return r(function (e) {
                            return !e;
                          });
                        },
                        children: (0, Sn.jsx)("div", {
                          className: Rs.buttonInner,
                          children: (0, Sn.jsx)(Bs, {
                            color: "rgb(var(--white))",
                          }),
                        }),
                      }),
                      n &&
                        (0, Sn.jsxs)("div", {
                          className: Rs.iconsToggleBoxInner,
                          children: [
                            (0, Sn.jsx)("div", {
                              className: Rs.iconsItem,
                              children: (0, Sn.jsx)(st.SoundOnOff, {
                                styles: Fs.soundOnOffBtn,
                                sound: s,
                                music: l,
                                setSound: Gn.settings.setOnSound,
                                setMusic: Gn.settings.setOnMusic,
                              }),
                            }),
                            !f &&
                              (0, Sn.jsx)("div", {
                                className: Rs.iconsItem,
                                children: (0, Sn.jsx)(Is, {
                                  styles: Fs.checkBtn,
                                  onClick: zr,
                                }),
                              }),
                            !y &&
                              (0, Sn.jsx)("div", {
                                className: Rs.iconsItem,
                                children: (0, Sn.jsx)("button", {
                                  type: "button",
                                  onClick: function () {
                                    return Ar(!0);
                                  },
                                  children: (0, Sn.jsx)(Ui.History, {
                                    color: "rgb(var(--white))",
                                  }),
                                }),
                              }),
                          ],
                        }),
                    ],
                  })
                : !f &&
                  (0, Sn.jsx)("div", {
                    className: Rs.iconsToggleBoxButton,
                    children: (0, Sn.jsx)(Is, {
                      className: Rs.buttonInner,
                      onClick: zr,
                    }),
                  }),
            })
        );
      };
      var Es = w ? xn : yt,
        Ns = w ? Ps : As;
      const Ls = function () {
        var e = (0, a.shallowSelector)(et).isHide,
          t = (0, a.shallowSelector)(a.selectChatConfigs),
          n = t.newMessageNotify,
          r = t.showChatIcon;
        return (
          !e &&
          r &&
          (0, Sn.jsx)("div", {
            className: ""
              .concat(Ns.chatBox, " ")
              .concat(Ns.iconsToggleBoxButton),
            children: (0, Sn.jsx)(st.ChatBtn, {
              styles: Es.chatBtn,
              onClick: Ir,
              onTouchStart: Ir,
              badgeIsActive: n,
            }),
          })
        );
      };
      var Zs = n(785),
        Ws = {};
      ((Ws.styleTagTransform = Nn()),
        (Ws.setAttributes = Rn()),
        (Ws.insert = An().bind(null, "head")),
        (Ws.domAPI = _n()),
        (Ws.insertStyleElement = Mn()),
        Cn()(Zs.Z, Ws));
      const Us = Zs.Z && Zs.Z.locals ? Zs.Z.locals : void 0,
        Ks = function () {
          return (
            (0, o.useSelector)(function (e) {
              return e.gameInfo.isOpenTabsPopup;
            }) &&
            (0, Sn.jsxs)("div", {
              className: Us.container,
              children: [
                (0, Sn.jsx)("button", {
                  type: "button",
                  className: Us.closeBtn,
                  onClick: function () {
                    return Ar(!1);
                  },
                  children: (0, Sn.jsx)(Ui.Close, {
                    color: "rgba(var(--white), 0.6)",
                  }),
                }),
                (0, Sn.jsx)(Co, {}),
              ],
            })
          );
        };
      var Ys = n(1366),
        Vs = {};
      ((Vs.styleTagTransform = Nn()),
        (Vs.setAttributes = Rn()),
        (Vs.insert = An().bind(null, "head")),
        (Vs.domAPI = _n()),
        (Vs.insertStyleElement = Mn()),
        Cn()(Ys.Z, Vs));
      const qs = Ys.Z && Ys.Z.locals ? Ys.Z.locals : void 0;
      var Hs = n(2372),
        Xs = {};
      ((Xs.styleTagTransform = Nn()),
        (Xs.setAttributes = Rn()),
        (Xs.insert = An().bind(null, "head")),
        (Xs.domAPI = _n()),
        (Xs.insertStyleElement = Mn()),
        Cn()(Hs.Z, Xs));
      const Gs = Hs.Z && Hs.Z.locals ? Hs.Z.locals : void 0;
      var Qs = w ? qs : Gs;
      function Js() {
        return (
          (0, nt.useEffect)(function () {
            Sr();
          }, []),
          (0, Sn.jsxs)(Sn.Fragment, {
            children: [
              (0, Sn.jsxs)("div", {
                id: "main-container",
                className: Qs.gameCenter,
                children: [
                  (0, Sn.jsx)(Li, {}),
                  w ? (0, Sn.jsx)(Ls, {}) : (0, Sn.jsx)(hs, {}),
                  w && (0, Sn.jsx)(Ks, {}),
                  (0, Sn.jsx)(rs, {}),
                  (0, Sn.jsx)(Ms, {}),
                  (0, Sn.jsx)(Va, {}),
                  (0, Sn.jsx)(ds, {}),
                ],
              }),
              (0, Sn.jsx)($i, {}),
            ],
          })
        );
      }
      const $s = (0, nt.memo)(Js);
      var el = w ? xn : yt,
        tl = function () {
          return (0, Sn.jsx)(nt.Suspense, {
            fallback: null,
            children: (0, Sn.jsx)(at(), {
              version: 2,
              style: el,
              gameName: "towerrush",
              mappedGlobalHistory: Jr,
              RightPane: Co,
              settingsConfig: B,
              socketListeners: ho,
              selectShowOutsidePopups: tt,
              children: (0, Sn.jsx)($s, {}),
            }),
          });
        };
      const nl = (0, nt.memo)(tl);
      var rl = n(2180),
        ol = {};
      function il(e) {
        return (
          (il =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          il(e)
        );
      }
      function al(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var r = Object.getOwnPropertySymbols(e);
          (t &&
            (r = r.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
        }
        return n;
      }
      function sl(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? al(Object(n), !0).forEach(function (t) {
                var r, o, i;
                ((r = e),
                  (o = t),
                  (i = n[t]),
                  (o = (function (e) {
                    var t = (function (e, t) {
                      if ("object" !== il(e) || null === e) return e;
                      var n = e[Symbol.toPrimitive];
                      if (void 0 !== n) {
                        var r = n.call(e, "string");
                        if ("object" !== il(r)) return r;
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value.",
                        );
                      }
                      return String(e);
                    })(e);
                    return "symbol" === il(t) ? t : String(t);
                  })(o)) in r
                    ? Object.defineProperty(r, o, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (r[o] = i));
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : al(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      ((ol.styleTagTransform = Nn()),
        (ol.setAttributes = Rn()),
        (ol.insert = An().bind(null, "head")),
        (ol.domAPI = _n()),
        (ol.insertStyleElement = Mn()),
        Cn()(rl.Z, ol),
        rl.Z && rl.Z.locals && rl.Z.locals);
      const ll = function () {
          var e = (0, rt.useFontSizeV3)();
          return (
            (0, nt.useEffect)(
              function () {
                fe.set(q, e);
              },
              [e],
            ),
            (0, Sn.jsx)("div", {
              "data-theme": j,
              className: "App ".concat(w ? "AppMobile" : ""),
              style: sl({ fontSize: e }, wn),
              children: (0, Sn.jsxs)("div", {
                className: "AppInner",
                style: { fontSize: e },
                children: [
                  (0, Sn.jsx)(nl, {}),
                  w &&
                    (0, Sn.jsx)(nt.Suspense, {
                      fallback: null,
                      children: (0, Sn.jsx)(ot.Orientationchange, { img: gn }),
                    }),
                ],
              }),
            })
          );
        },
        cl = function () {
          var e = (0, o.useSelector)(a.selectResources);
          return (0, Sn.jsx)(Ne(), {
            resources: e,
            dynamicMiddleware: Fe,
            children: (0, Sn.jsx)(ll, {}),
          });
        };
      ((0, b.preLoadDataWithLinks)({
        paths: [yn],
        dataType: "",
        relType: "stylesheet",
      }),
        (0, b.preLoadDataWithLinks)({
          paths: pn,
          dataType: "font",
          options: { type: "font/woff", crossorigin: !0 },
        }),
        (0, b.preLoadDataWithLinks)({
          paths: [hn],
          dataType: "",
          relType: "icon",
        }),
        Xn.init({
          dsn: "https://3beecb35b6bc8c5efb60f58a712c4a8d@sentry.digitain.tools/60",
          integrations: [
            Xn.replayIntegration(),
            Xn.replayCanvasIntegration(),
            Xn.captureConsoleIntegration({ levels: ["error"] }),
          ],
          tracesSampleRate: 1,
          replaysSessionSampleRate: 0.1,
          replaysOnErrorSampleRate: 1,
          ignoreErrors: [
            "Cannot send data if the connection is not in the 'Connected' State.",
            "Cannot read properties of undefined (reading 'send')",
            "Support for defaultProps",
            "Invalid prop",
            "Invalid argument supplied",
            "is marked as required in",
            "prop type",
          ],
        }));
      var ul = document.getElementById("root");
      (0, r.s)(ul).render(
        (0, Sn.jsx)(o.Provider, { store: Me, children: (0, Sn.jsx)(cl, {}) }),
      );
    },
    2180: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      a.push([
        e.id,
        ':root{--mainTransition: transform 0.3s linear;--mainScale: scale(0.95);--white: 255, 255, 255;--black: 0, 0, 0;--activeItemBgColor: linear-gradient(90deg, rgba(255, 187, 1, 0.32) 0.06%, rgba(255, 187, 1, 0) 99.95%);--activeItemBorderColor: #ffbb01;--activeIconColor: #ffdb78;--asideIconColor: rgba(194, 142, 0, 0.7);--asideIconBorderColor: #ffdb78;--gameAsideBg: linear-gradient(180deg, #171717 0%, #1f1f1f 100%);--mainMenuBg: #292007;--mainMenuPopoverTitleColor: #ffdb78;--mainMenuPopoverIconColor: #ffdb78;--mainMenuMbBg: var(--mainMenuBg);--menuFooterTopBorderColor: #605a47;--mainMenuPopoverBeforeBg: linear-gradient(0deg, #211a06 36.76%, rgba(33, 26, 6, 0) 100%);--mainMenuPopoverMbBeforeBg: var(--mainMenuPopoverBeforeBg);--mainMenuPopoverBg: linear-gradient(0deg, rgba(var(--black), 0.2) 0%, rgba(var(--black), 0.2) 100%), var(--mainMenuBg);--mainMenuPopoverMbBg: var(--mainMenuPopoverBg);--rulesPopupBg: linear-gradient(180deg, #171717 0%, #171717 100%);--mainBackground: linear-gradient(167.28deg, rgba(var(--white), 0.06) 0%, rgba(var(--white), 0.02) 100%);--mainPopupBg: linear-gradient(#171717 0%, #1f1f1f 100%);--gameControlsBg: rgba(26, 24, 18, 0.32);--primaryButtonLayer1: linear-gradient(180deg, #ffac2c 0%, #8e6423 100%);--secondaryButtonLayer1: #ffc160;--bonusPopupButtonLayer1: linear-gradient(180deg, #da9432 0%, #ffb422 63.89%);--bonusPopupButtonLayer2: linear-gradient(92.65deg, #fcab2a 2.21%, #b97f3b 97.79%);--historyContainerBg: linear-gradient(180deg, #141310 0%, #221a05 100%);--tabsPopupBg: linear-gradient(180deg, #0f0c04 0%, #141310 0.01%, #221a04 100%);--betPartBg: radial-gradient(100% 100% at 50% 0%, #4d4d4d 0%, #292929 100%);--mainMenuGlobalHistoryBg: linear-gradient(180deg, #141310 0%, #221a05 100%);--mainLayoutBorderColor: rgba(var(--white), 0.1) rgba(var(--white), 0.2) rgba(var(--white), 0.34);--tableRowBg: rgba(var(--white), 0.06);--tableRowBorderColor: rgba(var(--white), 0.1);--winRowBg: rgba(5, 140, 15, 0.32);--winRowBorderColor: rgba(38, 199, 127, 0) rgba(38, 199, 127, 0.5) #26c77f;--bonusSwitcherDivider: rgba(144, 144, 144, 0.15);--globalHistoryBg: var(--historyContainerBg);--globalHistoryBorderColor: var(--mainLayoutBorderColor);--globalHistoryRadius: var(--mainRadiusBig);--mainRadius: 0.5em;--mainRadiusMd: 0.375em;--mainRadiusSm: 0.25em;--mainRadiusBig: 0.75em;--mainIranFont: "IranSans";--mainHyFont: "MardotoRegular";--mainHyFontLight: "MardotoLight";--mainHyFontMedium: "MardotoMedium";--mainHyFontBold: "MardotoBold";--mainFont: "RubikRegular", var(--mainIranFont), var(--mainHyFont), sans-serif;--mainFontLight: "RubikLight", var(--mainIranFont), var(--mainHyFontLight), sans-serif;--mainFontMedium: "RubikMedium", var(--mainIranFont), var(--mainHyFontMedium), sans-serif;--mainFontBold: "RubikBold", var(--mainIranFont), var(--mainHyFontBold), sans-serif;--mainFontNumber: "RobotoBold", var(--mainHyFontBold), sans-serif;--keyboardBg: #171717;--keyboardBorderColor: #cc9300;--keyboardMinMaxBtnBg: #333;--keyboardMinMaxBtnBorderColor: transparent;--keyboardInputBg: rgba(var(--black), 0.2);--keyboardInputBoxShadow: 1px 1px 0.5em 0 rgba(var(--black), 0.5) inset;--keyboardInputBorderColor: #232323;--keyboardBtnBg: rgba(164, 164, 164, 0.14);--keyboardBtnBorderColor: var(--mainLayoutBorderColor);--keyboardBtnColor: rgb(var(--white));--keyboardOkBtnColor: rgb(var(--white));--keyboardOkBtnBorderColor: #ffc160;--keyboardBackdropBlurValue: 0}*{margin:0;padding:0;box-sizing:border-box;-webkit-box-sizing:border-box;-moz-box-sizing:border-box}html,body,#root{height:100%}body{font-family:var(--mainFont);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-tap-highlight-color:rgba(0,0,0,0);-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;background:#140d02;touch-action:manipulation;color:#fff}body::-webkit-scrollbar{width:0}.opacity-1{opacity:1 !important}.fix-body{position:fixed;overflow:hidden;width:100vw}.hide{display:none !important}.disabled{pointer-events:none;opacity:.5 !important;-webkit-transition:none !important;-moz-transition:none !important;transition:none !important}.App{padding:1em 0 0 0;height:100%;width:100%;background:var(--appBg) no-repeat top/120em 55em #140d02}.AppInner{height:50.625em;width:89em;margin:auto;position:relative;overflow:hidden}.AppMobile{padding:0;background:#140d02}.AppMobile .AppInner{height:100%;width:100%;background-color:#010b1c}.gameResult{word-break:break-word;position:relative}.gameResult .item{display:inline}.gameResult .item span{margin-right:.125em}.gameResult .frozen span:nth-child(2){color:#6788ff}.gameResult .triple span:nth-child(2){color:#be6cff}.gameResult .temple span:nth-child(2){color:#63e04e}.gameResultWeb{text-align:center;width:22.5em}.gameResultMb{text-align:left;width:100%}#main-container .Table_body::-webkit-scrollbar-thumb:vertical{background:rgba(255,199,44,.5)}#main-container .Table_body::-webkit-scrollbar-track-piece{background-color:rgba(255,199,44,.2)}',
        "",
      ]);
      const s = a;
    },
    8470: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.h7kUY{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:absolute;bottom:0;z-index:3;width:38.25em;height:8em;background:var(--loseBg) top center/cover no-repeat}.xRT8m{font:2.5em "RubikBold","IranSans","MardotoBold",sans-serif;text-transform:uppercase;color:#fff;text-shadow:0 1px .125em rgba(0,0,0,.24);-webkit-transform:rotate(3.2deg);-moz-transform:rotate(3.2deg);-ms-transform:rotate(3.2deg);transform:rotate(3.2deg)}.zuX3s{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:absolute;bottom:0;z-index:3;width:38.25em;height:8em;background:var(--winBg) top center/cover no-repeat}.u2WTh{font:2.5em "RubikBold","IranSans","MardotoBold",sans-serif;text-transform:uppercase;color:#ffdc5f;text-shadow:-1px -1px 0 #fff,1px -1px 0 #fff,-1px 1px 0 #fff,1px 1px 0 #fff,0 1px .5em #833f00}.nDoQ9{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;font:1.375em "RubikMedium","IranSans","MardotoMedium",sans-serif;text-transform:uppercase;color:#fff;text-shadow:0 0 5px rgba(0,80,48,.65)}',
        "",
      ]),
        (a.locals = {
          loseBox: "h7kUY",
          loseBox__title: "xRT8m",
          winBox: "zuX3s",
          winBox__title: "u2WTh",
          winBox__amount: "nDoQ9",
        }));
      const s = a;
    },
    2274: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.BvyqD{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:absolute;bottom:0;z-index:3;width:100%;height:7em;background:var(--loseBg) top center/cover no-repeat}.BAKAy{font:2em "RubikBold","IranSans","MardotoBold",sans-serif;text-transform:uppercase;color:#fff;text-shadow:0 1px .125em rgba(0,0,0,.24);-webkit-transform:rotate(3.2deg);-moz-transform:rotate(3.2deg);-ms-transform:rotate(3.2deg);transform:rotate(3.2deg)}.XUKZW{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:absolute;bottom:0;z-index:3;width:100%;height:7em;background:var(--winBg) top center/cover no-repeat;border-radius:.25em .25em 0 0}.ypTJ7{font:2em "RubikBold","IranSans","MardotoBold",sans-serif;text-transform:uppercase;color:#ffdc5f;text-shadow:-1px -1px 0 #fff,1px -1px 0 #fff,-1px 1px 0 #fff,1px 1px 0 #fff,0 1px .5em #833f00}.cDmBm{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;font:1.25em "RubikMedium","IranSans","MardotoMedium",sans-serif;text-transform:uppercase;color:#fff;text-shadow:0 0 5px rgba(0,80,48,.65)}',
        "",
      ]),
        (a.locals = {
          loseBox: "BvyqD",
          loseBox__title: "BAKAy",
          winBox: "XUKZW",
          winBox__title: "ypTJ7",
          winBox__amount: "cDmBm",
        }));
      const s = a;
    },
    2092: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '@-webkit-keyframes c6jrF{0%{-webkit-transform:translateX(0);transform:translateX(0)}100%{-webkit-transform:translateX(-webkit-calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}}@-moz-keyframes c6jrF{0%{-moz-transform:translateX(0);transform:translateX(0)}100%{-moz-transform:translateX(-moz-calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}}@keyframes c6jrF{0%{-webkit-transform:translateX(0);-moz-transform:translateX(0);transform:translateX(0)}100%{-webkit-transform:translateX(-webkit-calc(-50% - 0.5em));-moz-transform:translateX(-moz-calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}}@-webkit-keyframes CzYmS{from{-webkit-transform:translateY(0);transform:translateY(0)}to{-webkit-transform:translateY(-webkit-calc(-100% - 0.6em));transform:translateY(calc(-100% - 0.6em))}}@-moz-keyframes CzYmS{from{-moz-transform:translateY(0);transform:translateY(0)}to{-moz-transform:translateY(-moz-calc(-100% - 0.6em));transform:translateY(calc(-100% - 0.6em))}}@keyframes CzYmS{from{-webkit-transform:translateY(0);-moz-transform:translateY(0);transform:translateY(0)}to{-webkit-transform:translateY(-webkit-calc(-100% - 0.6em));-moz-transform:translateY(-moz-calc(-100% - 0.6em));transform:translateY(calc(-100% - 0.6em))}}@-webkit-keyframes sWMkQ{0%{width:34.0625em}100%{width:22.4375em}}@-moz-keyframes sWMkQ{0%{width:34.0625em}100%{width:22.4375em}}@keyframes sWMkQ{0%{width:34.0625em}100%{width:22.4375em}}@-webkit-keyframes b074K{0%{height:3em}100%{height:0}}@-moz-keyframes b074K{0%{height:3em}100%{height:0}}@keyframes b074K{0%{height:3em}100%{height:0}}.VuR5I{position:absolute;left:50%;bottom:0;z-index:3;-webkit-transform:translateX(-50%);-moz-transform:translateX(-50%);-ms-transform:translateX(-50%);transform:translateX(-50%);display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;color:#fff;width:auto;height:auto;background:var(--betPartBorder) top center/contain no-repeat,var(--betPartBg);border-radius:.25em .25em 0 0}.K9_fH{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;width:38.25em;height:8em;padding:1em}.K9_fH ._6kCCd,.K9_fH .xvU0Z,.K9_fH .LR7AQ{height:2.75em}.gQnoZ{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-flex:0;-webkit-flex:0 0 50%;-moz-box-flex:0;flex:0 0 50%;margin:0;-webkit-flex-wrap:wrap;flex-wrap:wrap}.mJb5i{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-flex:0;-webkit-flex:0 0 50%;-moz-box-flex:0;flex:0 0 50%;overflow:hidden}.B94ix{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;justify-content:space-between;-webkit-box-flex:0;-webkit-flex:0 0 36.25em;-moz-box-flex:0;flex:0 0 36.25em;gap:.5em}.K9_fH.QE6ux .B94ix{-webkit-transform:translateX(-webkit-calc(-50% - 0.5em));-moz-transform:translateX(-moz-calc(-50% - 0.5em));-ms-transform:translateX(calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}.K9_fH.j_Vu9 .B94ix{-webkit-transform:translateX(0);-moz-transform:translateX(0);-ms-transform:translateX(0);transform:translateX(0)}.r911z.QE6ux .B94ix{-webkit-animation:c6jrF .6s linear forwards;-moz-animation:c6jrF .6s linear forwards;animation:c6jrF .6s linear forwards}.r911z.j_Vu9 .B94ix{animation:c6jrF .6s linear forwards reverse}.w0vIA{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 17.875em 0 auto;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 17.875em 0 auto;height:100%;width:17.875em;margin-left:.5em;overflow:visible;position:relative}.w0vIA .Osst_{height:100%;width:100%}.Kw8cP{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border:0 none;outline:0 none;background:var(--buildBtn) center left/cover no-repeat,-webkit-radial-gradient(49.73% 0%, 100% 100%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);background:var(--buildBtn) center left/cover no-repeat,-moz-radial-gradient(49.73% 0%, 100% 100%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);background:var(--buildBtn) center left/cover no-repeat,radial-gradient(100% 100% at 49.73% 0%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);padding:0;font-size:1em;color:#fff;text-align:center;cursor:pointer;height:100%;width:100%;margin-left:0;border-radius:.5em;text-transform:uppercase;background-blend-mode:luminosity,normal;position:relative;-webkit-transition:-webkit-transform .3s linear;transition:-webkit-transform .3s linear;-moz-transition:transform .3s linear, -moz-transform .3s linear;transition:transform .3s linear;transition:transform .3s linear, -webkit-transform .3s linear, -moz-transform .3s linear}.Kw8cP::before,.Kw8cP::after{position:absolute;top:50%;-webkit-transform:translate(-50%, -50%);-moz-transform:translate(-50%, -50%);-ms-transform:translate(-50%, -50%);transform:translate(-50%, -50%);content:"";display:block;width:.6em;height:.6em;background:var(--buildBtnBolt) center center/100% no-repeat;border-radius:50%;-webkit-filter:drop-shadow(0px 0.5px 0px #da8827);filter:drop-shadow(0px 0.5px 0px #da8827)}.Kw8cP::before{left:.8em}.Kw8cP::after{right:.8em;rotate:90deg}.Kw8cP:active{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);-ms-transform:scale(0.95);transform:scale(0.95)}.izLlO{font:1.5em "RubikBold","IranSans","MardotoBold",sans-serif;letter-spacing:.04em;text-shadow:0 .125em .25em #814f15}.Kw8cP .qRM87{position:absolute;top:.125em;left:.125em;width:-webkit-calc(100% - .25em);width:-moz-calc(100% - .25em);width:calc(100% - .25em);height:-webkit-calc(100% - .25em);height:-moz-calc(100% - .25em);height:calc(100% - .25em);border-radius:inherit;background:var(--buildBtnLines) repeat-x 0 0/26.75em 5.75em;-webkit-animation:UsXXo 15s linear infinite;-moz-animation:UsXXo 15s linear infinite;animation:UsXXo 15s linear infinite}@-webkit-keyframes UsXXo{0%{background-position-x:0}100%{background-position-x:26.75em}}@-moz-keyframes UsXXo{0%{background-position-x:0}100%{background-position-x:26.75em}}@keyframes UsXXo{0%{background-position-x:0}100%{background-position-x:26.75em}}.iVWD1{border:0 none;outline:0 none;background:-webkit-gradient(linear, left top, left bottom, from(#b9ddff), to(#3481c9)),radial-gradient(#68b6ff, #2476c2, #215e98);background:-webkit-linear-gradient(top, #b9ddff, #3481c9),-webkit-radial-gradient(#68b6ff, #2476c2, #215e98);background:-moz-linear-gradient(top, #b9ddff, #3481c9),-moz-radial-gradient(#68b6ff, #2476c2, #215e98);background:linear-gradient(to bottom, #b9ddff, #3481c9),radial-gradient(#68b6ff, #2476c2, #215e98);padding:.125em;font-size:1em;color:#fff;text-align:center;cursor:pointer;height:100%;border-radius:.5em;overflow:hidden;-webkit-transition:-webkit-transform .3s linear;transition:-webkit-transform .3s linear;-moz-transition:transform .3s linear, -moz-transform .3s linear;transition:transform .3s linear;transition:transform .3s linear, -webkit-transform .3s linear, -moz-transform .3s linear;z-index:1}.iVWD1 .xapDh{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;height:100%;width:100%;border-radius:.5em}.iVWD1 .xapDh .CjHfw{text-transform:uppercase;font:1.5em "RubikBold","IranSans","MardotoBold",sans-serif;text-shadow:0 .125em .25em #23598a;margin-bottom:.25em}.iVWD1 .xapDh .CjHfw+div span,.iVWD1 .xapDh .CjHfw+div b{font:1.125em "RubikRegular","IranSans","MardotoRegular",sans-serif}.iVWD1:not(.qEOui) .xapDh{background:var(--cashoutBtn) center center/cover no-repeat}.iVWD1.qEOui .xapDh{background:var(--cashoutBtnFrozen) center center/cover no-repeat}.iVWD1.qEOui .xapDh .CjHfw+div span,.iVWD1.qEOui .xapDh .CjHfw+div b{font:1em "RubikBold","IranSans","MardotoBold",sans-serif;color:#408be6;text-shadow:-0.0625em -0.0625em 0 #fff,.0625em -0.0625em 0 #fff,-0.0625em .0625em 0 #fff,.0625em .0625em 0 #fff}.iVWD1:active{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);-ms-transform:scale(0.95);transform:scale(0.95)}.iVWD1{-webkit-box-flex:0;-webkit-flex:0 0 50%;-moz-box-flex:0;flex:0 0 50%}._6kCCd{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;justify-content:space-between;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 -webkit-calc(100% - .25em) 0 auto;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 calc(100% - .25em) 0 auto;background:var(--betInputBackground) center center/cover no-repeat;padding:.375em;margin:0 0 .5em;width:-webkit-calc(100% - .25em);width:-moz-calc(100% - .25em);width:calc(100% - .25em);-webkit-box-shadow:0 0 .25em -1px #fff inset;box-shadow:0 0 .25em -1px #fff inset;position:relative;border-radius:.5em}.ZoJLB,._6kCCd input{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 100%;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 100%;height:100%;width:100%;border:0 none;outline:0 none;color:#fff;padding:0;font:1em "RubikMedium","IranSans","MardotoMedium",sans-serif;background:rgba(0,0,0,0);text-align:center}.ZoJLB:focus,._6kCCd input:focus{outline:0 none}._6kCCd{-webkit-box-ordinal-group:2;-webkit-order:1;-moz-box-ordinal-group:2;order:1}.dTJmY{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border:rgba(0,0,0,0);outline:0 none;background:var(--quickBtnBackground) center center/cover no-repeat;padding:0;font-size:1em;color:#fff;text-align:center;cursor:pointer;border-radius:.5em;-webkit-transition:-webkit-transform .3s linear;transition:-webkit-transform .3s linear;-moz-transition:transform .3s linear, -moz-transform .3s linear;transition:transform .3s linear;transition:transform .3s linear, -webkit-transform .3s linear, -moz-transform .3s linear}.dTJmY.xvU0Z{text-transform:uppercase}.dTJmY.xvU0Z:last-child{display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:inline-flex}.dTJmY:active{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);-ms-transform:scale(0.95);transform:scale(0.95)}.dTJmY .uguNJ{font-family:"RubikBold","IranSans","MardotoBold",sans-serif;font-size:1em}.dTJmY.xvU0Z{-webkit-box-ordinal-group:3;-webkit-order:2;-moz-box-ordinal-group:3;order:2;-webkit-box-flex:1;-webkit-flex:1 1 -webkit-calc(50% - .25em);-moz-box-flex:1;flex:1 1 calc(50% - .25em)}.dTJmY.LR7AQ{-webkit-box-ordinal-group:4;-webkit-order:3;-moz-box-ordinal-group:4;order:3;-webkit-box-flex:1;-webkit-flex:1 1 -webkit-calc(50% - .25em);-moz-box-flex:1;flex:1 1 calc(50% - .25em);margin-left:.5em}',
        "",
      ]),
        (a.locals = {
          betPartContainer: "VuR5I",
          betPart: "K9_fH",
          betInput: "_6kCCd",
          allInBtn: "xvU0Z",
          doubleBtn: "LR7AQ",
          betPart__inner: "gQnoZ",
          betPart__leftBock: "mJb5i",
          betPart__leftBock_inner: "B94ix",
          showCashout: "QE6ux",
          hideCashout: "j_Vu9",
          animationOn: "r911z",
          betPartAnimation: "c6jrF",
          betCashoutBtnsBlock: "w0vIA",
          betCashoutBtnsBlockInner: "Osst_",
          betBtn: "Kw8cP",
          betBtn_Txt: "izLlO",
          linesBackgroundLayer: "qRM87",
          betBtnLinesAnimation: "UsXXo",
          cashoutBtn: "iVWD1",
          cashoutBtnInner: "xapDh",
          cashoutTxt: "CjHfw",
          frozen: "qEOui",
          betInput__field: "ZoJLB",
          quickBetButton: "dTJmY",
          quickBetText: "uguNJ",
          betPartAnimationMob: "CzYmS",
          betCashoutBtnsAnimationMob: "sWMkQ",
          heightAnimation: "b074K",
        }));
      const s = a;
    },
    7504: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '@-webkit-keyframes vVuev{0%{-webkit-transform:translateX(0);transform:translateX(0)}100%{-webkit-transform:translateX(-webkit-calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}}@-moz-keyframes vVuev{0%{-moz-transform:translateX(0);transform:translateX(0)}100%{-moz-transform:translateX(-moz-calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}}@keyframes vVuev{0%{-webkit-transform:translateX(0);-moz-transform:translateX(0);transform:translateX(0)}100%{-webkit-transform:translateX(-webkit-calc(-50% - 0.5em));-moz-transform:translateX(-moz-calc(-50% - 0.5em));transform:translateX(calc(-50% - 0.5em))}}@-webkit-keyframes B9qxv{from{-webkit-transform:translateY(0);transform:translateY(0)}to{-webkit-transform:translateY(-webkit-calc(-100% - 0.6em));transform:translateY(calc(-100% - 0.6em))}}@-moz-keyframes B9qxv{from{-moz-transform:translateY(0);transform:translateY(0)}to{-moz-transform:translateY(-moz-calc(-100% - 0.6em));transform:translateY(calc(-100% - 0.6em))}}@keyframes B9qxv{from{-webkit-transform:translateY(0);-moz-transform:translateY(0);transform:translateY(0)}to{-webkit-transform:translateY(-webkit-calc(-100% - 0.6em));-moz-transform:translateY(-moz-calc(-100% - 0.6em));transform:translateY(calc(-100% - 0.6em))}}@-webkit-keyframes DiKkf{0%{width:34.0625em}100%{width:22.4375em}}@-moz-keyframes DiKkf{0%{width:34.0625em}100%{width:22.4375em}}@keyframes DiKkf{0%{width:34.0625em}100%{width:22.4375em}}@-webkit-keyframes Z8mYb{0%{height:3em}100%{height:0}}@-moz-keyframes Z8mYb{0%{height:3em}100%{height:0}}@keyframes Z8mYb{0%{height:3em}100%{height:0}}.df2us{position:fixed;left:0;bottom:0;z-index:3;-webkit-transform:translateX(0);-moz-transform:translateX(0);-ms-transform:translateX(0);transform:translateX(0);display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;color:#fff;width:100%;height:auto;background:var(--betPartBorder) top center/contain no-repeat,var(--betPartBg)}.Rn1q6{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-flex-wrap:wrap;flex-wrap:wrap;width:100%;height:auto;padding:.1875em .5em .5em}.Rn1q6 .IsN5Z,.Rn1q6 .V7_kn,.Rn1q6 .un4K2{height:2.5em}.Rn1q6{position:relative}.fl5ur{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-flex:1;-webkit-flex:1 1 100%;-moz-box-flex:1;flex:1 1 100%;margin:0 0 .5em;position:absolute;top:0;left:0}.BIxYo{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-flex:1;-webkit-flex:1 1 100%;-moz-box-flex:1;flex:1 1 100%;overflow:hidden;height:auto}.pO3v4{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;justify-content:space-between;-webkit-box-flex:0;-webkit-flex:0 0 100%;-moz-box-flex:0;flex:0 0 100%;gap:.5em;position:relative;margin-top:.5em}.Rn1q6.gAWmU .pO3v4{height:0}.Rn1q6.rfaNl .pO3v4{height:3em}.IsN5Z{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;justify-content:space-between;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 10.375em 0 auto;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 10.375em 0 auto;background:var(--betInputBackground) center center/cover no-repeat;padding:.375em;margin:0 .5em;width:10.375em;-webkit-box-shadow:0 0 .25em -1px #fff inset;box-shadow:0 0 .25em -1px #fff inset;position:relative;border-radius:.5em}.Oarr4,.IsN5Z input{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 100%;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 100%;height:100%;width:100%;border:0 none;outline:0 none;color:#fff;padding:0;font:.875em "RubikMedium","IranSans","MardotoMedium",sans-serif;background:rgba(0,0,0,0);text-align:center}.Oarr4:focus,.IsN5Z input:focus{outline:0 none}.GISE4{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border:rgba(0,0,0,0);outline:0 none;background:var(--quickBtnBackground) center center/cover no-repeat;padding:0;font-size:1em;color:#fff;text-align:center;cursor:pointer;border-radius:.5em;-webkit-transition:-webkit-transform .3s linear;transition:-webkit-transform .3s linear;-moz-transition:transform .3s linear, -moz-transform .3s linear;transition:transform .3s linear;transition:transform .3s linear, -webkit-transform .3s linear, -moz-transform .3s linear}.GISE4.V7_kn{text-transform:uppercase}.GISE4.V7_kn:last-child{display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:inline-flex}.GISE4:active{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);-ms-transform:scale(0.95);transform:scale(0.95)}.GISE4 .vwc9L{font-family:"RubikBold","IranSans","MardotoBold",sans-serif;font-size:.875em}.GISE4.V7_kn,.GISE4.un4K2{width:5.5em}.xeNdr{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 100% 0 auto;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 100% 0 auto;height:3em;width:100%;margin-left:0;overflow:visible;position:relative}.IiTYu{position:absolute;right:0;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;justify-content:space-between;width:33.6375em;height:3em;gap:.5em}.Rn1q6.gAWmU .IiTYu{width:22.4375em}.Rn1q6.rfaNl .IiTYu{width:34.0625em}.KhBsq{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border:0 none;outline:0 none;background:var(--buildBtn) center left/cover no-repeat,-webkit-radial-gradient(49.73% 0%, 100% 100%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);background:var(--buildBtn) center left/cover no-repeat,-moz-radial-gradient(49.73% 0%, 100% 100%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);background:var(--buildBtn) center left/cover no-repeat,radial-gradient(100% 100% at 49.73% 0%, #ffcc49 0%, #ffc60d 35.59%, #f2b034 65.52%);padding:0;font-size:1em;color:#fff;text-align:center;cursor:pointer;height:100%;width:auto;margin-left:0;border-radius:.5em;text-transform:uppercase;background-blend-mode:luminosity,normal;position:relative;-webkit-transition:-webkit-transform .3s linear;transition:-webkit-transform .3s linear;-moz-transition:transform .3s linear, -moz-transform .3s linear;transition:transform .3s linear;transition:transform .3s linear, -webkit-transform .3s linear, -moz-transform .3s linear}.KhBsq::before,.KhBsq::after{position:absolute;top:50%;-webkit-transform:translate(-50%, -50%);-moz-transform:translate(-50%, -50%);-ms-transform:translate(-50%, -50%);transform:translate(-50%, -50%);content:"";display:block;width:.6em;height:.6em;background:var(--buildBtnBolt) center center/100% no-repeat;border-radius:50%;-webkit-filter:drop-shadow(0px 0.5px 0px #da8827);filter:drop-shadow(0px 0.5px 0px #da8827)}.KhBsq::before{left:.8em}.KhBsq::after{right:.8em;rotate:90deg}.KhBsq:active{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);-ms-transform:scale(0.95);transform:scale(0.95)}.bQnft{font:1em "RubikBold","IranSans","MardotoBold",sans-serif;letter-spacing:.04em;text-shadow:0 .125em .25em #814f15}.KhBsq{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box:1;-moz-box:1;-webkit-flex:1 1 auto;-webkit-box-flex:1;-moz-box-flex:1;flex:1 1 auto}.KhBsq .pdqnb{position:absolute;top:.125em;left:.125em;width:-webkit-calc(100% - .25em);width:-moz-calc(100% - .25em);width:calc(100% - .25em);height:-webkit-calc(100% - .25em);height:-moz-calc(100% - .25em);height:calc(100% - .25em);border-radius:inherit;background:var(--buildBtnLines) repeat-x 0 0/43.828125em 2.75em;-webkit-animation:Zf6_7 30s linear infinite;-moz-animation:Zf6_7 30s linear infinite;animation:Zf6_7 30s linear infinite}@-webkit-keyframes Zf6_7{0%{background-position-x:0}100%{background-position-x:43.828125em}}@-moz-keyframes Zf6_7{0%{background-position-x:0}100%{background-position-x:43.828125em}}@keyframes Zf6_7{0%{background-position-x:0}100%{background-position-x:43.828125em}}[data-theme=winter] .KhBsq ::after{content:"";position:absolute;top:-0.35em;left:0;width:100%;height:2em;background:var(--buildSnow) no-repeat 0 0/100% 100%}[data-theme=winter] .KhBsq.xnZY6 ::after{height:1.5em;background:var(--halfBuildSnow) no-repeat 0 0/100% 100%}.o23Zw{border:0 none;outline:0 none;background:-webkit-gradient(linear, left top, left bottom, from(#b9ddff), to(#3481c9)),radial-gradient(#68b6ff, #2476c2, #215e98);background:-webkit-linear-gradient(top, #b9ddff, #3481c9),-webkit-radial-gradient(#68b6ff, #2476c2, #215e98);background:-moz-linear-gradient(top, #b9ddff, #3481c9),-moz-radial-gradient(#68b6ff, #2476c2, #215e98);background:linear-gradient(to bottom, #b9ddff, #3481c9),radial-gradient(#68b6ff, #2476c2, #215e98);padding:.125em;font-size:1em;color:#fff;text-align:center;cursor:pointer;height:3em;border-radius:.5em;overflow:hidden;-webkit-transition:-webkit-transform .3s linear;transition:-webkit-transform .3s linear;-moz-transition:transform .3s linear, -moz-transform .3s linear;transition:transform .3s linear;transition:transform .3s linear, -webkit-transform .3s linear, -moz-transform .3s linear;z-index:1}.o23Zw .jkabZ{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;height:100%;width:100%;border-radius:.5em}.o23Zw .jkabZ .j4oa1{text-transform:uppercase;font:.875em "RubikBold","IranSans","MardotoBold",sans-serif;text-shadow:0 .125em .25em #23598a;margin-bottom:.125em}.o23Zw .jkabZ .j4oa1+div span,.o23Zw .jkabZ .j4oa1+div b{font:1em "RubikRegular","IranSans","MardotoRegular",sans-serif}.o23Zw:not(.FsujJ) .jkabZ{background:var(--cashoutBtn) center center/cover no-repeat}.o23Zw.FsujJ .jkabZ{background:var(--cashoutBtnFrozen) center center/cover no-repeat}.o23Zw.FsujJ .jkabZ .j4oa1+div span,.o23Zw.FsujJ .jkabZ .j4oa1+div b{font:.875em "RubikBold","IranSans","MardotoBold",sans-serif;color:#408be6;text-shadow:-0.0625em -0.0625em 0 #fff,.0625em -0.0625em 0 #fff,-0.0625em .0625em 0 #fff,.0625em .0625em 0 #fff}.o23Zw:active{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);-ms-transform:scale(0.95);transform:scale(0.95)}.o23Zw{-webkit-box:0;-moz-box:0;-webkit-flex:0 0 11.1em;-webkit-box-flex:0;-moz-box-flex:0;flex:0 0 11.1em;width:11.1em}[data-theme=winter] .o23Zw ::after{content:"";position:absolute;top:-0.25em;left:0;width:2.875em;height:1.25em;background:var(--cashoutSnow) no-repeat 0 0/100% 100%}.KaVgt.gAWmU .pO3v4{-webkit-animation:Z8mYb .6s linear forwards;-moz-animation:Z8mYb .6s linear forwards;animation:Z8mYb .6s linear forwards}.KaVgt.gAWmU .pO3v4 .fl5ur{-webkit-animation:B9qxv .6s linear forwards;-moz-animation:B9qxv .6s linear forwards;animation:B9qxv .6s linear forwards}.KaVgt.gAWmU .IiTYu{-webkit-animation:DiKkf .6s linear forwards;-moz-animation:DiKkf .6s linear forwards;animation:DiKkf .6s linear forwards}.KaVgt.rfaNl .pO3v4{animation:Z8mYb .6s linear forwards reverse}.KaVgt.rfaNl .pO3v4 .fl5ur{animation:B9qxv .6s linear forwards reverse}.KaVgt.rfaNl .IiTYu{animation:DiKkf .6s linear forwards reverse}',
        "",
      ]),
        (a.locals = {
          betPartContainer: "df2us",
          betPart: "Rn1q6",
          betInput: "IsN5Z",
          allInBtn: "V7_kn",
          doubleBtn: "un4K2",
          betPart__inner: "fl5ur",
          betPart__leftBock: "BIxYo",
          betPart__leftBock_inner: "pO3v4",
          showCashout: "gAWmU",
          hideCashout: "rfaNl",
          betInput__field: "Oarr4",
          quickBetButton: "GISE4",
          quickBetText: "vwc9L",
          betCashoutBtnsBlock: "xeNdr",
          betCashoutBtnsBlockInner: "IiTYu",
          betBtn: "KhBsq",
          betBtn_Txt: "bQnft",
          linesBackgroundLayer: "pdqnb",
          betBtnLinesAnimation: "Zf6_7",
          halfButton: "xnZY6",
          cashoutBtn: "o23Zw",
          cashoutBtnInner: "jkabZ",
          cashoutTxt: "j4oa1",
          frozen: "FsujJ",
          animationOn: "KaVgt",
          heightAnimation: "Z8mYb",
          betPartAnimationMob: "B9qxv",
          betCashoutBtnsAnimationMob: "DiKkf",
          betPartAnimation: "vVuev",
        }));
      const s = a;
    },
    7095: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '@-webkit-keyframes DnWca{0%{-webkit-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}25%{-webkit-transform:translate(-50%, -50%) scale(1.1);transform:translate(-50%, -50%) scale(1.1)}50%{-webkit-transform:translate(-50%, -50%) scale(0.94);transform:translate(-50%, -50%) scale(0.94)}75%{-webkit-transform:translate(-50%, -50%) scale(1.02);transform:translate(-50%, -50%) scale(1.02)}100%{-webkit-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}}@-moz-keyframes DnWca{0%{-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}25%{-moz-transform:translate(-50%, -50%) scale(1.1);transform:translate(-50%, -50%) scale(1.1)}50%{-moz-transform:translate(-50%, -50%) scale(0.94);transform:translate(-50%, -50%) scale(0.94)}75%{-moz-transform:translate(-50%, -50%) scale(1.02);transform:translate(-50%, -50%) scale(1.02)}100%{-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}}@keyframes DnWca{0%{-webkit-transform:translate(-50%, -50%) scale(0);-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}25%{-webkit-transform:translate(-50%, -50%) scale(1.1);-moz-transform:translate(-50%, -50%) scale(1.1);transform:translate(-50%, -50%) scale(1.1)}50%{-webkit-transform:translate(-50%, -50%) scale(0.94);-moz-transform:translate(-50%, -50%) scale(0.94);transform:translate(-50%, -50%) scale(0.94)}75%{-webkit-transform:translate(-50%, -50%) scale(1.02);-moz-transform:translate(-50%, -50%) scale(1.02);transform:translate(-50%, -50%) scale(1.02)}100%{-webkit-transform:translate(-50%, -50%) scale(1);-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}}@-webkit-keyframes gFWTB{0%{-webkit-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}25%{-webkit-transform:translate(-50%, -50%) scale(1.25);transform:translate(-50%, -50%) scale(1.25)}100%{-webkit-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}}@-moz-keyframes gFWTB{0%{-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}25%{-moz-transform:translate(-50%, -50%) scale(1.25);transform:translate(-50%, -50%) scale(1.25)}100%{-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}}@keyframes gFWTB{0%{-webkit-transform:translate(-50%, -50%) scale(1);-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}25%{-webkit-transform:translate(-50%, -50%) scale(1.25);-moz-transform:translate(-50%, -50%) scale(1.25);transform:translate(-50%, -50%) scale(1.25)}100%{-webkit-transform:translate(-50%, -50%) scale(0);-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}}@-webkit-keyframes LbKDy{0%,20%{-webkit-transform:scale(0);transform:scale(0)}40%{-webkit-transform:scale(1.1);transform:scale(1.1)}60%{-webkit-transform:scale(0.95);transform:scale(0.95)}80%{-webkit-transform:scale(1.02);transform:scale(1.02)}100%{-webkit-transform:scale(1);transform:scale(1)}}@-moz-keyframes LbKDy{0%,20%{-moz-transform:scale(0);transform:scale(0)}40%{-moz-transform:scale(1.1);transform:scale(1.1)}60%{-moz-transform:scale(0.95);transform:scale(0.95)}80%{-moz-transform:scale(1.02);transform:scale(1.02)}100%{-moz-transform:scale(1);transform:scale(1)}}@keyframes LbKDy{0%,20%{-webkit-transform:scale(0);-moz-transform:scale(0);transform:scale(0)}40%{-webkit-transform:scale(1.1);-moz-transform:scale(1.1);transform:scale(1.1)}60%{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);transform:scale(0.95)}80%{-webkit-transform:scale(1.02);-moz-transform:scale(1.02);transform:scale(1.02)}100%{-webkit-transform:scale(1);-moz-transform:scale(1);transform:scale(1)}}.XvZGH{position:fixed;top:30em;left:50%;z-index:15;-webkit-transform:translate(-50%, -50%) scale(1);-moz-transform:translate(-50%, -50%) scale(1);-ms-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1);display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-pack:end;-webkit-justify-content:flex-end;-moz-box-pack:end;justify-content:flex-end;text-align:center;color:#fff;border-radius:1em;width:42em;height:26.375em;padding:12em 3.75em 3.75em;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;border:1px solid #fbbb3b;background:var(--bigWinPopupBG) no-repeat center 10.3em/42em 8em,-webkit-radial-gradient(50% 0%, 100% 100%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);background:var(--bigWinPopupBG) no-repeat center 10.3em/42em 8em,-moz-radial-gradient(50% 0%, 100% 100%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);background:var(--bigWinPopupBG) no-repeat center 10.3em/42em 8em,radial-gradient(100% 100% at 50% 0%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);-webkit-animation:DnWca .76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,gFWTB .4s cubic-bezier(0.36, -0.01, 0.42, 1.01) 1.5s forwards;-moz-animation:DnWca .76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,gFWTB .4s cubic-bezier(0.36, -0.01, 0.42, 1.01) 1.5s forwards;animation:DnWca .76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,gFWTB .4s cubic-bezier(0.36, -0.01, 0.42, 1.01) 1.5s forwards}.muPEn{position:absolute;top:-7.6875em;width:35.375em;height:15.375em;background:var(--bigWinBg) no-repeat center center/contain}.UVj0Q{position:absolute;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:35.375em;height:15.375em;background:var(--bigWinPopupSprite) no-repeat 0 0/389.125em 46.125em;-webkit-animation:Izdjx .5s steps(11) infinite,mrs2U 1.5s steps(3) infinite;-moz-animation:Izdjx .5s steps(11) infinite,mrs2U 1.5s steps(3) infinite;animation:Izdjx .5s steps(11) infinite,mrs2U 1.5s steps(3) infinite}@-webkit-keyframes Izdjx{from{background-position-x:0}to{background-position-x:-389.125em}}@-moz-keyframes Izdjx{from{background-position-x:0}to{background-position-x:-389.125em}}@keyframes Izdjx{from{background-position-x:0}to{background-position-x:-389.125em}}@-webkit-keyframes mrs2U{from{background-position-y:0}to{background-position-y:-46.125em}}@-moz-keyframes mrs2U{from{background-position-y:0}to{background-position-y:-46.125em}}@keyframes mrs2U{from{background-position-y:0}to{background-position-y:-46.125em}}.I9F91{display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:inline-flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:end;-webkit-justify-content:flex-end;-moz-box-pack:end;justify-content:flex-end}.I9F91 .aQbcu{margin-bottom:.75em;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;-webkit-animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);-moz-animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01)}.I9F91 .aQbcu span{font:1.5em "RubikRegular","IranSans","MardotoRegular",sans-serif}.I9F91 .BajYV{text-transform:uppercase;margin-bottom:.75em;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;-webkit-animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);-moz-animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01)}.I9F91 .BajYV span{font:2.5em "RubikBold","IranSans","MardotoBold",sans-serif}.I9F91 .Tgf9Q{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:relative;text-transform:uppercase;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;-webkit-animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);-moz-animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);animation:LbKDy .76s cubic-bezier(0.36, -0.01, 0.42, 1.01)}.I9F91 .Tgf9Q span,.I9F91 .Tgf9Q b{font:4em "RubikMedium","IranSans","MardotoMedium",sans-serif;letter-spacing:.64px}.I9F91 .Tgf9Q span{-webkit-margin-end:.12em;-moz-margin-end:.12em;margin-inline-end:.12em}.I9F91 .Tgf9Q b{padding:0}',
        "",
      ]),
        (a.locals = {
          container: "XvZGH",
          winPopup: "DnWca",
          winPopupFade: "gFWTB",
          imageBox: "muPEn",
          imageBox__sprite: "UVj0Q",
          animatedPosX: "Izdjx",
          animatedPosY: "mrs2U",
          popupInner: "I9F91",
          title: "aQbcu",
          textScaleUp: "LbKDy",
          title__sm: "BajYV",
          winAmount: "Tgf9Q",
        }));
      const s = a;
    },
    9887: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '@-webkit-keyframes FK4Bp{0%{-webkit-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}25%{-webkit-transform:translate(-50%, -50%) scale(1.1);transform:translate(-50%, -50%) scale(1.1)}50%{-webkit-transform:translate(-50%, -50%) scale(0.94);transform:translate(-50%, -50%) scale(0.94)}75%{-webkit-transform:translate(-50%, -50%) scale(1.02);transform:translate(-50%, -50%) scale(1.02)}100%{-webkit-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}}@-moz-keyframes FK4Bp{0%{-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}25%{-moz-transform:translate(-50%, -50%) scale(1.1);transform:translate(-50%, -50%) scale(1.1)}50%{-moz-transform:translate(-50%, -50%) scale(0.94);transform:translate(-50%, -50%) scale(0.94)}75%{-moz-transform:translate(-50%, -50%) scale(1.02);transform:translate(-50%, -50%) scale(1.02)}100%{-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}}@keyframes FK4Bp{0%{-webkit-transform:translate(-50%, -50%) scale(0);-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}25%{-webkit-transform:translate(-50%, -50%) scale(1.1);-moz-transform:translate(-50%, -50%) scale(1.1);transform:translate(-50%, -50%) scale(1.1)}50%{-webkit-transform:translate(-50%, -50%) scale(0.94);-moz-transform:translate(-50%, -50%) scale(0.94);transform:translate(-50%, -50%) scale(0.94)}75%{-webkit-transform:translate(-50%, -50%) scale(1.02);-moz-transform:translate(-50%, -50%) scale(1.02);transform:translate(-50%, -50%) scale(1.02)}100%{-webkit-transform:translate(-50%, -50%) scale(1);-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}}@-webkit-keyframes OSg_8{0%{-webkit-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}25%{-webkit-transform:translate(-50%, -50%) scale(1.25);transform:translate(-50%, -50%) scale(1.25)}100%{-webkit-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}}@-moz-keyframes OSg_8{0%{-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}25%{-moz-transform:translate(-50%, -50%) scale(1.25);transform:translate(-50%, -50%) scale(1.25)}100%{-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}}@keyframes OSg_8{0%{-webkit-transform:translate(-50%, -50%) scale(1);-moz-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1)}25%{-webkit-transform:translate(-50%, -50%) scale(1.25);-moz-transform:translate(-50%, -50%) scale(1.25);transform:translate(-50%, -50%) scale(1.25)}100%{-webkit-transform:translate(-50%, -50%) scale(0);-moz-transform:translate(-50%, -50%) scale(0);transform:translate(-50%, -50%) scale(0)}}@-webkit-keyframes vDC1S{0%,20%{-webkit-transform:scale(0);transform:scale(0)}40%{-webkit-transform:scale(1.1);transform:scale(1.1)}60%{-webkit-transform:scale(0.95);transform:scale(0.95)}80%{-webkit-transform:scale(1.02);transform:scale(1.02)}100%{-webkit-transform:scale(1);transform:scale(1)}}@-moz-keyframes vDC1S{0%,20%{-moz-transform:scale(0);transform:scale(0)}40%{-moz-transform:scale(1.1);transform:scale(1.1)}60%{-moz-transform:scale(0.95);transform:scale(0.95)}80%{-moz-transform:scale(1.02);transform:scale(1.02)}100%{-moz-transform:scale(1);transform:scale(1)}}@keyframes vDC1S{0%,20%{-webkit-transform:scale(0);-moz-transform:scale(0);transform:scale(0)}40%{-webkit-transform:scale(1.1);-moz-transform:scale(1.1);transform:scale(1.1)}60%{-webkit-transform:scale(0.95);-moz-transform:scale(0.95);transform:scale(0.95)}80%{-webkit-transform:scale(1.02);-moz-transform:scale(1.02);transform:scale(1.02)}100%{-webkit-transform:scale(1);-moz-transform:scale(1);transform:scale(1)}}.AirBt{position:fixed;top:50%;left:50%;z-index:15;-webkit-transform:translate(-50%, -50%) scale(1);-moz-transform:translate(-50%, -50%) scale(1);-ms-transform:translate(-50%, -50%) scale(1);transform:translate(-50%, -50%) scale(1);display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-pack:end;-webkit-justify-content:flex-end;-moz-box-pack:end;justify-content:flex-end;text-align:center;color:#fff;border-radius:1em;width:21.375em;height:15.625em;padding:6em 2.625em 2.625em;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;border:1px solid #fbbb3b;background:var(--bigWinPopupBG) no-repeat center 5.9em/21.375em 5.25em,-webkit-radial-gradient(50% 0%, 100% 100%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);background:var(--bigWinPopupBG) no-repeat center 5.9em/21.375em 5.25em,-moz-radial-gradient(50% 0%, 100% 100%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);background:var(--bigWinPopupBG) no-repeat center 5.9em/21.375em 5.25em,radial-gradient(100% 100% at 50% 0%, #5f4a3a 0%, #2b211a 52.6%, #000 100%);-webkit-animation:FK4Bp .76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,OSg_8 .4s cubic-bezier(0.36, -0.01, 0.42, 1.01) 1.5s forwards;-moz-animation:FK4Bp .76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,OSg_8 .4s cubic-bezier(0.36, -0.01, 0.42, 1.01) 1.5s forwards;animation:FK4Bp .76s cubic-bezier(0.36, -0.01, 0.42, 1.01) forwards,OSg_8 .4s cubic-bezier(0.36, -0.01, 0.42, 1.01) 1.5s forwards}.nqleE{position:absolute;top:-4.71em;width:17.375em;height:9.4375em;background:var(--bigWinBg) no-repeat center center/contain}.m4OPr{position:absolute;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:17.375em;height:9.4375em;background:var(--bigWinPopupSprite) no-repeat 0 0/191.125em 28.3125em;-webkit-animation:Ksyx2 .5s steps(11) infinite,OA8wq 1.5s steps(3) infinite;-moz-animation:Ksyx2 .5s steps(11) infinite,OA8wq 1.5s steps(3) infinite;animation:Ksyx2 .5s steps(11) infinite,OA8wq 1.5s steps(3) infinite}@-webkit-keyframes Ksyx2{from{background-position-x:0}to{background-position-x:-191.125em}}@-moz-keyframes Ksyx2{from{background-position-x:0}to{background-position-x:-191.125em}}@keyframes Ksyx2{from{background-position-x:0}to{background-position-x:-191.125em}}@-webkit-keyframes OA8wq{from{background-position-y:0}to{background-position-y:-28.3125em}}@-moz-keyframes OA8wq{from{background-position-y:0}to{background-position-y:-28.3125em}}@keyframes OA8wq{from{background-position-y:0}to{background-position-y:-28.3125em}}.kxKlI{display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:inline-flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:end;-webkit-justify-content:flex-end;-moz-box-pack:end;justify-content:flex-end}.kxKlI .VPSYk{margin-bottom:.5em;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;-webkit-animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);-moz-animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01)}.kxKlI .VPSYk span{font:.875em "RubikRegular","IranSans","MardotoRegular",sans-serif}.kxKlI .Ggau4{text-transform:uppercase;margin-bottom:.5em;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;-webkit-animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);-moz-animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01)}.kxKlI .Ggau4 span{font:1.5em "RubikBold","IranSans","MardotoBold",sans-serif}.kxKlI .xxQXG{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:relative;text-transform:uppercase;-webkit-transform-origin:center;-moz-transform-origin:center;-ms-transform-origin:center;transform-origin:center;-webkit-animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);-moz-animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01);animation:vDC1S .76s cubic-bezier(0.36, -0.01, 0.42, 1.01)}.kxKlI .xxQXG span,.kxKlI .xxQXG b{font:2em "RubikMedium","IranSans","MardotoMedium",sans-serif;letter-spacing:.64px}.kxKlI .xxQXG span{-webkit-margin-end:.12em;-moz-margin-end:.12em;margin-inline-end:.12em}.kxKlI .xxQXG b{padding:0}',
        "",
      ]),
        (a.locals = {
          container: "AirBt",
          winPopup: "FK4Bp",
          winPopupFade: "OSg_8",
          imageBox: "nqleE",
          imageBox__sprite: "m4OPr",
          animatedPosX: "Ksyx2",
          animatedPosY: "OA8wq",
          popupInner: "kxKlI",
          title: "VPSYk",
          textScaleUp: "vDC1S",
          title__sm: "Ggau4",
          winAmount: "xxQXG",
        }));
      const s = a;
    },
    4680: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".racZU{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:absolute;top:1em;right:1em}.g477P{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:2em;height:2em;border-radius:50%;border:0 none;outline:0 none;background:-webkit-gradient(linear, left top, left bottom, from(#fff), to(#0086b0));background:-webkit-linear-gradient(top, #fff 0%, #0086b0 100%);background:-moz-linear-gradient(top, #fff 0%, #0086b0 100%);background:linear-gradient(180deg, #fff 0%, #0086b0 100%);padding:1px;font-size:1em;color:#fff;text-align:center;cursor:pointer}.N5pgx{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border-radius:50%;background:-webkit-radial-gradient(50% 0%, 100% 100%, #92d0de 11.46%, #0086b0 100%);background:-moz-radial-gradient(50% 0%, 100% 100%, #92d0de 11.46%, #0086b0 100%);background:radial-gradient(100% 100% at 50% 0%, #92d0de 11.46%, #0086b0 100%);padding:.35em}",
        "",
      ]),
        (a.locals = {
          iconsToggleBox: "racZU",
          iconsToggleBoxButton: "g477P",
          buttonInner: "N5pgx",
        }));
      const s = a;
    },
    66: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".PBcEF{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;position:absolute;top:1em;right:.875em}.bkD3_{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:1.75em;height:1.75em;border-radius:50%;border:0 none;outline:0 none;background:-webkit-gradient(linear, left top, left bottom, from(#fff), to(#0086b0));background:-webkit-linear-gradient(top, #fff 0%, #0086b0 100%);background:-moz-linear-gradient(top, #fff 0%, #0086b0 100%);background:linear-gradient(180deg, #fff 0%, #0086b0 100%);padding:1px;font-size:1em;color:#fff;text-align:center;cursor:pointer;margin:0 .125em .25em .125em}.GIyFD{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border-radius:50%;background:-webkit-radial-gradient(50% 0%, 100% 100%, #92d0de 11.46%, #0086b0 100%);background:-moz-radial-gradient(50% 0%, 100% 100%, #92d0de 11.46%, #0086b0 100%);background:radial-gradient(100% 100% at 50% 0%, #92d0de 11.46%, #0086b0 100%);padding:.125em}.T1HR7{display:none;background:rgba(0,0,0,.4);border-radius:1em;padding:.125em}.PBcEF.jXLH0 .T1HR7{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:cneter;-webkit-align-items:cneter;-moz-box-align:cneter;align-items:cneter}.nv3d4 button{width:1.75em;height:1.75em;background:hsla(0,0%,100%,.24);border-radius:50%;font-size:1em;border:none;padding:.25em}.nv3d4 button svg{fill:#fff}.nv3d4:not(:last-of-type){margin-bottom:.5em}.qWlNj{position:absolute;top:1em;left:1em;margin:0}",
        "",
      ]),
        (a.locals = {
          iconsToggleBox: "PBcEF",
          iconsToggleBoxButton: "bkD3_",
          buttonInner: "GIyFD",
          iconsToggleBoxInner: "T1HR7",
          open: "jXLH0",
          iconsItem: "nv3d4",
          chatBox: "qWlNj",
        }));
      const s = a;
    },
    6199: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.j_UeZ{position:absolute;top:0;left:0;z-index:18;height:100%;width:100%}.vPKXH{color:#fff;text-transform:uppercase;font:1.5em/1.25em "RubikBold","IranSans","MardotoBold",sans-serif;width:100%;margin-bottom:.375em}.FFJy8{font:1.125em/1.25em "RubikRegular","IranSans","MardotoRegular",sans-serif;color:hsla(0,0%,100%,.7);width:100%}._PucL{position:fixed;top:0;left:0;bottom:0;z-index:1;height:100%;width:100%;background:rgba(0,0,0,.8)}.Qthei{position:absolute;top:1em;right:1em;z-index:3;border:0 none;outline:0 none;background:rgba(0,0,0,0);padding:0;font-size:1em;color:#fff;text-align:center;cursor:pointer;width:1.875em;height:1.875em}.bbqWU{position:relative;z-index:2;width:67.5em;height:100%}.JyQD_{position:absolute;top:0;left:11.25em}.gZ_90{position:absolute;top:2em;left:14em;width:17.5em;height:18.875em;background:var(--boardItem) no-repeat 0 0/100% 100%}.IZtSr{position:absolute;top:18.5em;left:9em;width:5.125em;height:3.875em;background:var(--boardItemArrow) no-repeat 0 0/100% 100%}.lIO4U{position:absolute;top:24em;left:0;width:18em}.fivI4{position:absolute;top:12.5em;left:48em}.m85CS{position:absolute;top:5.5em;left:14em;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column}.Kjbty{text-transform:capitalize;padding-bottom:.75em;text-align:center;color:#fff}.Kjbty span{font:.9375em "RubikRegular","IranSans","MardotoRegular",sans-serif}.wQE6o{width:3.625em;height:13em;background:var(--resultRow) no-repeat 0 0/100% 100%}.TG69M{position:absolute;top:6.5em;left:3.5em;width:8.875em;height:5.75em;background:var(--resultRowArrow) no-repeat 0 0/100% 100%}.sq54x{position:absolute;top:0;left:0;width:16.375em;text-align:start}',
        "",
      ]),
        (a.locals = {
          introPopup: "j_UeZ",
          introPopup__title: "vPKXH",
          introPopup__text: "FFJy8",
          introPopup__backdrop: "_PucL",
          introPopup__close: "Qthei",
          introPopup__content: "bbqWU",
          introPopup__boardItem: "JyQD_",
          introPopup__boardItem_image: "gZ_90",
          introPopup__boardItem_arrow: "IZtSr",
          introPopup__boardItem_textBlock: "lIO4U",
          introPopup__resultRow: "fivI4",
          introPopup__resultRow_main: "m85CS",
          introPopup__resultRow_title: "Kjbty",
          introPopup__resultRow_image: "wQE6o",
          introPopup__resultRow_arrow: "TG69M",
          introPopup__resultRow_textBlock: "sq54x",
        }));
      const s = a;
    },
    7327: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.RljG5{position:absolute;top:0;left:0;z-index:18;height:100%;width:100%}.yRMmr{color:#fff;text-transform:uppercase;font:1.125em/1.25em "RubikBold","IranSans","MardotoBold",sans-serif;width:100%;margin-bottom:.375em}.TPjj8{font:0.875em/1.25em "RubikRegular","IranSans","MardotoRegular",sans-serif;color:hsla(0,0%,100%,.7);width:100%}.k6o8y{position:fixed;top:0;left:0;bottom:0;z-index:1;height:100%;width:100%;background:rgba(0,0,0,.8)}.Qdafw{position:absolute;top:.75em;right:1em;z-index:3;border:0 none;outline:0 none;background:rgba(0,0,0,0);padding:0;font-size:1em;color:#fff;text-align:center;cursor:pointer;width:1.75em;height:1.75em}.WIWq5{position:relative;z-index:2;width:100%;height:100%}._MDcx{position:absolute;top:5.5em;left:3.25em}.YrHvX{position:absolute;top:0;left:4em;width:10.25em;height:12.75em;background:var(--boardItem) no-repeat 0 0/100% 100%}.RuhZz{position:absolute;top:14em;left:1em;width:3.5em;height:3.75em;background:var(--boardItemArrow) no-repeat 0 0/100% 100%}.mkhUr{position:absolute;top:18.5em;left:0;width:12.375em}.B_tFD{position:absolute;top:3.25em;left:8em}.ZuFGU{position:absolute;top:10.125em;left:11em;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column}._had1{text-transform:capitalize;padding-bottom:.75em;text-align:center;color:#fff}._had1 span{font:.9375em "RubikRegular","IranSans","MardotoRegular",sans-serif}.URtta{width:3.375em;height:10.25em;background:var(--resultRow) no-repeat 0 0/100% 100%}.tyKRP{position:absolute;top:4.5em;left:12.5em;width:1.75em;height:4.375em;background:var(--resultRowArrow) no-repeat 0 0/100% 100%}.FoBFC{position:absolute;top:0;left:0;width:12.5em;text-align:end}',
        "",
      ]),
        (a.locals = {
          introPopup: "RljG5",
          introPopup__title: "yRMmr",
          introPopup__text: "TPjj8",
          introPopup__backdrop: "k6o8y",
          introPopup__close: "Qdafw",
          introPopup__content: "WIWq5",
          introPopup__boardItem: "_MDcx",
          introPopup__boardItem_image: "YrHvX",
          introPopup__boardItem_arrow: "RuhZz",
          introPopup__boardItem_textBlock: "mkhUr",
          introPopup__resultRow: "B_tFD",
          introPopup__resultRow_main: "ZuFGU",
          introPopup__resultRow_title: "_had1",
          introPopup__resultRow_image: "URtta",
          introPopup__resultRow_arrow: "tyKRP",
          introPopup__resultRow_textBlock: "FoBFC",
        }));
      const s = a;
    },
    9138: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".LouH5{position:absolute;top:1em;left:1em;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:inline-flex;width:10.6em;height:6.625em}",
        "",
      ]),
        (a.locals = { logoContainer: "LouH5" }));
      const s = a;
    },
    4466: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.iINq4{position:absolute;top:17.875em;right:.6875em;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center}.bMySP{text-transform:capitalize;padding-bottom:.75em;text-align:center;height:2em}.bMySP span{font-size:.9375em}.u19ps{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;position:relative}.u19ps .sYmv4{position:absolute;top:0;right:.25em}.u19ps .Nm9u3{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column}.u19ps .Nm9u3 .Cbp8V{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;padding:0 .25em;max-height:13.125em;overflow-y:auto}.u19ps .Nm9u3 .Cbp8V::-webkit-scrollbar{width:.125em;height:.25em;margin-right:.5em}.u19ps .Nm9u3 .Cbp8V::-webkit-scrollbar-track-piece{background-color:hsla(0,0%,100%,.1)}.u19ps .Nm9u3 .Cbp8V::-webkit-scrollbar-thumb:vertical{height:.1875em;background:hsla(0,0%,100%,.05);border-radius:.1875em;margin-right:0}.u19ps .n4VT_ .C2Gzi{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:3.5625em;height:1.75em;border-radius:.375em;border:1px solid #ffd35c;background:rgba(251,176,59,.32);text-align:center;letter-spacing:.64px;margin-bottom:.5em}.u19ps .n4VT_ .C2Gzi span{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;line-height:normal;font:1em "RubikRegular","IranSans","MardotoRegular",sans-serif;letter-spacing:.64px}.u19ps .n4VT_ .C2Gzi.vmVx6{font-weight:500;border-color:#fff;background:var(--resultItemFrozen) no-repeat center center}.u19ps .n4VT_.svTsg{opacity:1;-webkit-animation:MgFb9 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s nJ72K .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);-moz-animation:MgFb9 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s nJ72K .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);animation:MgFb9 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s nJ72K .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99)}@-webkit-keyframes MgFb9{0%{-webkit-transform:translate(-7em, -1em);transform:translate(-7em, -1em)}100%{-webkit-transform:translate(0, 0);transform:translate(0, 0)}}@-moz-keyframes MgFb9{0%{-moz-transform:translate(-7em, -1em);transform:translate(-7em, -1em)}100%{-moz-transform:translate(0, 0);transform:translate(0, 0)}}@keyframes MgFb9{0%{-webkit-transform:translate(-7em, -1em);-moz-transform:translate(-7em, -1em);transform:translate(-7em, -1em)}100%{-webkit-transform:translate(0, 0);-moz-transform:translate(0, 0);transform:translate(0, 0)}}@-webkit-keyframes nJ72K{0%{opacity:1}100%{opacity:0}}@-moz-keyframes nJ72K{0%{opacity:1}100%{opacity:0}}@keyframes nJ72K{0%{opacity:1}100%{opacity:0}}.u19ps .n4VT_.ISmiD{height:0;opacity:0;-webkit-animation:gTow8 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s Y0W4m .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);-moz-animation:gTow8 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s Y0W4m .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);animation:gTow8 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s Y0W4m .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99)}@-webkit-keyframes gTow8{0%{height:0}100%{height:2.25em}}@-moz-keyframes gTow8{0%{height:0}100%{height:2.25em}}@keyframes gTow8{0%{height:0}100%{height:2.25em}}@-webkit-keyframes Y0W4m{0%{opacity:0}100%{opacity:1}}@-moz-keyframes Y0W4m{0%{opacity:0}100%{opacity:1}}@keyframes Y0W4m{0%{opacity:0}100%{opacity:1}}',
        "",
      ]),
        (a.locals = {
          resultBoxContainer: "iINq4",
          title: "bMySP",
          resultBox: "u19ps",
          resultBoxHelper: "sYmv4",
          resultBoxMainBlock: "Nm9u3",
          resultBoxInner: "Cbp8V",
          resultItem: "n4VT_",
          resultItemInner: "C2Gzi",
          frozen: "vmVx6",
          outerAnimated: "svTsg",
          outerAniamation: "MgFb9",
          opacityAnimation1: "nJ72K",
          innerAnimated: "ISmiD",
          innerAniamation: "gTow8",
          opacityAnimation: "Y0W4m",
        }));
      const s = a;
    },
    1816: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.O5EEY{position:absolute;top:10.3125em;right:.25em;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center}.DksZR{text-transform:capitalize;padding-bottom:.65em;text-align:center;height:1.625em}.DksZR span{font-size:.75em}.Vj1L_{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;position:relative}.Vj1L_ .tcorG{position:absolute;top:0;right:.25em}.Vj1L_ ._3d_0v{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column}.Vj1L_ ._3d_0v .jBuMz{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;padding:0 .25em;max-height:10.25em;overflow-y:auto}.Vj1L_ ._3d_0v .jBuMz::-webkit-scrollbar{width:.125em;height:.25em;margin-right:.5em}.Vj1L_ ._3d_0v .jBuMz::-webkit-scrollbar-track-piece{background-color:hsla(0,0%,100%,.1)}.Vj1L_ ._3d_0v .jBuMz::-webkit-scrollbar-thumb:vertical{height:.1875em;background:hsla(0,0%,100%,.05);border-radius:.1875em;margin-right:0}.Vj1L_ .Z27iK .Hjmjf{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;width:3.375em;height:1.5em;border-radius:.375em;border:1px solid #ffd35c;background:rgba(251,176,59,.32);text-align:center;letter-spacing:.64px;margin-bottom:.25em}.Vj1L_ .Z27iK .Hjmjf span{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;line-height:normal;font:.875em "RubikRegular","IranSans","MardotoRegular",sans-serif;letter-spacing:.64px}.Vj1L_ .Z27iK .Hjmjf._P37j{font-weight:500;border-color:#fff;background:var(--resultItemFrozen) no-repeat center center}.Vj1L_ .Z27iK.hjJXV{opacity:1;-webkit-animation:kArFO .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s KoAw9 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);-moz-animation:kArFO .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s KoAw9 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);animation:kArFO .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s KoAw9 .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99)}@-webkit-keyframes kArFO{0%{-webkit-transform:translate(-1em, -1em);transform:translate(-1em, -1em)}100%{-webkit-transform:translate(0, 0);transform:translate(0, 0)}}@-moz-keyframes kArFO{0%{-moz-transform:translate(-1em, -1em);transform:translate(-1em, -1em)}100%{-moz-transform:translate(0, 0);transform:translate(0, 0)}}@keyframes kArFO{0%{-webkit-transform:translate(-1em, -1em);-moz-transform:translate(-1em, -1em);transform:translate(-1em, -1em)}100%{-webkit-transform:translate(0, 0);-moz-transform:translate(0, 0);transform:translate(0, 0)}}@-webkit-keyframes KoAw9{0%{opacity:1}100%{opacity:0}}@-moz-keyframes KoAw9{0%{opacity:1}100%{opacity:0}}@keyframes KoAw9{0%{opacity:1}100%{opacity:0}}.Vj1L_ .Z27iK.s01nI{height:0;opacity:0;-webkit-animation:q9fZD .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s yoPeP .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);-moz-animation:q9fZD .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s yoPeP .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99);animation:q9fZD .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99),.1s yoPeP .2s forwards cubic-bezier(0.05, 0.98, 1, 0.99)}@-webkit-keyframes q9fZD{0%{height:0}100%{height:1.75em}}@-moz-keyframes q9fZD{0%{height:0}100%{height:1.75em}}@keyframes q9fZD{0%{height:0}100%{height:1.75em}}@-webkit-keyframes yoPeP{0%{opacity:0}100%{opacity:1}}@-moz-keyframes yoPeP{0%{opacity:0}100%{opacity:1}}@keyframes yoPeP{0%{opacity:0}100%{opacity:1}}',
        "",
      ]),
        (a.locals = {
          resultBoxContainer: "O5EEY",
          title: "DksZR",
          resultBox: "Vj1L_",
          resultBoxHelper: "tcorG",
          resultBoxMainBlock: "_3d_0v",
          resultBoxInner: "jBuMz",
          resultItem: "Z27iK",
          resultItemInner: "Hjmjf",
          frozen: "_P37j",
          outerAnimated: "hjJXV",
          outerAniamation: "kArFO",
          opacityAnimation1: "KoAw9",
          innerAnimated: "s01nI",
          innerAniamation: "q9fZD",
          opacityAnimation: "yoPeP",
        }));
      const s = a;
    },
    1956: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".RSrZv{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border:0 none;outline:0 none;background:rgba(0,0,0,.32);padding:.625em;font-size:1em;color:#fff;text-align:center;cursor:pointer;-webkit-box-flex:0;-webkit-flex:0 0 2em;-moz-box-flex:0;flex:0 0 2em;fill:hsla(0,0%,100%,.7);border-radius:50%;width:2em;height:2em}",
        "",
      ]),
        (a.locals = { spinnerBtn: "RSrZv" }));
      const s = a;
    },
    6469: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".y1I4W{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;justify-content:center;border:0 none;outline:0 none;background:rgba(0,0,0,.32);padding:.625em;font-size:1em;color:#fff;text-align:center;cursor:pointer;-webkit-box-flex:0;-webkit-flex:0 0 2em;-moz-box-flex:0;flex:0 0 2em;fill:hsla(0,0%,100%,.7);border-radius:50%;width:2em;height:2em}",
        "",
      ]),
        (a.locals = { spinnerBtn: "y1I4W" }));
      const s = a;
    },
    785: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".X4H1U{height:100%;width:100%;position:fixed;top:0;left:0;z-index:4;padding:3.75em .5em 1em 1em;background:var(--tabsPopupBg)}.A1R9z{position:absolute;top:1em;right:1em;border:0 none;outline:0 none;background:rgba(0,0,0,0);padding:.125em;font-size:1em;color:#fff;text-align:center;cursor:pointer;width:1.75em;height:1.75em}",
        "",
      ]),
        (a.locals = { container: "X4H1U", closeBtn: "A1R9z" }));
      const s = a;
    },
    8994: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.rCZ0F{position:relative;display:inline-block}.rCZ0F .hutFT{border:0 none;outline:0 none;background:rgba(0,0,0,0);padding:0 .25em;font-size:1em;color:#fff;text-align:center;cursor:pointer;text-transform:capitalize;text-decoration:underline;word-break:keep-all}.rCZ0F .is7fB{position:absolute;top:-webkit-calc(100% + .4em);top:-moz-calc(100% + .4em);top:calc(100% + .4em);z-index:1;width:29em;border-radius:.5em;letter-spacing:.24px;line-height:1.4;padding:.5em;border:1px solid #4a4a4a;background:#1c1c1c}.rCZ0F .is7fB:before,.rCZ0F .is7fB:after{content:"";position:absolute;left:50%;-webkit-transform:translateX(-50%);-moz-transform:translateX(-50%);-ms-transform:translateX(-50%);transform:translateX(-50%);display:block;height:0;width:0;border-style:solid;border-top:.6em solid rgba(0,0,0,0);border-left:.5em solid rgba(0,0,0,0);border-right:.5em solid rgba(0,0,0,0);border-bottom-width:.7em}.rCZ0F .is7fB:before{border-bottom-color:#1c1c1c;top:-1.15em;z-index:1}.rCZ0F .is7fB:after{border-bottom-color:#4a4a4a;top:-1.25em}.rCZ0F .is7fB{left:50%;-webkit-transform:translate(-50%, 0.375em);-moz-transform:translate(-50%, 0.375em);-ms-transform:translate(-50%, 0.375em);transform:translate(-50%, 0.375em)}.O0wAk{display:inline-block}',
        "",
      ]),
        (a.locals = {
          tooltipContainer: "rCZ0F",
          tooltipButton: "hutFT",
          tooltipInner: "is7fB",
          item: "O0wAk",
        }));
      const s = a;
    },
    3774: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        '.gv2mK{position:relative;display:inline-block}.gv2mK .JzyB9{border:0 none;outline:0 none;background:rgba(0,0,0,0);padding:0 .25em;font-size:1em;color:#fff;text-align:center;cursor:pointer;text-transform:capitalize;text-decoration:underline;word-break:keep-all}.gv2mK .Os4Iu{position:absolute;top:-webkit-calc(100% + .4em);top:-moz-calc(100% + .4em);top:calc(100% + .4em);z-index:1;width:15em;border-radius:.5em;letter-spacing:.24px;line-height:1.4;padding:.5em;border:1px solid #4a4a4a;background:#1c1c1c}.gv2mK .Os4Iu:before,.gv2mK .Os4Iu:after{content:"";position:absolute;right:1em;-webkit-transform:translateX(-50%);-moz-transform:translateX(-50%);-ms-transform:translateX(-50%);transform:translateX(-50%);display:block;height:0;width:0;border-style:solid;border-top:.35em solid rgba(0,0,0,0);border-left:.35em solid rgba(0,0,0,0);border-right:.35em solid rgba(0,0,0,0);border-bottom-width:.5em}.gv2mK .Os4Iu:before{border-bottom-color:#1c1c1c;top:-0.8em;z-index:1}.gv2mK .Os4Iu:after{border-bottom-color:#4a4a4a;top:-0.95em}.gv2mK .Os4Iu{-webkit-transform:translateY(0.375em);-moz-transform:translateY(0.375em);-ms-transform:translateY(0.375em);transform:translateY(0.375em);right:0}._6WBA{display:inline-block}',
        "",
      ]),
        (a.locals = {
          tooltipContainer: "gv2mK",
          tooltipButton: "JzyB9",
          tooltipInner: "Os4Iu",
          item: "_6WBA",
        }));
      const s = a;
    },
    2372: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".bJUnb{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;color:#fff;position:relative;overflow:hidden;-webkit-box:0;-moz-box:0;-webkit-flex:0 0 66.5em;-webkit-box-flex:0;-moz-box-flex:0;flex:0 0 66.5em;border:1px solid;border-color:hsla(0,0%,100%,.1) hsla(0,0%,100%,.2) hsla(0,0%,100%,.336);-webkit-border-image:initial;-moz-border-image:initial;-o-border-image:initial;border-image:initial;width:66.5em;margin-right:1em;height:50.625em;border-radius:1em}.bJUnb #xvkId canvas{border-radius:1em}",
        "",
      ]),
        (a.locals = { gameCenter: "bJUnb", "scene-app": "xvkId" }));
      const s = a;
    },
    1366: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".NmvYk{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;flex-direction:column;color:#fff;position:relative;overflow:hidden;height:-webkit-calc(100vh - 6.5em);height:-moz-calc(100vh - 6.5em);height:calc(100vh - 6.5em)}",
        "",
      ]),
        (a.locals = { gameCenter: "NmvYk" }));
      const s = a;
    },
    9173: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(8081),
        o = n.n(r),
        i = n(3645),
        a = n.n(i)()(o());
      (a.push([
        e.id,
        ".kCS9h{height:100%;width:100%;padding:0;position:relative}.kCS9h canvas{position:absolute;top:0;width:100% !important;height:100% !important}.kCS9h canvas:nth-child(2){position:absolute;left:0;opacity:0}",
        "",
      ]),
        (a.locals = { sceneApp: "kCS9h" }));
      const s = a;
    },
    3645: (e) => {
      e.exports = function (e) {
        var t = [];
        return (
          (t.toString = function () {
            return this.map(function (t) {
              var n = "",
                r = void 0 !== t[5];
              return (
                t[4] && (n += "@supports (".concat(t[4], ") {")),
                t[2] && (n += "@media ".concat(t[2], " {")),
                r &&
                  (n += "@layer".concat(
                    t[5].length > 0 ? " ".concat(t[5]) : "",
                    " {",
                  )),
                (n += e(t)),
                r && (n += "}"),
                t[2] && (n += "}"),
                t[4] && (n += "}"),
                n
              );
            }).join("");
          }),
          (t.i = function (e, n, r, o, i) {
            "string" == typeof e && (e = [[null, e, void 0]]);
            var a = {};
            if (r)
              for (var s = 0; s < this.length; s++) {
                var l = this[s][0];
                null != l && (a[l] = !0);
              }
            for (var c = 0; c < e.length; c++) {
              var u = [].concat(e[c]);
              (r && a[u[0]]) ||
                (void 0 !== i &&
                  (void 0 === u[5] ||
                    (u[1] = "@layer"
                      .concat(u[5].length > 0 ? " ".concat(u[5]) : "", " {")
                      .concat(u[1], "}")),
                  (u[5] = i)),
                n &&
                  (u[2]
                    ? ((u[1] = "@media ".concat(u[2], " {").concat(u[1], "}")),
                      (u[2] = n))
                    : (u[2] = n)),
                o &&
                  (u[4]
                    ? ((u[1] = "@supports ("
                        .concat(u[4], ") {")
                        .concat(u[1], "}")),
                      (u[4] = o))
                    : (u[4] = "".concat(o))),
                t.push(u));
            }
          }),
          t
        );
      };
    },
    8081: (e) => {
      e.exports = function (e) {
        return e[1];
      };
    },
    745: (e, t, n) => {
      var r = n(1051);
      ((t.s = r.createRoot), r.hydrateRoot);
    },
    5251: (e, t, n) => {
      var r = n(8416),
        o = Symbol.for("react.element"),
        i = Symbol.for("react.fragment"),
        a = Object.prototype.hasOwnProperty,
        s =
          r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
            .ReactCurrentOwner,
        l = { key: !0, ref: !0, __self: !0, __source: !0 };
      function c(e, t, n) {
        var r,
          i = {},
          c = null,
          u = null;
        for (r in (void 0 !== n && (c = "" + n),
        void 0 !== t.key && (c = "" + t.key),
        void 0 !== t.ref && (u = t.ref),
        t))
          a.call(t, r) && !l.hasOwnProperty(r) && (i[r] = t[r]);
        if (e && e.defaultProps)
          for (r in (t = e.defaultProps)) void 0 === i[r] && (i[r] = t[r]);
        return {
          $$typeof: o,
          type: e,
          key: c,
          ref: u,
          props: i,
          _owner: s.current,
        };
      }
      ((t.Fragment = i), (t.jsx = c), (t.jsxs = c));
    },
    5893: (e, t, n) => {
      e.exports = n(5251);
    },
    3379: (e) => {
      var t = [];
      function n(e) {
        for (var n = -1, r = 0; r < t.length; r++)
          if (t[r].identifier === e) {
            n = r;
            break;
          }
        return n;
      }
      function r(e, r) {
        for (var i = {}, a = [], s = 0; s < e.length; s++) {
          var l = e[s],
            c = r.base ? l[0] + r.base : l[0],
            u = i[c] || 0,
            f = "".concat(c, " ").concat(u);
          i[c] = u + 1;
          var m = n(f),
            d = {
              css: l[1],
              media: l[2],
              sourceMap: l[3],
              supports: l[4],
              layer: l[5],
            };
          if (-1 !== m) (t[m].references++, t[m].updater(d));
          else {
            var b = o(d, r);
            ((r.byIndex = s),
              t.splice(s, 0, { identifier: f, updater: b, references: 1 }));
          }
          a.push(f);
        }
        return a;
      }
      function o(e, t) {
        var n = t.domAPI(t);
        return (
          n.update(e),
          function (t) {
            if (t) {
              if (
                t.css === e.css &&
                t.media === e.media &&
                t.sourceMap === e.sourceMap &&
                t.supports === e.supports &&
                t.layer === e.layer
              )
                return;
              n.update((e = t));
            } else n.remove();
          }
        );
      }
      e.exports = function (e, o) {
        var i = r((e = e || []), (o = o || {}));
        return function (e) {
          e = e || [];
          for (var a = 0; a < i.length; a++) {
            var s = n(i[a]);
            t[s].references--;
          }
          for (var l = r(e, o), c = 0; c < i.length; c++) {
            var u = n(i[c]);
            0 === t[u].references && (t[u].updater(), t.splice(u, 1));
          }
          i = l;
        };
      };
    },
    569: (e) => {
      var t = {};
      e.exports = function (e, n) {
        var r = (function (e) {
          if (void 0 === t[e]) {
            var n = document.querySelector(e);
            if (
              window.HTMLIFrameElement &&
              n instanceof window.HTMLIFrameElement
            )
              try {
                n = n.contentDocument.head;
              } catch (e) {
                n = null;
              }
            t[e] = n;
          }
          return t[e];
        })(e);
        if (!r)
          throw new Error(
            "Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.",
          );
        r.appendChild(n);
      };
    },
    9216: (e) => {
      e.exports = function (e) {
        var t = document.createElement("style");
        return (e.setAttributes(t, e.attributes), e.insert(t, e.options), t);
      };
    },
    3565: (e, t, n) => {
      e.exports = function (e) {
        var t = n.nc;
        t && e.setAttribute("nonce", t);
      };
    },
    7795: (e) => {
      e.exports = function (e) {
        if ("undefined" == typeof document)
          return { update: function () {}, remove: function () {} };
        var t = e.insertStyleElement(e);
        return {
          update: function (n) {
            !(function (e, t, n) {
              var r = "";
              (n.supports && (r += "@supports (".concat(n.supports, ") {")),
                n.media && (r += "@media ".concat(n.media, " {")));
              var o = void 0 !== n.layer;
              (o &&
                (r += "@layer".concat(
                  n.layer.length > 0 ? " ".concat(n.layer) : "",
                  " {",
                )),
                (r += n.css),
                o && (r += "}"),
                n.media && (r += "}"),
                n.supports && (r += "}"));
              var i = n.sourceMap;
              (i &&
                "undefined" != typeof btoa &&
                (r +=
                  "\n/*# sourceMappingURL=data:application/json;base64,".concat(
                    btoa(unescape(encodeURIComponent(JSON.stringify(i)))),
                    " */",
                  )),
                t.styleTagTransform(r, e, t.options));
            })(t, e, n);
          },
          remove: function () {
            !(function (e) {
              if (null === e.parentNode) return !1;
              e.parentNode.removeChild(e);
            })(t);
          },
        };
      };
    },
    4589: (e) => {
      e.exports = function (e, t) {
        if (t.styleSheet) t.styleSheet.cssText = e;
        else {
          for (; t.firstChild; ) t.removeChild(t.firstChild);
          t.appendChild(document.createTextNode(e));
        }
      };
    },
  },
]);
