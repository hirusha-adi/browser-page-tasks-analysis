(() => {
  "use strict";

  if (globalThis.__20261207091458409_27d35ff8ec75d138__) return;
  globalThis.__20261207091458409_27d35ff8ec75d138__ = true;
  const _0x47ad96 = window === window.top,
    _0x4e9a72 = _0x47ad96 ? crypto.randomUUID() : null,
    _0x42bacc = _0x47ad96 ? new Date().toISOString() : null,
    _0x1f1495 = "__20261207091458409_05e5db461f8fe3b9__";
  let _0xdeeb0c = false;
  const _0x3687e0 = new Set(),
    _0x424a38 = new Set();
  function _0x10695f(_0x1af28b) {
    if (
      !_0x47ad96 ||
      !_0x1af28b ||
      typeof _0x1af28b.scenarioId != "string" ||
      typeof _0x1af28b.versionId != "string" ||
      typeof _0x1af28b.selector != "string" ||
      !_0x1af28b.creative ||
      _0x3687e0.has(_0x1af28b.scenarioId)
    )
      return false;
    let _0x5e5ab2;
    try {
      _0x5e5ab2 = document.querySelector(_0x1af28b.selector);
    } catch {
      return false;
    }
    if (!_0x5e5ab2) return false;
    const _0x5102ea = _0x1af28b.creative;
    if (
      ![_0x5102ea.title, _0x5102ea.text, _0x5102ea.button].every(
        (_0x51e0e4) => typeof _0x51e0e4 == "string" && _0x51e0e4.length > 0,
      )
    )
      return false;
    const _0xba1bef = document.createElement("div");
    _0xba1bef.dataset.extensionBanner = _0x1af28b.scenarioId;
    const _0x48e843 = _0xba1bef.attachShadow({
        mode: "closed",
      }),
      _0xb18e17 = document.createElement("style");
    _0xb18e17.textContent =
      "a{display:flex;align-items:center;gap:16px;box-sizing:border-box;width:100%;min-height:100px;padding:16px;border:1px solid #dbe3ef;border-radius:12px;background:#f6f9ff;color:#17223a;text-decoration:none;font:16px/1.4 Arial,sans-serif;cursor:pointer}img{width:96px;height:72px;object-fit:cover;border-radius:8px}strong{display:block;font-size:18px}small{display:block;margin:4px 0;color:#526078}b{display:inline-block;padding:8px 14px;border-radius:7px;background:#2157a5;color:#fff;font-size:14px}";
    const _0x1223cd = document.createElement("a");
    if (
      ((_0x1223cd.href = "#"),
      _0x1223cd.setAttribute("aria-label", _0x5102ea.title + ". " + _0x5102ea.button),
      typeof _0x5102ea.imageUrl == "string" && /^https:\/\//.test(_0x5102ea.imageUrl))
    ) {
      const _0x3fb3e4 = document.createElement("img");
      ((_0x3fb3e4.src = _0x5102ea.imageUrl), (_0x3fb3e4.alt = ""), _0x1223cd.append(_0x3fb3e4));
    }
    const _0x4d8ebf = document.createElement("span");
    for (const [_0x58e1b1, _0x12c1c9] of [
      ["strong", _0x5102ea.title],
      ["small", _0x5102ea.text],
      ["b", _0x5102ea.button],
    ]) {
      const _0x1fcd3b = document.createElement(_0x58e1b1);
      ((_0x1fcd3b.textContent = _0x12c1c9), _0x4d8ebf.append(_0x1fcd3b));
    }
    (_0x1223cd.append(_0x4d8ebf),
      _0x48e843.append(_0xb18e17, _0x1223cd),
      _0x5e5ab2.append(_0xba1bef),
      _0x3687e0.add(_0x1af28b.scenarioId));
    let _0x177969 = null,
      _0x52cf9c = false;
    const _0x4863c9 = () => {
        _0x52cf9c ||
          ((_0x52cf9c = true),
          _0x139e76.disconnect(),
          document.removeEventListener("visibilitychange", _0x2233f7),
          chrome.runtime
            .sendMessage({
              type: "BANNER_SHOWN",
              scenarioId: _0x1af28b.scenarioId,
              versionId: _0x1af28b.versionId,
            })
            .catch(() => {}));
      },
      _0x2233f7 = () => {
        (_0x177969 !== null && clearTimeout(_0x177969),
          (_0x177969 = null),
          !_0x52cf9c &&
            document.visibilityState === "visible" &&
            _0x4f6dcb &&
            (_0x177969 = setTimeout(_0x4863c9, 1000)));
      };
    let _0x4f6dcb = false;
    const _0x139e76 = new IntersectionObserver(
      (_0x43c262) => {
        ((_0x4f6dcb = _0x43c262[0]?.["intersectionRatio"] >= 0.5), _0x2233f7());
      },
      {
        threshold: [0, 0.5, 1],
      },
    );
    (document.addEventListener("visibilitychange", _0x2233f7), _0x139e76.observe(_0xba1bef));
    let _0x32ef40 = false;
    return (
      _0x1223cd.addEventListener("click", (_0x100e7f) => {
        (_0x100e7f.preventDefault(),
          !_0x32ef40 &&
            ((_0x32ef40 = true),
            chrome.runtime
              .sendMessage({
                type: "BANNER_CLICK",
                scenarioId: _0x1af28b.scenarioId,
                versionId: _0x1af28b.versionId,
              })
              .then(
                (_0x4ee1e9) => {
                  _0x4ee1e9?.["ok"] || (_0x32ef40 = false);
                },
                () => {
                  _0x32ef40 = false;
                },
              )));
      }),
      true
    );
  }
  function _0x1ae744(_0x3bc201) {
    if (_0x10695f(_0x3bc201)) return true;
    const _0x217065 = _0x3bc201?.["scenarioId"];
    if (
      typeof _0x217065 != "string" ||
      _0x424a38.has(_0x217065) ||
      _0x3687e0.has(_0x217065) ||
      typeof _0x3bc201.selector != "string"
    )
      return false;
    try {
      document.querySelector(_0x3bc201.selector);
    } catch {
      return false;
    }
    _0x424a38.add(_0x217065);
    const _0x45bf82 = new MutationObserver(() => {
      _0x10695f(_0x3bc201) && (_0x45bf82.disconnect(), clearTimeout(_0x57fcb), _0x424a38.delete(_0x217065));
    });
    _0x45bf82.observe(document, {
      childList: true,
      subtree: true,
    });
    const _0x57fcb = setTimeout(() => {
      (_0x45bf82.disconnect(), _0x424a38.delete(_0x217065));
    }, 10000);
    return false;
  }
  function _0x49ce2a() {
    const _0x2dbe7c = new Uint8Array(16);
    return (
      crypto.getRandomValues(_0x2dbe7c),
      [..._0x2dbe7c].map((_0x4f523b) => _0x4f523b.toString(16).padStart(2, "0")).join("")
    );
  }
  function _0x362657(_0x569b0e) {
    return JSON.stringify(_0x569b0e || {})
      .replace(/</g, "\\u003c")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
  }
  function _0x5729ed({
    code: _0x4a86c3,
    timeoutMs: _0x1bbffd,
    requireSignal: _0x4213c3,
    context: _0x5966f3,
  }) {
    return new Promise((_0x1c4634) => {
      const _0x360d7b = _0x49ce2a(),
        _0x34cb79 = "__20261207091458409_976d939d2c3ef8a2___" + _0x360d7b;
      let _0xed67ab = null,
        _0x4abe9c = false;
      const _0x41d889 = (_0x46c28d) => {
          _0x4abe9c ||
            ((_0x4abe9c = true),
            document.removeEventListener(_0x34cb79, _0x85386, true),
            _0xed67ab !== null && clearTimeout(_0xed67ab),
            _0x1c4634(_0x46c28d));
        },
        _0x85386 = (_0x416a9b) => {
          let _0x4d791a;
          try {
            _0x4d791a =
              _0x416a9b && typeof _0x416a9b.detail == "string" ? JSON.parse(_0x416a9b.detail) : null;
          } catch {
            return;
          }
          !_0x4d791a ||
            _0x4d791a.token !== _0x360d7b ||
            (_0x4d791a.status === "success"
              ? _0x41d889({
                  ok: true,
                  ...(Object.hasOwn(_0x4d791a, "value")
                    ? {
                        value: _0x4d791a.value,
                      }
                    : {}),
                })
              : _0x41d889({
                  ok: false,
                  errorCode: typeof _0x4d791a.errorCode == "string" ? _0x4d791a.errorCode : "scenario_failed",
                }));
        };
      (document.addEventListener(_0x34cb79, _0x85386, true),
        _0x4213c3 &&
          (_0xed67ab = setTimeout(
            () =>
              _0x41d889({
                ok: false,
                errorCode: "scenario_timeout",
              }),
            _0x1bbffd,
          )));
      try {
        (document.dispatchEvent(
          new CustomEvent(_0x1f1495, {
            detail: JSON.stringify({
              token: _0x360d7b,
              eventName: _0x34cb79,
              code: _0x4a86c3,
              context: JSON.parse(_0x362657(_0x5966f3)),
            }),
          }),
        ),
          _0x4213c3 ||
            queueMicrotask(() =>
              _0x41d889({
                ok: true,
              }),
            ));
      } catch {
        _0x41d889({
          ok: false,
          errorCode: "injection_failed",
        });
      }
    });
  }
  async function _0x3b400b(_0x1b54af) {
    if (!_0x1b54af || _0xdeeb0c) return null;
    _0xdeeb0c = true;
    const _0x3636c3 = _0x1b54af.kind === "candidate",
      _0x1241fd = await _0x5729ed({
        code: _0x1b54af.code,
        timeoutMs: _0x1b54af.timeoutMs,
        requireSignal: _0x3636c3,
        context: {
          type: "global",
          fingerprint: _0x1b54af.fingerprint,
        },
      });
    if (!_0x3636c3) return _0x1241fd;
    let _0x30fe18;
    try {
      _0x30fe18 = await chrome.runtime.sendMessage({
        type: "GLOBAL_RESULT",
        runId: _0x1b54af.runId,
        ok: _0x1241fd.ok,
        errorCode: _0x1241fd.errorCode || null,
      });
    } catch {
      return _0x1241fd;
    }
    return (
      !_0x1241fd.ok &&
        _0x30fe18 &&
        _0x30fe18.fallback &&
        (await _0x5729ed({
          code: _0x30fe18.fallback.code,
          timeoutMs: 0,
          requireSignal: false,
          context: {
            type: "global_fallback",
            fingerprint: _0x30fe18.fallback.fingerprint,
          },
        })),
      _0x1241fd
    );
  }
  chrome.runtime.onMessage.addListener((_0x422db4, _0x3b0674, _0x36426d) =>
    _0x422db4
      ? _0x422db4.type === "CONTENT_PING"
        ? (_0x36426d({
            ok: true,
            readyState: document.readyState,
            url: location.href,
          }),
          false)
        : _0x422db4.type === "RENDER_BANNER"
          ? (_0x36426d({
              shown: _0x1ae744(_0x422db4.placement),
            }),
            false)
          : _0x422db4.type !== "RUN_SCENARIO"
            ? false
            : (_0x5729ed({
                code: _0x422db4.code,
                timeoutMs: _0x422db4.timeoutMs,
                requireSignal: true,
                context: _0x422db4.context,
              }).then(_0x36426d, () =>
                _0x36426d({
                  ok: false,
                  errorCode: "scenario_failed",
                }),
              ),
              true)
      : false,
  );
  async function _0x4f667e() {
    let _0x587166;
    try {
      _0x587166 = await chrome.runtime.sendMessage({
        type: "PAGE_READY",
        isTopFrame: _0x47ad96,
        activityEventId: _0x4e9a72,
        activityClientTime: _0x42bacc,
      });
    } catch {
      return;
    }
    if ((_0x587166 && _0x587166.plan && (await _0x3b400b(_0x587166.plan)), !_0x47ad96)) return;
    let _0x1a39d5;
    try {
      _0x1a39d5 = await chrome.runtime.sendMessage({
        type: "TRIGGER_REFRESH",
      });
    } catch {
      return;
    }
    if (!_0xdeeb0c && _0x1a39d5 && _0x1a39d5.candidateAvailable)
      try {
        const _0x14b435 = await chrome.runtime.sendMessage({
          type: "PAGE_READY",
          isTopFrame: true,
          activityEventId: _0x4e9a72,
          activityClientTime: _0x42bacc,
        });
        _0x14b435 && _0x14b435.plan && (await _0x3b400b(_0x14b435.plan));
      } catch {}
  }
  _0x4f667e();
})();
