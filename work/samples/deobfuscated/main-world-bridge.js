(() => {
  "use strict";

  if (globalThis.__20261207091458409_91d0e181094390d0__) return;
  globalThis.__20261207091458409_91d0e181094390d0__ = true;
  const _0x33b307 = "__20261207091458409_05e5db461f8fe3b9__",
    _0x37a6ac = Object.getPrototypeOf(async function () {}).constructor;
  document.addEventListener(
    _0x33b307,
    (_0x34ff4a) => {
      let _0xf99082;
      try {
        _0xf99082 = JSON.parse(_0x34ff4a.detail);
      } catch {
        return;
      }
      if (
        !_0xf99082 ||
        typeof _0xf99082.token != "string" ||
        typeof _0xf99082.eventName != "string" ||
        typeof _0xf99082.code != "string"
      )
        return;
      let _0x35f54c = false;
      const _0x274511 = (_0x1d5750, _0x2805c6, _0x48f5e7) => {
          if (_0x35f54c) return;
          let _0x37b2b5;
          if (_0x48f5e7 !== undefined)
            try {
              const _0x42a41f = JSON.stringify(_0x48f5e7);
              if (!_0x42a41f || new TextEncoder().encode(_0x42a41f).byteLength > 8192) {
                _0x274511("failure", "invalid_result");
                return;
              }
              _0x37b2b5 = JSON.parse(_0x42a41f);
            } catch {
              _0x274511("failure", "invalid_result");
              return;
            }
          ((_0x35f54c = true),
            document.dispatchEvent(
              new CustomEvent(_0xf99082.eventName, {
                detail: JSON.stringify({
                  token: _0xf99082.token,
                  status: _0x1d5750,
                  errorCode: _0x2805c6 || null,
                  ...(_0x37b2b5 === undefined
                    ? {}
                    : {
                        value: _0x37b2b5,
                      }),
                }),
              }),
            ));
        },
        _0x6f391a = () => _0x274511("success", null),
        _0x429d1a = (_0x470113) => _0x274511("success", null, _0x470113),
        _0x5d1ecd = (_0x502aaa) =>
          _0x274511("failure", typeof _0x502aaa == "string" && _0x502aaa ? _0x502aaa : "scenario_failed");
      try {
        const _0x15c458 = new _0x37a6ac("ready", "complete", "fail", "context", _0xf99082.code);
        Promise.resolve(_0x15c458(_0x6f391a, _0x429d1a, _0x5d1ecd, _0xf99082.context || {})).catch(() =>
          _0x5d1ecd("scenario_exception"),
        );
      } catch {
        _0x5d1ecd("scenario_exception");
      }
    },
    true,
  );
})();
