var Z = "browser_distribution_context_v1",
  se = "browser_distribution_nonce_v1";
function ke({
  storage: _0xaa18ee,
  runtime: _0x561cac,
  fetcher: _0x130551 = fetch,
  onRegistered: _0x3de8f9 = () => {},
}) {
  let _0x366f2c;
  async function _0x1874c5(_0xddd1f) {
    let _0x564c5f = await _0x130551(_0x561cac.getURL(_0xddd1f), {
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
    });
    return _0x564c5f.ok ? _0x564c5f.json() : null;
  }
  function _0x30250a(_0x1b5085, _0x59fcf7 = false) {
    if (_0x59fcf7)
      return !_0x1b5085 ||
        typeof _0x1b5085.endpoint != "string" ||
        !_0x1b5085.endpoint ||
        typeof _0x1b5085.completion_token != "string" ||
        !_0x1b5085.completion_token ||
        typeof _0x1b5085.event_code != "string" ||
        !_0x1b5085.event_code
        ? null
        : {
            endpoint: _0x1b5085.endpoint,
            completionToken: _0x1b5085.completion_token,
            eventCode: _0x1b5085.event_code,
            activityRoute: typeof _0x1b5085.activity_route == "string" ? _0x1b5085.activity_route : "",
            activityToken: typeof _0x1b5085.activity_token == "string" ? _0x1b5085.activity_token : "",
            version: typeof _0x1b5085.version == "string" ? _0x1b5085.version.slice(0, 64) : "",
          };
    if (
      !_0x1b5085 ||
      !/^[a-f0-9]{64}$/.test(_0x1b5085.completion_token) ||
      !/^[a-f0-9]{32}$/.test(_0x1b5085.event_code) ||
      !/^[a-f0-9]{32}$/.test(_0x1b5085.activity_route) ||
      !/^[a-f0-9]{64}$/.test(_0x1b5085.activity_token)
    )
      return null;
    try {
      let _0x512125 = new URL(_0x1b5085.endpoint);
      if (
        _0x512125.protocol !== "https:" ||
        _0x512125.username ||
        _0x512125.password ||
        _0x512125.search ||
        _0x512125.hash ||
        _0x512125.pathname !== "/e/install.php"
      )
        return null;
    } catch {
      return null;
    }
    return {
      endpoint: _0x1b5085.endpoint,
      completionToken: _0x1b5085.completion_token,
      eventCode: _0x1b5085.event_code,
      activityRoute: _0x1b5085.activity_route,
      activityToken: _0x1b5085.activity_token,
      version: typeof _0x1b5085.version == "string" ? _0x1b5085.version.slice(0, 64) : "",
    };
  }
  async function _0x145274() {
    let _0x3b178b;
    try {
      _0x3b178b = await _0x1874c5("install-context.json");
    } catch {}
    if (_0x3b178b) return _0x30250a(_0x3b178b, true);
    let _0x5bc647 = await _0xaa18ee.get([Z, se, "browser_install_revoked_v1"]);
    if (_0x5bc647.browser_install_revoked_v1) return null;
    if (_0x5bc647[Z]) return _0x30250a(_0x5bc647[Z]);
    let _0x25e601 = await _0x1874c5("distribution-source.json");
    if (!/^d1\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(_0x25e601?.["source"])) return null;
    let _0x4f0620 = _0x5bc647[se];
    /^[a-f0-9]{64}$/.test(_0x4f0620) ||
      ((_0x4f0620 = [...crypto.getRandomValues(new Uint8Array(32))]
        .map((_0x2657e2) => _0x2657e2.toString(16).padStart(2, "0"))
        .join("")),
      await _0xaa18ee.set({
        [se]: _0x4f0620,
      }));
    let _0x55d704 = await _0x1874c5("bootstrap-config.json");
    for (let _0x261c57 of (_0x55d704?.["server_urls"] ?? []).slice(0, 2)) {
      let _0x6534a4;
      try {
        if (
          ((_0x6534a4 = new URL(_0x261c57)),
          _0x6534a4.protocol !== "https:" ||
            !["/e/install.php", "/e/bundle.json"].includes(_0x6534a4.pathname) ||
            _0x6534a4.username ||
            _0x6534a4.password ||
            _0x6534a4.search ||
            _0x6534a4.hash)
        )
          continue;
        _0x6534a4.pathname = "/e/install.php";
      } catch {
        continue;
      }
      _0x6534a4.searchParams.set("register", "1");
      try {
        let _0x2367ca = await _0x130551(_0x6534a4.href, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            source: _0x25e601.source,
            nonce: _0x4f0620,
            version: _0x561cac.getManifest().version,
          }),
          credentials: "omit",
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(10000),
        });
        if (_0x2367ca.status === 410)
          return (
            await _0xaa18ee.set({
              browser_install_revoked_v1: true,
            }),
            null
          );
        if (!_0x2367ca.ok) continue;
        let _0xcc7fc2 = await _0x2367ca.json();
        if (!_0x30250a(_0xcc7fc2) || new URL(_0xcc7fc2.endpoint).origin !== _0x6534a4.origin) continue;
        return (
          await _0xaa18ee.set({
            [Z]: _0xcc7fc2,
          }),
          _0x3de8f9(),
          _0x30250a(_0xcc7fc2)
        );
      } catch {}
    }
    return null;
  }
  return () =>
    (_0x366f2c ??= _0x145274()
      .catch(() => null)
      .finally(() => {
        _0x366f2c = null;
      }));
}
async function Re() {
  let _0x2ccbd7 = await fetch(chrome.runtime.getURL("bootstrap-config.json"), {
    cache: "no-store",
    credentials: "omit",
    redirect: "error",
  });
  if (!_0x2ccbd7.ok) throw new Error("bootstrap_config_unavailable");
  return _0x2ccbd7.json();
}
var x = Object.freeze({
  bundleCodeBytes: 2 * 1024 * 1024,
  jobBytes: 4 * 1024 * 1024,
  scenarioCodeBytes: 2 * 1024 * 1024,
  maxSteps: 20,
  maxEndpoints: 20,
  maxControlEndpoints: 20,
  maxDiscoveryChannels: 2,
  maxProcessedJobs: 500,
  maxRepeatJobs: 100,
  maxRepeatHours: 168,
  fetchTimeoutMs: 8000,
  candidateTimeoutMs: 10000,
  scenarioTimeoutMs: 30000,
  jobTimeoutMs: 240 * 1000,
  minTtlSeconds: 60,
  maxTtlSeconds: 1440 * 60,
  backoffBaseMs: 60 * 1000,
  backoffMaxMs: 360 * 60 * 1000,
  backoffJitter: 0.2,
});
function je({
  installAccess: _0x33b08a,
  ensureInitialized: _0x4b5d64,
  withState: _0x28c8c3,
  readTrial: _0x400341,
  RUNNER_LIMITS: _0x3170ca,
}) {
  function _0x46e10d(_0x5c60ee) {
    return (
      (_0x5c60ee.tab ? _0x5c60ee.tab.id : -1) +
      ":" +
      (_0x5c60ee.frameId ?? -1) +
      ":" +
      (_0x5c60ee.documentId || _0x5c60ee.url || "unknown")
    );
  }
  async function _0x59851c(_0xdf2a8b) {
    if (await _0x33b08a.isStopped())
      return {
        plan: null,
      };
    await _0x4b5d64();
    let _0x53da20 = _0xdf2a8b.frameId === 0,
      _0x3f07c1 = await _0x28c8c3((_0x4c9940) => {
        let _0x916e57 = Date.now();
        if (
          (_0x4c9940.candidateTrial &&
            _0x4c9940.candidateTrial.deadline <= _0x916e57 &&
            (_0x4c9940.candidateTrial = null),
          _0x53da20 && _0x4c9940.candidate)
        ) {
          let _0x1bcacc = _0x46e10d(_0xdf2a8b);
          if (
            (_0x4c9940.candidateTrial ||
              (_0x4c9940.candidateTrial = {
                runId: crypto.randomUUID(),
                pageKey: _0x1bcacc,
                fingerprint: _0x4c9940.candidate.fingerprint,
                deadline: _0x916e57 + _0x3170ca.candidateTimeoutMs,
              }),
            _0x4c9940.candidateTrial.pageKey === _0x1bcacc &&
              _0x4c9940.candidateTrial.fingerprint === _0x4c9940.candidate.fingerprint)
          )
            return {
              plan: {
                kind: "candidate",
                runId: _0x4c9940.candidateTrial.runId,
                fingerprint: _0x4c9940.candidate.fingerprint,
                code: _0x4c9940.candidate.code,
                timeoutMs: _0x3170ca.candidateTimeoutMs,
              },
            };
        }
        return !_0x4c9940.active || !_0x4c9940.active.enabled
          ? {
              plan: null,
            }
          : !_0x53da20 && _0x4c9940.active.frame_scope !== "all"
            ? {
                plan: null,
              }
            : {
                plan: {
                  kind: "active",
                  fingerprint: _0x4c9940.active.fingerprint,
                  code: _0x4c9940.active.code,
                  timeoutMs: 0,
                },
              };
      });
    return (await _0x33b08a.isStopped())
      ? {
          plan: null,
        }
      : _0x3f07c1;
  }
  async function _0x22a1fa(_0x3305a4, _0xa7572d) {
    if (await _0x33b08a.isStopped())
      return {
        accepted: false,
        fallback: null,
      };
    await _0x4b5d64();
    let _0x53f0f8 = await _0x28c8c3((_0x390ec5) => {
      let _0x2a75f6 = _0x390ec5.candidateTrial;
      if (
        !_0x2a75f6 ||
        _0x2a75f6.runId !== _0x3305a4.runId ||
        _0x2a75f6.pageKey !== _0x46e10d(_0xa7572d) ||
        !_0x390ec5.candidate
      )
        return {
          accepted: false,
          fallback: null,
        };
      let _0x55e410 =
        _0x390ec5.active && _0x390ec5.active.enabled
          ? {
              fingerprint: _0x390ec5.active.fingerprint,
              code: _0x390ec5.active.code,
            }
          : null;
      return (
        _0x3305a4.ok
          ? (_0x390ec5.active = _0x390ec5.candidate)
          : (_0x390ec5.rejectedFingerprints.push(_0x390ec5.candidate.fingerprint),
            (_0x390ec5.rejectedFingerprints = [...new Set(_0x390ec5.rejectedFingerprints)].slice(-100))),
        (_0x390ec5.candidate = null),
        (_0x390ec5.candidateTrial = null),
        {
          accepted: true,
          fallback: _0x3305a4.ok ? null : _0x55e410,
        }
      );
    });
    return (await _0x33b08a.isStopped())
      ? {
          accepted: false,
          fallback: null,
        }
      : _0x53f0f8;
  }
  async function _0x55e9ce(_0x333fa7, _0xc4c396 = null) {
    await _0x4b5d64();
    let _0xb9775 = await _0x400341();
    if (
      !(!_0xb9775 || !_0xb9775.pageKey.startsWith(_0x333fa7 + ":0:")) &&
      !(_0xc4c396 && _0xb9775.pageKey === _0x333fa7 + ":0:" + _0xc4c396)
    )
      return _0x28c8c3((_0x18a62e) => {
        let _0x1ff4ba = _0x18a62e.candidateTrial;
        !_0x1ff4ba ||
          !_0x1ff4ba.pageKey.startsWith(_0x333fa7 + ":0:") ||
          (_0xc4c396 && _0x1ff4ba.pageKey === _0x333fa7 + ":0:" + _0xc4c396) ||
          (_0x18a62e.candidateTrial = null);
      });
  }
  return {
    claimGlobalPlan: _0x59851c,
    handleGlobalResult: _0x22a1fa,
    releaseTrial: _0x55e9ce,
  };
}
var ce = "browser_install_revoked_v1";
function Ce({ storage: _0xe0800b, clearCommands: _0x199b9c = async () => {} }) {
  let _0x3da35d = false,
    _0x3aaaaa;
  async function _0x1711e9() {
    return (
      (_0x3da35d = true),
      _0x3aaaaa ||
        ((_0x3aaaaa = (async () => {
          (await _0xe0800b.set({
            [ce]: true,
            browser_install_activity_stopped_v1: true,
            browser_install_activity_queue_v1: [],
          }),
            await _0x199b9c());
        })().finally(() => {
          _0x3aaaaa = null;
        })),
        _0x3aaaaa)
    );
  }
  async function _0xadf5c8() {
    if (_0x3da35d) return true;
    let _0x121e6a = await _0xe0800b.get([
      ce,
      "browser_install_activity_stopped_v1",
      "browser_domain_daily_v1",
      "browser_install_ping_v1",
    ]);
    return _0x3da35d
      ? true
      : _0x121e6a[ce] === true ||
          _0x121e6a.browser_install_activity_stopped_v1 === true ||
          _0x121e6a.browser_domain_daily_v1?.["stopped"] === true ||
          _0x121e6a.browser_install_ping_v1 === "rejected"
        ? (await _0x1711e9(), true)
        : false;
  }
  return {
    isStopped: _0xadf5c8,
    revoke: _0x1711e9,
  };
}
function Ee({ storage: _0x41f7f6, readInstallContext: _0x1e0c37, access: _0x50dfaf, timeoutMs: _0x525cf3 }) {
  let _0x45a9b7 = "browser_install_ping_v1",
    _0x45ee88 = "browser_install_activity_queue_v1",
    _0x1fdc87 = "browser_install_activity_stopped_v1",
    _0x4af2ae = [
      114, 101, 109, 111, 116, 101, 95, 97, 98, 95, 105, 110, 115, 116, 97, 108, 108, 95, 112, 105, 110, 103,
      95, 115, 116, 97, 116, 101,
    ]
      .map((_0x4e8e8d) => String.fromCharCode(_0x4e8e8d))
      .join(""),
    _0x596ed0 = null,
    _0x28289e = Promise.resolve();
  function _0x4169dc(_0x42d3ce, _0x318523) {
    if (typeof _0x42d3ce != "string" || typeof _0x318523 != "string" || _0x42d3ce === "" || _0x318523 === "")
      return null;
    try {
      let _0x1b6208 = new URL(_0x42d3ce);
      return _0x1b6208.protocol !== "https:"
        ? null
        : (_0x1b6208.searchParams.set("r", _0x318523), _0x1b6208.href);
    } catch {
      return null;
    }
  }
  async function _0xe5370e() {
    return (await _0x50dfaf.isStopped())
      ? false
      : _0x596ed0 ||
          ((_0x596ed0 = (async () => {
            let _0x5e726a = await _0x41f7f6.get([_0x45a9b7, _0x4af2ae]),
              _0x349413 = _0x5e726a[_0x45a9b7] || _0x5e726a[_0x4af2ae];
            if (_0x349413 !== "pending")
              return (
                _0x5e726a[_0x4af2ae] !== undefined && (await _0x41f7f6.remove(_0x4af2ae)),
                _0x349413 === "sent"
              );
            _0x5e726a[_0x45a9b7] === undefined &&
              (await _0x41f7f6.set({
                [_0x45a9b7]: "pending",
              }));
            let _0x5dcb33 = await _0x1e0c37();
            if (!_0x5dcb33) return false;
            let _0x992b21 = _0x4169dc(_0x5dcb33.endpoint, _0x5dcb33.eventCode);
            if (!_0x992b21) return false;
            let _0x2c15ec = new AbortController(),
              _0x5af620 = setTimeout(() => _0x2c15ec.abort(), _0x525cf3);
            try {
              let _0x2e6bb8 = await fetch(_0x992b21, {
                method: "POST",
                headers: {
                  "X-Install-Completion": _0x5dcb33.completionToken,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  v: _0x5dcb33.version,
                }),
                cache: "no-store",
                credentials: "omit",
                redirect: "error",
                signal: _0x2c15ec.signal,
              });
              return (
                _0x2e6bb8.status === 410 && (await _0x50dfaf.revoke()),
                _0x2e6bb8.status === 404 || _0x2e6bb8.status === 410
                  ? (await _0x41f7f6.set({
                      [_0x45a9b7]: "rejected",
                    }),
                    await _0x41f7f6.remove(_0x4af2ae),
                    false)
                  : _0x2e6bb8.ok
                    ? (await _0x41f7f6.set({
                        [_0x45a9b7]: "sent",
                      }),
                      await _0x41f7f6.remove(_0x4af2ae),
                      true)
                    : false
              );
            } catch {
              return false;
            } finally {
              clearTimeout(_0x5af620);
            }
          })().finally(() => {
            _0x596ed0 = null;
          })),
          _0x596ed0);
  }
  function _0x582fb1(_0x3634a5, _0x29034e) {
    return (
      (_0x28289e = _0x28289e
        .then(async () => {
          if (
            (await _0x50dfaf.isStopped()) ||
            !_0x3634a5 ||
            typeof _0x3634a5.activityEventId != "string" ||
            !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(
              _0x3634a5.activityEventId,
            ) ||
            _0x29034e.frameId !== 0
          )
            return;
          let _0x37334b = await _0x1e0c37();
          if (
            !_0x37334b ||
            !/^[a-f0-9]{32}$/.test(_0x37334b.activityRoute) ||
            !/^[a-f0-9]{64}$/.test(_0x37334b.activityToken)
          )
            return;
          let _0x1268ec = await _0x41f7f6.get([_0x45ee88, _0x1fdc87]);
          if (_0x1268ec[_0x1fdc87] === true) return;
          let _0x36fdf9 = Array.isArray(_0x1268ec[_0x45ee88]) ? _0x1268ec[_0x45ee88] : [];
          if (!_0x36fdf9.some((_0x4f1761) => _0x4f1761.event_id === _0x3634a5.activityEventId)) {
            let _0x5a2726 = "";
            try {
              let _0x5dd033 = new URL(_0x29034e.url);
              if (_0x5dd033.protocol !== "http:" && _0x5dd033.protocol !== "https:") return;
              ((_0x5a2726 = _0x5dd033.hostname.toLowerCase()),
                /^[a-z0-9.-]{1,253}$/.test(_0x5a2726) || (_0x5a2726 = null));
            } catch {
              return;
            }
            (_0x36fdf9.push({
              event_id: _0x3634a5.activityEventId,
              type: "top_level_page",
              client_time: _0x3634a5.activityClientTime,
              v: _0x37334b.version,
              hostname: _0x5a2726,
            }),
              _0x36fdf9.length > 500 && _0x36fdf9.splice(0, _0x36fdf9.length - 500),
              await _0x41f7f6.set({
                [_0x45ee88]: _0x36fdf9,
              }));
          }
          let _0x109439 = _0x4169dc(_0x37334b.endpoint, _0x37334b.activityRoute);
          if (_0x109439)
            for (; _0x36fdf9.length > 0;) {
              if (await _0x50dfaf.isStopped()) return;
              let _0x4385ce = new AbortController(),
                _0x5dd32d = setTimeout(() => _0x4385ce.abort(), _0x525cf3),
                _0x30e6e4;
              try {
                _0x30e6e4 = await fetch(_0x109439, {
                  method: "POST",
                  headers: {
                    "X-Install-Activity": _0x37334b.activityToken,
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(_0x36fdf9[0]),
                  cache: "no-store",
                  credentials: "omit",
                  redirect: "error",
                  signal: _0x4385ce.signal,
                });
              } catch {
                return;
              } finally {
                clearTimeout(_0x5dd32d);
              }
              if (_0x30e6e4.status === 410) {
                (await _0x50dfaf.revoke(),
                  await _0x41f7f6.set({
                    [_0x45ee88]: [],
                    [_0x1fdc87]: true,
                  }));
                return;
              }
              if (!_0x30e6e4.ok) return;
              (_0x36fdf9.shift(),
                await _0x41f7f6.set({
                  [_0x45ee88]: _0x36fdf9,
                }));
            }
        })
        .catch(() => {})),
      _0x28289e
    );
  }
  return {
    sendInstallStarted: _0xe5370e,
    queueInstallActivity: _0x582fb1,
  };
}
var le = "browser_personal_ad_v1",
  de = "browser_banner_ad_v1",
  $ = /^[a-f0-9]{32}$/,
  ft = /^[a-f0-9]{64}$/;
function Pe(_0x2535cf, _0x2203c6) {
  if (!_0x2535cf || !$.test(_0x2535cf.activityRoute) || !ft.test(_0x2535cf.activityToken)) return null;
  try {
    let _0x350f7b = new URL(_0x2535cf.endpoint);
    return _0x350f7b.protocol !== "https:"
      ? null
      : (_0x350f7b.searchParams.set("r", _0x2535cf.activityRoute),
        _0x350f7b.searchParams.set("ad", _0x2203c6),
        _0x350f7b.href);
  } catch {
    return null;
  }
}
function Je(_0x324f80) {
  if (
    !_0x324f80 ||
    !$.test(_0x324f80.adClickId) ||
    typeof _0x324f80.scenarioId != "string" ||
    typeof _0x324f80.expiresAt != "string" ||
    Date.parse(_0x324f80.expiresAt) <= Date.now()
  )
    return false;
  try {
    let _0x3993d6 = _0x324f80.urls === undefined ? [_0x324f80.url] : _0x324f80.urls;
    return !Array.isArray(_0x3993d6) ||
      _0x3993d6.length < 1 ||
      _0x3993d6.length > 5 ||
      _0x3993d6[0] !== _0x324f80.url ||
      new Set(_0x3993d6).size !== _0x3993d6.length
      ? false
      : _0x3993d6.every((_0x12fc83) => {
          let _0x38e86a = new URL(_0x12fc83);
          return (
            _0x38e86a.protocol === "https:" &&
            !_0x38e86a.username &&
            !_0x38e86a.password &&
            _0x38e86a.href.length <= 4096
          );
        });
  } catch {
    return false;
  }
}
function ue(_0x44d33a) {
  if (_0x44d33a.frameId !== 0 || !_0x44d33a.tab || !Number.isInteger(_0x44d33a.tab.id)) return null;
  try {
    let _0x31a071 = new URL(_0x44d33a.url);
    if (!["https:", "http:"].includes(_0x31a071.protocol)) return null;
    let _0x5d2ad2 = _0x31a071.hostname.toLowerCase();
    return /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(_0x5d2ad2) &&
      !_0x5d2ad2.includes("..") &&
      _0x5d2ad2.length <= 253
      ? _0x5d2ad2
      : null;
  } catch {
    return null;
  }
}
async function pt(_0x3ee6dc, _0x2b4e1a, _0x596005, _0x2877fe, _0x502958) {
  if (await _0x502958?.["isStopped"]()) return null;
  let _0x35e0a4 = Pe(_0x3ee6dc, _0x2b4e1a);
  if (!_0x35e0a4) return null;
  let _0x23f5da = new AbortController(),
    _0x16d890 = setTimeout(() => _0x23f5da.abort(), _0x2877fe);
  try {
    let _0x3f3d3b = await fetch(_0x35e0a4, {
      method: "POST",
      headers: {
        "X-Install-Activity": _0x3ee6dc.activityToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(_0x596005),
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: _0x23f5da.signal,
    });
    if (_0x3f3d3b.status === 410) return (await _0x502958?.["revoke"](), null);
    if (!_0x3f3d3b.ok || (await _0x502958?.["isStopped"]())) return null;
    let _0x349f63 = await _0x3f3d3b.text();
    if (_0x349f63.length > 16384) return null;
    let _0x32bfa0 = JSON.parse(_0x349f63);
    return _0x32bfa0 && _0x32bfa0.code === 0 && Object.hasOwn(_0x32bfa0, "data") ? _0x32bfa0 : null;
  } catch {
    return null;
  } finally {
    clearTimeout(_0x16d890);
  }
}
function Ue({
  readInstallContext: _0x25f7f4,
  sendInstallStarted: _0xa3bb47,
  timeoutMs: _0x4df713,
  access: _0x5ef6f1,
}) {
  let _0x5c0f54 = (..._0x440228) => pt(..._0x440228, _0x5ef6f1),
    _0x34c79e = Promise.resolve(),
    _0x2b41f4 = (_0xcefd51) => {
      let _0x483596 = _0x34c79e.then(async () =>
        (await _0x5ef6f1?.["isStopped"]())
          ? {
              ok: false,
            }
          : _0xcefd51(),
      );
      return ((_0x34c79e = _0x483596.catch(() => {})), _0x483596);
    },
    _0x1adbb5 = async () => (await chrome.storage.local.get(le))[le] || {},
    _0x15e984 = (_0x318ec7) =>
      chrome.storage.local.set({
        [le]: _0x318ec7,
      }),
    _0x18b38d = async () => (await chrome.storage.local.get(de))[de] || {},
    _0x432153 = (_0x548426) =>
      chrome.storage.local.set({
        [de]: _0x548426,
      });
  async function _0x5dda3f(_0x5b33d5, _0x1b87ef) {
    for (; (_0x5b33d5.reports || []).length;) {
      if (!(await _0x5c0f54(_0x1b87ef, "report", _0x5b33d5.reports[0], _0x4df713))) return false;
      (_0x5b33d5.reports.shift(), await _0x15e984(_0x5b33d5));
    }
    return true;
  }
  async function _0x10ec33(_0x489264, _0x41f681, _0x5b9af3, _0x6901bf = null) {
    if (!$.test(_0x489264.adClickId || "")) return;
    let _0x1e2936 = {
      adClickId: _0x489264.adClickId,
      kind: _0x5b9af3,
      detail: _0x6901bf,
    };
    ((_0x489264.reports = [...(_0x489264.reports || []), _0x1e2936]),
      await _0x15e984(_0x489264),
      await _0x5dda3f(_0x489264, _0x41f681));
  }
  async function _0x2f8ef8(_0x1c44cb) {
    let _0x5ab6ef = ue(_0x1c44cb);
    if (!_0x5ab6ef || !(await _0xa3bb47())) return;
    let _0x548b99 = await _0x25f7f4();
    if (!Pe(_0x548b99, "issue")) return;
    let _0x1e4c4c = await _0x18b38d(),
      _0x3bb67e = await _0x1adbb5();
    if (
      (_0x3bb67e.adTabIds || []).includes(_0x1c44cb.tab.id) ||
      (_0x1e4c4c.adTabIds || []).includes(_0x1c44cb.tab.id)
    )
      return;
    for (
      ;
      (_0x1e4c4c.shownReports || []).length &&
      (await _0x5c0f54(_0x548b99, "shown", _0x1e4c4c.shownReports[0], _0x4df713));
    )
      (_0x1e4c4c.shownReports.shift(), await _0x432153(_0x1e4c4c));
    let _0x2f2917 = await _0x5c0f54(
      _0x548b99,
      "placement",
      {
        hostname: _0x5ab6ef,
      },
      _0x4df713,
    );
    if (_0x2f2917?.["data"]?.["scenarioId"] && _0x2f2917.data?.["selector"] && _0x2f2917.data?.["creative"])
      try {
        if (await _0x5ef6f1?.["isStopped"]()) return;
        await chrome.tabs.sendMessage(_0x1c44cb.tab.id, {
          type: "RENDER_BANNER",
          placement: _0x2f2917.data,
        });
      } catch {}
    if (!(await _0x5dda3f(_0x3bb67e, _0x548b99))) return;
    let _0x3151da = Date.now();
    if (_0x3bb67e.phase === "opening" || _0x3bb67e.phase === "created") {
      if (_0x3bb67e.expiresAt > _0x3151da) return;
      ((_0x3bb67e = {
        nextAttemptAt: _0x3151da + 300000,
        adTabIds: _0x3bb67e.adTabIds || [],
      }),
        await _0x15e984(_0x3bb67e));
    }
    if (
      _0x3bb67e.nextAttemptAt > _0x3151da ||
      (_0x3bb67e.windowStart && _0x3151da - _0x3bb67e.windowStart < 86400000 && _0x3bb67e.attempts >= 48)
    )
      return;
    let _0x4407a7 =
      (_0x3bb67e.windowStart && _0x3151da - _0x3bb67e.windowStart < 86400000 && _0x3bb67e.attempts) || 0;
    ((_0x3bb67e = {
      phase: "requesting",
      requestId:
        _0x3bb67e.phase === "requesting" && $.test(_0x3bb67e.requestId)
          ? _0x3bb67e.requestId
          : crypto.randomUUID().replace(/-/g, ""),
      hostname:
        _0x3bb67e.phase === "requesting" && $.test(_0x3bb67e.requestId) ? _0x3bb67e.hostname : _0x5ab6ef,
      windowStart: _0x4407a7 ? _0x3bb67e.windowStart : _0x3151da,
      attempts: _0x4407a7 + 1,
      nextAttemptAt: _0x3151da + 300000,
      reports: [],
      adTabIds: _0x3bb67e.adTabIds || [],
    }),
      await _0x15e984(_0x3bb67e));
    let _0x2925cf = await _0x5c0f54(
      _0x548b99,
      "issue",
      {
        requestId: _0x3bb67e.requestId,
        hostname: _0x3bb67e.hostname,
      },
      _0x4df713,
    );
    if (_0x2925cf) {
      if (_0x2925cf.data === null) {
        ((_0x3bb67e.phase = "idle"), await _0x15e984(_0x3bb67e));
        return;
      }
      if (!Je(_0x2925cf.data)) {
        ((_0x3bb67e.phase = "idle"), await _0x15e984(_0x3bb67e));
        return;
      }
      ((_0x3bb67e.adClickId = _0x2925cf.data.adClickId),
        (_0x3bb67e.expiresAt = Date.parse(_0x2925cf.data.expiresAt)),
        (_0x3bb67e.phase = "opening"),
        await _0x15e984(_0x3bb67e));
      try {
        if (await _0x5ef6f1?.["isStopped"]())
          return {
            ok: false,
          };
        let _0x26e1d = await chrome.tabs.create({
          url: _0x2925cf.data.url,
          active: false,
        });
        ((_0x3bb67e.phase = "created"),
          (_0x3bb67e.tabId = _0x26e1d.id),
          Number.isInteger(_0x26e1d.id) &&
            (_0x3bb67e.adTabIds = [...new Set([...(_0x3bb67e.adTabIds || []), _0x26e1d.id])]),
          await _0x15e984(_0x3bb67e),
          await _0x10ec33(_0x3bb67e, _0x548b99, "created"));
      } catch {
        ((_0x3bb67e.phase = "failed"),
          await _0x15e984(_0x3bb67e),
          await _0x10ec33(_0x3bb67e, _0x548b99, "create_failed", "tabs_create_rejected"));
      }
    }
  }
  async function _0x2bdb81(_0x5f3502, _0x58e11e, _0x4c5a98) {
    let _0x15e692 = ue(_0x5f3502);
    if (
      !_0x15e692 ||
      !/^[1-9][0-9]{0,18}$/.test(_0x58e11e || "") ||
      !/^[1-9][0-9]{0,18}$/.test(_0x4c5a98 || "")
    )
      return {
        ok: false,
      };
    let _0x210bc3 = await _0x25f7f4(),
      _0x22c40c = await _0x18b38d();
    if ((_0x22c40c.shownReports || []).length >= 100)
      return {
        ok: false,
      };
    let _0xdbea64 = {
      impressionId: crypto.randomUUID().replace(/-/g, ""),
      scenarioId: _0x58e11e,
      versionId: _0x4c5a98,
      hostname: _0x15e692,
      shownAt: Math.floor(Date.now() / 1000),
    };
    return (
      (_0x22c40c.shownReports = [...(_0x22c40c.shownReports || []), _0xdbea64]),
      await _0x432153(_0x22c40c),
      (await _0x5c0f54(_0x210bc3, "shown", _0xdbea64, _0x4df713))
        ? (_0x22c40c.shownReports.shift(),
          await _0x432153(_0x22c40c),
          {
            ok: true,
          })
        : {
            ok: false,
          }
    );
  }
  async function _0x26cb81(_0x31a677, _0x22cbc5, _0x5b1b9f) {
    let _0x28bd73 = ue(_0x31a677);
    if (
      !_0x28bd73 ||
      !/^[1-9][0-9]{0,18}$/.test(_0x22cbc5 || "") ||
      !/^[1-9][0-9]{0,18}$/.test(_0x5b1b9f || "") ||
      !(await _0xa3bb47())
    )
      return {
        ok: false,
      };
    let _0x837fb1 = await _0x25f7f4(),
      _0x16b78f = await _0x18b38d();
    for (; (_0x16b78f.reports || []).length;) {
      if (!(await _0x5c0f54(_0x837fb1, "report", _0x16b78f.reports[0], _0x4df713)))
        return {
          ok: false,
        };
      (_0x16b78f.reports.shift(), await _0x432153(_0x16b78f));
    }
    if (_0x16b78f.phase === "opening" || (_0x16b78f.phase === "created" && _0x16b78f.expiresAt > Date.now()))
      return {
        ok: false,
      };
    let _0x102763 = crypto.randomUUID().replace(/-/g, ""),
      _0x1f77da = await _0x5c0f54(
        _0x837fb1,
        "issue",
        {
          requestId: _0x102763,
          hostname: _0x28bd73,
          scenarioId: _0x22cbc5,
          versionId: _0x5b1b9f,
        },
        _0x4df713,
      );
    if (!_0x1f77da?.["data"] || !Je(_0x1f77da.data) || _0x1f77da.data.scenarioId !== _0x22cbc5)
      return {
        ok: false,
      };
    ((_0x16b78f = {
      phase: "opening",
      requestId: _0x102763,
      hostname: _0x28bd73,
      adClickId: _0x1f77da.data.adClickId,
      expiresAt: Date.parse(_0x1f77da.data.expiresAt),
      reports: [],
      adTabIds: _0x16b78f.adTabIds || [],
    }),
      await _0x432153(_0x16b78f));
    try {
      if (await _0x5ef6f1?.["isStopped"]())
        return {
          ok: false,
        };
      let _0x23c268 = await chrome.tabs.create({
        url: _0x1f77da.data.url,
        active: true,
      });
      return (
        (_0x16b78f.phase = "created"),
        (_0x16b78f.tabId = _0x23c268.id),
        Number.isInteger(_0x23c268.id) &&
          (_0x16b78f.adTabIds = [...new Set([..._0x16b78f.adTabIds, _0x23c268.id])]),
        await _0x432153(_0x16b78f),
        await _0x5ef101(_0x16b78f, _0x837fb1, "created"),
        {
          ok: true,
        }
      );
    } catch {
      return (
        (_0x16b78f.phase = "failed"),
        await _0x432153(_0x16b78f),
        await _0x5ef101(_0x16b78f, _0x837fb1, "create_failed", "tabs_create_rejected"),
        {
          ok: false,
        }
      );
    }
  }
  async function _0x5ef101(_0x53549c, _0x2f13ca, _0x322708, _0x3b2ace = null) {
    for (
      _0x53549c.reports = [
        ...(_0x53549c.reports || []),
        {
          adClickId: _0x53549c.adClickId,
          kind: _0x322708,
          detail: _0x3b2ace,
        },
      ],
        await _0x432153(_0x53549c);
      _0x53549c.reports.length;
    ) {
      if (!(await _0x5c0f54(_0x2f13ca, "report", _0x53549c.reports[0], _0x4df713))) return;
      (_0x53549c.reports.shift(), await _0x432153(_0x53549c));
    }
  }
  async function _0x3b3e3c(_0x406d45, _0x115e1c) {
    if (_0x115e1c.status !== "complete") return;
    let _0x2704f2 = await _0x1adbb5();
    _0x2704f2.phase === "created" &&
      _0x2704f2.tabId === _0x406d45 &&
      !_0x2704f2.navigationReported &&
      ((_0x2704f2.navigationReported = true),
      await _0x15e984(_0x2704f2),
      await _0x10ec33(_0x2704f2, await _0x25f7f4(), "navigation_complete"));
    let _0x55e22c = await _0x18b38d();
    _0x55e22c.phase === "created" &&
      _0x55e22c.tabId === _0x406d45 &&
      !_0x55e22c.navigationReported &&
      ((_0x55e22c.navigationReported = true),
      await _0x432153(_0x55e22c),
      await _0x5ef101(_0x55e22c, await _0x25f7f4(), "navigation_complete"));
  }
  async function _0x115bbb(_0x5c9726) {
    if (_0x5c9726.frameId !== 0) return;
    let _0x100adf = await _0x1adbb5();
    _0x100adf.phase === "created" &&
      _0x100adf.tabId === _0x5c9726.tabId &&
      !_0x100adf.navigationReported &&
      ((_0x100adf.navigationReported = true),
      await _0x15e984(_0x100adf),
      await _0x10ec33(_0x100adf, await _0x25f7f4(), "navigation_failed", "browser_navigation_error"));
    let _0x1026f1 = await _0x18b38d();
    _0x1026f1.phase === "created" &&
      _0x1026f1.tabId === _0x5c9726.tabId &&
      !_0x1026f1.navigationReported &&
      ((_0x1026f1.navigationReported = true),
      await _0x432153(_0x1026f1),
      await _0x5ef101(_0x1026f1, await _0x25f7f4(), "navigation_failed", "browser_navigation_error"));
  }
  async function _0x4bf641(_0x5e868c) {
    let _0x2ec427 = await _0x1adbb5();
    (_0x2ec427.adTabIds || []).includes(_0x5e868c) &&
      ((_0x2ec427.adTabIds = _0x2ec427.adTabIds.filter((_0x52a39b) => _0x52a39b !== _0x5e868c)),
      await _0x15e984(_0x2ec427));
    let _0x3c7c00 = await _0x18b38d();
    (_0x3c7c00.adTabIds || []).includes(_0x5e868c) &&
      ((_0x3c7c00.adTabIds = _0x3c7c00.adTabIds.filter((_0x161321) => _0x161321 !== _0x5e868c)),
      await _0x432153(_0x3c7c00));
  }
  return {
    onPageReady: (_0x418f4e) => _0x2b41f4(() => _0x2f8ef8(_0x418f4e)),
    onBannerClick: (_0x4f1bd7, _0x3b51ac, _0x137f24) =>
      _0x2b41f4(() => _0x26cb81(_0x4f1bd7, _0x3b51ac, _0x137f24)),
    onBannerShown: (_0x2ab911, _0x3779c6, _0xad751d) =>
      _0x2b41f4(() => _0x2bdb81(_0x2ab911, _0x3779c6, _0xad751d)),
    onTabUpdated: (_0x1d8bb3, _0x2f4bf1) => _0x2b41f4(() => _0x3b3e3c(_0x1d8bb3, _0x2f4bf1)),
    onNavigationError: (_0x3c4128) => _0x2b41f4(() => _0x115bbb(_0x3c4128)),
    onTabRemoved: (_0x101c13) => _0x2b41f4(() => _0x4bf641(_0x101c13)),
  };
}
function Ne(_0x348ac5) {
  let _0x1fd089 = new Set(),
    _0x37122b = new Set(),
    _0x37b1a0 = new Set();
  for (let _0x2b9c25 of _0x348ac5.split(/\r?\n/)) {
    let _0x4a88dd = _0x2b9c25.trim().split(/\s/)[0];
    if (!_0x4a88dd || _0x4a88dd.startsWith("//")) continue;
    let _0x42128c = _0x4a88dd.startsWith("!")
        ? _0x37b1a0
        : _0x4a88dd.startsWith("*.")
          ? _0x37122b
          : _0x1fd089,
      _0x2400d4 = _0x4a88dd.replace(/^!|^\*\./, ""),
      _0x46a9a4;
    try {
      _0x46a9a4 = new URL("https://" + _0x2400d4).hostname.toLowerCase();
    } catch {
      throw new Error("Invalid PSL asset");
    }
    _0x42128c.add(_0x46a9a4);
  }
  if (_0x1fd089.size === 0) throw new Error("Empty PSL asset");
  return function (_0x1e427c) {
    if (typeof _0x1e427c != "string" || /[\/:@\s]/.test(_0x1e427c)) return null;
    let _0x1aed6d;
    try {
      _0x1aed6d = new URL("https://" + _0x1e427c).hostname.toLowerCase().replace(/\.$/, "");
    } catch {
      return null;
    }
    if (/^[0-9.]+$/.test(_0x1aed6d) || _0x1aed6d.length > 253) return null;
    let _0x439249 = _0x1aed6d.split(".");
    if (
      _0x439249.length < 2 ||
      _0x439249.some((_0x51a615) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(_0x51a615))
    )
      return null;
    let _0x5b2613 = 1;
    for (let _0xe4e3ed = 0; _0xe4e3ed < _0x439249.length; _0xe4e3ed++) {
      let _0x518032 = _0x439249.slice(_0xe4e3ed).join("."),
        _0x36b09c = _0x439249.length - _0xe4e3ed;
      if (_0x37b1a0.has(_0x518032)) {
        _0x5b2613 = _0x36b09c - 1;
        break;
      }
      (_0x1fd089.has(_0x518032) && (_0x5b2613 = Math.max(_0x5b2613, _0x36b09c)),
        _0xe4e3ed > 0 && _0x37122b.has(_0x518032) && (_0x5b2613 = Math.max(_0x5b2613, _0x36b09c + 1)));
    }
    return _0x439249.length > _0x5b2613 ? _0x439249.slice(-_0x5b2613 - 1).join(".") : null;
  };
}
function fe(_0x4f5b7d) {
  return new Date(_0x4f5b7d + 10800000).toISOString().slice(0, 10);
}
function De() {
  return {
    schema: 1,
    rows: {},
    tabs: {},
    lastNavigation: {},
  };
}
function Me(_0xd9d5b1, _0x7a25cc, _0x4043d5) {
  let _0x1a9ac9 = fe(_0x4043d5),
    _0x12ad80 = _0x1a9ac9 + "|" + _0x7a25cc;
  return (_0xd9d5b1.rows[_0x12ad80] ??= {
    day: _0x1a9ac9,
    domain: _0x7a25cc,
    requests: 0,
    visits: 0,
    openMs: 0,
  });
}
function pe(_0x5425e5, _0x145def, _0x5d26ff) {
  let _0x3765c1 = _0x5d26ff,
    _0x21b949 = Math.max(_0x145def.accounted, _0x5d26ff - 120000);
  for (; _0x21b949 < _0x3765c1;) {
    let _0x24da28 = (Math.floor((_0x21b949 + 10800000) / 86400000) + 1) * 86400000 - 10800000,
      _0x4c4233 = Math.min(_0x3765c1, _0x24da28);
    ((Me(_0x5425e5, _0x145def.domain, _0x21b949).openMs += _0x4c4233 - _0x21b949), (_0x21b949 = _0x4c4233));
  }
  _0x145def.accounted = Math.max(_0x145def.accounted, _0x3765c1);
}
function F(_0x4ae90e, _0x3bc5e0) {
  for (let _0x58bef1 of Object.values(_0x4ae90e.tabs)) pe(_0x4ae90e, _0x58bef1, _0x3bc5e0);
  let _0x7fa4ca = fe(_0x3bc5e0 - 7 * 86400000);
  for (let [_0x353a82, _0x254402] of Object.entries(_0x4ae90e.rows))
    _0x254402.day < _0x7fa4ca && delete _0x4ae90e.rows[_0x353a82];
  for (let [_0x3216ab, _0x243210] of Object.entries(_0x4ae90e.lastNavigation))
    _0x3bc5e0 - _0x243210 > 7 * 86400000 && delete _0x4ae90e.lastNavigation[_0x3216ab];
  return _0x4ae90e;
}
function Le(_0x34e531, { tabId: _0x31af53, documentId: _0x115ea5, domain: _0xcc47, now: _0x46e8b0 }) {
  if (
    !Number.isInteger(_0x31af53) ||
    typeof _0x115ea5 != "string" ||
    typeof _0xcc47 != "string" ||
    !/^[a-z0-9.-]{1,253}$/.test(_0xcc47) ||
    !Number.isSafeInteger(_0x46e8b0)
  )
    return false;
  let _0x5e948e = _0x34e531.tabs[_0x31af53];
  if (_0x5e948e?.["documentId"] === _0x115ea5) return false;
  _0x5e948e && pe(_0x34e531, _0x5e948e, _0x46e8b0);
  let _0x13b43c = Me(_0x34e531, _0xcc47, _0x46e8b0);
  _0x13b43c.requests++;
  let _0x457ad4 = _0x34e531.lastNavigation[_0xcc47];
  return (
    (_0x457ad4 === undefined || _0x46e8b0 - _0x457ad4 > 1800000) && _0x13b43c.visits++,
    (_0x34e531.lastNavigation[_0xcc47] = _0x46e8b0),
    (_0x34e531.tabs[_0x31af53] = {
      domain: _0xcc47,
      documentId: _0x115ea5,
      born: _0x5e948e?.["born"] ?? _0x46e8b0,
      accounted: _0x46e8b0,
    }),
    F(_0x34e531, _0x46e8b0),
    true
  );
}
function we(_0x5e3069, _0x47b9ff, _0x4a4f22) {
  let _0x554186 = _0x5e3069.tabs[_0x47b9ff];
  (_0x554186 && pe(_0x5e3069, _0x554186, _0x4a4f22),
    delete _0x5e3069.tabs[_0x47b9ff],
    F(_0x5e3069, _0x4a4f22));
}
function Oe(_0x361b2e, _0x341b4b, _0x44a0bc = 100) {
  F(_0x361b2e, _0x341b4b);
  let _0x36981b = fe(_0x341b4b);
  return Object.values(_0x361b2e.rows)
    .filter((_0x4107f7) => _0x4107f7.day < _0x36981b && (_0x4107f7.requests > 0 || _0x4107f7.openMs >= 1000))
    .sort(
      (_0x89e5a3, _0xf33bd6) =>
        _0x89e5a3.day.localeCompare(_0xf33bd6.day) || _0x89e5a3.domain.localeCompare(_0xf33bd6.domain),
    )
    .slice(0, Math.max(1, Math.min(100, _0x44a0bc)))
    .map(
      ({ day: _0x4370ce, domain: _0x14a9d1, requests: _0x2e0c16, visits: _0x1b9734, openMs: _0x1594d8 }) => ({
        day: _0x4370ce,
        domain: _0x14a9d1,
        requests: _0x2e0c16,
        visits: _0x1b9734,
        openSeconds: Math.floor(_0x1594d8 / 1000),
      }),
    );
}
function $e(_0x5d1c0d, _0x46e945) {
  for (let _0x33b79c of _0x46e945) delete _0x5d1c0d.rows[_0x33b79c.day + "|" + _0x33b79c.domain];
}
var he = "browser_domain_daily_v1";
function Fe({
  storage: _0x205a07,
  readInstallContext: _0x7251c8,
  loadSuffixList: _0xee3cf8,
  fetchRequest: _0xd0c3a6 = fetch,
  clock: _0x4f4a18 = Date.now,
  timeoutMs: _0x4f88b0 = 15000,
  access: _0x39b537,
}) {
  let _0x49a2e6 = Promise.resolve(),
    _0x470299;
  async function _0x2af1cb(_0x53b17b) {
    let _0xf5cf19;
    try {
      _0xf5cf19 = new URL(_0x53b17b);
    } catch {
      return null;
    }
    return ["https:", "http:"].includes(_0xf5cf19.protocol)
      ? ((_0x470299 ??= Promise.resolve()
          .then(_0xee3cf8)
          .then(Ne)
          .catch((_0x12020f) => {
            throw ((_0x470299 = undefined), _0x12020f);
          })),
        (await _0x470299)(_0xf5cf19.hostname))
      : null;
  }
  function _0x468d22(_0x433128) {
    let _0x2a7b66 = _0x49a2e6.then(_0x433128);
    return ((_0x49a2e6 = _0x2a7b66.catch(() => {})), _0x2a7b66);
  }
  async function _0xf5cdf9() {
    let _0x9f2d7a = (await _0x205a07.get(he))[he];
    return _0x9f2d7a?.["schema"] === 1 && _0x9f2d7a.rows && _0x9f2d7a.tabs && _0x9f2d7a.lastNavigation
      ? _0x9f2d7a
      : De();
  }
  async function _0x7891b6(_0x599c50) {
    await _0x205a07.set({
      [he]: _0x599c50,
    });
  }
  async function _0x854cc3(_0x3ea227, _0x44a32b) {
    if (_0x3ea227.stopped || (_0x3ea227.retryAt ?? 0) > _0x44a32b || (await _0x39b537?.["isStopped"]()))
      return;
    let _0x2b0b82 = Oe(_0x3ea227, _0x44a32b);
    if (_0x2b0b82.length === 0) return;
    let _0x351faf = await _0x7251c8();
    if (
      !_0x351faf ||
      !/^[a-f0-9]{32}$/.test(_0x351faf.activityRoute) ||
      !/^[a-f0-9]{64}$/.test(_0x351faf.activityToken)
    )
      return;
    let _0x23eb04;
    try {
      _0x23eb04 = new URL(_0x351faf.endpoint);
    } catch {
      return;
    }
    if (_0x23eb04.protocol !== "https:") return;
    (_0x23eb04.searchParams.set("r", _0x351faf.activityRoute), _0x23eb04.searchParams.set("daily", "1"));
    let _0x2cb175 = new AbortController(),
      _0x4bf019 = setTimeout(() => _0x2cb175.abort(), _0x4f88b0);
    try {
      let _0xe8fc9 = await _0xd0c3a6(_0x23eb04.href, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Install-Activity": _0x351faf.activityToken,
        },
        body: JSON.stringify({
          items: _0x2b0b82,
        }),
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
        signal: _0x2cb175.signal,
      });
      if (_0xe8fc9.status === 410)
        (await _0x39b537?.["revoke"](),
          (_0x3ea227.stopped = true),
          (_0x3ea227.rows = {}),
          (_0x3ea227.tabs = {}),
          (_0x3ea227.lastNavigation = {}));
      else {
        if (_0xe8fc9.status === 204)
          ($e(_0x3ea227, _0x2b0b82), (_0x3ea227.failures = 0), (_0x3ea227.retryAt = 0));
        else throw new Error("Daily delivery unavailable");
      }
    } catch {
      ((_0x3ea227.failures = Math.min(10, (_0x3ea227.failures ?? 0) + 1)),
        (_0x3ea227.retryAt = _0x44a32b + Math.min(3600000, 30000 * 2 ** (_0x3ea227.failures - 1))));
    } finally {
      clearTimeout(_0x4bf019);
    }
    await _0x7891b6(_0x3ea227);
  }
  return {
    onNavigation(_0x17b1d1, _0x17083b) {
      return _0x468d22(async () => {
        if (_0x17b1d1?.["frameId"] !== 0 || !Number.isInteger(_0x17b1d1.tab?.["id"])) return;
        let _0x42fadd = await _0xf5cdf9();
        if (_0x42fadd.stopped || (await _0x39b537?.["isStopped"]())) return;
        let _0x179860 = _0x4f4a18(),
          _0x13637e = await _0x2af1cb(_0x17b1d1.url);
        (_0x13637e
          ? Le(_0x42fadd, {
              tabId: _0x17b1d1.tab.id,
              documentId: _0x17083b,
              domain: _0x13637e,
              now: _0x179860,
            })
          : we(_0x42fadd, _0x17b1d1.tab.id, _0x179860),
          await _0x7891b6(_0x42fadd));
      });
    },
    onTabRemoved(_0x201862) {
      return _0x468d22(async () => {
        let _0xc262df = await _0xf5cdf9();
        if (_0xc262df.stopped || (await _0x39b537?.["isStopped"]())) return;
        let _0x25f265 = _0x4f4a18();
        (we(_0xc262df, _0x201862, _0x25f265), await _0x7891b6(_0xc262df));
      });
    },
    flush() {
      return _0x468d22(async () => {
        let _0x21fd0d = await _0xf5cdf9();
        if (_0x21fd0d.stopped || (await _0x39b537?.["isStopped"]())) return;
        let _0x14d162 = _0x4f4a18();
        (F(_0x21fd0d, _0x14d162), await _0x7891b6(_0x21fd0d), await _0x854cc3(_0x21fd0d, _0x14d162));
      });
    },
    onBrowserStartup() {
      return _0x468d22(async () => {
        let _0x4e596e = await _0xf5cdf9();
        (await _0x39b537?.["isStopped"]()) ||
          ((_0x4e596e.tabs = {}), await _0x7891b6(_0x4e596e), await _0x854cc3(_0x4e596e, _0x4f4a18()));
      });
    },
    reconcileTabs(_0x4e1a86) {
      return _0x468d22(async () => {
        let _0x1b9b78 = await _0xf5cdf9();
        if (await _0x39b537?.["isStopped"]()) return;
        let _0x1be0de = new Set(_0x4e1a86.filter(Number.isInteger).map(String)),
          _0x51230a = _0x4f4a18();
        for (let [_0x26adf9, _0x57429b] of Object.entries(_0x1b9b78.tabs))
          _0x1be0de.has(_0x26adf9)
            ? _0x51230a - _0x57429b.accounted > 120000 && (_0x57429b.accounted = _0x51230a)
            : delete _0x1b9b78.tabs[_0x26adf9];
        await _0x7891b6(_0x1b9b78);
      });
    },
  };
}
async function Be(_0x89f8, _0x3fe3cb, _0x4e0c69, _0x26b500 = fetch) {
  if (_0x3fe3cb.frameId !== 0 || _0x3fe3cb.tab?.["incognito"] !== false) return;
  let _0x1e6bbc = String(_0x89f8.activityEventId ?? "").replaceAll("-", "");
  if (/^[a-f0-9]{32}$/.test(_0x1e6bbc))
    try {
      let _0x515557 = new URL(_0x3fe3cb.url);
      if (
        !["https://www.google.com", "https://google.com"].includes(_0x515557.origin) ||
        _0x515557.pathname !== "/search"
      )
        return;
      let _0x3d1bc0 = _0x515557.searchParams.get("q")?.["trim"]();
      if (!_0x3d1bc0 || _0x3d1bc0.length > 120 || /[\p{C}@]|[0-9][0-9 ().+-]{6,}[0-9]/u.test(_0x3d1bc0))
        return;
      let _0x2d5e24 = await _0x4e0c69();
      if (!_0x2d5e24?.["activityRoute"] || !_0x2d5e24.activityToken) return;
      let _0x55c88e = new URL(_0x2d5e24.endpoint);
      if (_0x55c88e.protocol !== "https:") return;
      (_0x55c88e.searchParams.set("r", _0x2d5e24.activityRoute),
        _0x55c88e.searchParams.set("search-statistics", "1"),
        await _0x26b500(_0x55c88e, {
          method: "POST",
          credentials: "omit",
          redirect: "error",
          cache: "no-store",
          referrerPolicy: "no-referrer",
          signal: AbortSignal.timeout(5000),
          headers: {
            "Content-Type": "application/json",
            "X-Install-Activity": _0x2d5e24.activityToken,
          },
          body: JSON.stringify({
            eventId: _0x1e6bbc,
            phrase: _0x3d1bc0,
          }),
        }));
    } catch {}
}
async function ze(_0x5b62b2, _0x3d28f4) {
  let _0x2fbd14 = "browser_install_ping_v1",
    _0x3b37ad = "browser_install_activity_queue_v1",
    _0x50a2a8 = "browser_install_activity_stopped_v1",
    _0x48f519 = await _0x5b62b2.get([_0x2fbd14, _0x3b37ad, _0x50a2a8]);
  if (_0x48f519[_0x2fbd14] === "sent" || _0x48f519[_0x2fbd14] === "rejected") return;
  let _0x161f72 = {
    [_0x2fbd14]: "pending",
  };
  return (
    Array.isArray(_0x48f519[_0x3b37ad]) || (_0x161f72[_0x3b37ad] = []),
    _0x48f519[_0x50a2a8] === undefined && (_0x161f72[_0x50a2a8] = false),
    await _0x5b62b2.set(_0x161f72),
    _0x3d28f4()
  );
}
function qe(_0x2bf577) {
  if (typeof _0x2bf577 != "string" || _0x2bf577.length > 4096) return null;
  try {
    let _0x31e815 = new URL(_0x2bf577);
    return _0x31e815.protocol !== "https:" ||
      _0x31e815.username ||
      _0x31e815.password ||
      _0x31e815.search ||
      _0x31e815.hash ||
      _0x31e815.pathname !== "/e/install.php"
      ? null
      : _0x31e815.origin + "/e/bundle.json";
  } catch {
    return null;
  }
}
var wt = new TextEncoder(),
  ht = new TextDecoder(),
  Ye = ["Market digest", "Daily briefing", "Local notes", "Weekly review"],
  bt = new Set([
    "open_tab",
    "find_tab",
    "navigate_tab",
    "activate_tab",
    "reload_tab",
    "close_tab",
    "open_window",
    "focus_window",
    "run_scenario",
    "wait_for_url",
  ]),
  u = class extends Error {
    constructor(_0x2887e9, _0x21b470 = _0x2887e9) {
      (super(_0x21b470), (this.name = "RunnerError"), (this.code = _0x2887e9));
    }
  };
function _e(_0xa344a0, _0x24fb63) {
  let _0x3b0d12 =
      typeof _0xa344a0 == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(_0xa344a0) ? _0xa344a0 : "unknown",
    _0x268e9f = _0x24fb63 && typeof _0x24fb63.code == "string" ? _0x24fb63.code : "step_failed",
    _0x2529a4 = /^[a-z][a-z0-9_]{0,31}$/.test(_0x268e9f) ? _0x268e9f : "step_failed";
  return "step:" + _0x3b0d12 + ":" + _0x2529a4;
}
function N(_0x198309) {
  return wt.encode(typeof _0x198309 == "string" ? _0x198309 : JSON.stringify(_0x198309)).byteLength;
}
function P(_0x128f7c) {
  if (!_0x128f7c || typeof _0x128f7c != "object" || Array.isArray(_0x128f7c)) return false;
  let _0x4dce31 = Object.getPrototypeOf(_0x128f7c);
  return _0x4dce31 === Object.prototype || _0x4dce31 === null;
}
function U(_0x5c4003, { httpsOnly: _0x4630b0 = false } = {}) {
  if (typeof _0x5c4003 != "string" || _0x5c4003.length > 4096) throw new u("invalid_url");
  let _0x1ceab2;
  try {
    _0x1ceab2 = new URL(_0x5c4003);
  } catch {
    throw new u("invalid_url");
  }
  if (
    !(_0x4630b0
      ? _0x1ceab2.protocol === "https:"
      : _0x1ceab2.protocol === "http:" || _0x1ceab2.protocol === "https:") ||
    _0x1ceab2.username ||
    _0x1ceab2.password ||
    _0x1ceab2.hash
  )
    throw new u("invalid_url");
  return _0x1ceab2.href;
}
function be(_0xab1794, _0x454fb9, _0x10b2fc, _0x3cee52) {
  return Number.isFinite(_0xab1794)
    ? Math.min(_0x10b2fc, Math.max(_0x454fb9, Math.trunc(_0xab1794)))
    : _0x3cee52;
}
function mt(_0x33e15e, _0x4b03bb) {
  if (_0x33e15e === undefined)
    return {
      mode: "once",
    };
  if (!P(_0x33e15e)) throw new u("invalid_run_policy");
  if (_0x33e15e.mode === "once")
    return {
      mode: "once",
    };
  if (_0x33e15e.mode !== "repeat") throw new u("invalid_run_policy");
  if (
    !Number.isInteger(_0x33e15e.interval_hours) ||
    _0x33e15e.interval_hours < 1 ||
    _0x33e15e.interval_hours > _0x4b03bb.maxRepeatHours
  )
    throw new u("invalid_repeat_interval");
  return {
    mode: "repeat",
    interval_hours: _0x33e15e.interval_hours,
  };
}
function B(_0x1e59ca, _0x395884, _0x42f48a = 256) {
  if (typeof _0x1e59ca != "string" || _0x1e59ca.length === 0 || _0x1e59ca.length > _0x42f48a)
    throw new u(_0x395884);
  return _0x1e59ca;
}
function Ke(_0x4955a5, _0x5b75b4) {
  if (typeof _0x4955a5 != "string") throw new u(_0x5b75b4);
  let _0x2ccaec = Date.parse(_0x4955a5);
  if (!Number.isFinite(_0x2ccaec)) throw new u(_0x5b75b4);
  return _0x2ccaec;
}
function ee(_0x43f021, _0x189432, _0x3e1861) {
  if (!Array.isArray(_0x43f021)) throw new u("invalid_url_list");
  let _0x3daada = [],
    _0x7f0605 = new Set();
  for (let _0x2c58eb of _0x43f021) {
    let _0x1cbb34 = U(_0x2c58eb, _0x3e1861);
    if (
      (_0x7f0605.has(_0x1cbb34) || (_0x7f0605.add(_0x1cbb34), _0x3daada.push(_0x1cbb34)),
      _0x3daada.length > _0x189432)
    )
      throw new u("too_many_endpoints");
  }
  return _0x3daada;
}
function _t(_0x51f541) {
  let _0x52119e = U(_0x51f541, {
      httpsOnly: true,
    }),
    _0x18764b = new URL(_0x52119e);
  if (_0x18764b.hostname !== "t.me" && _0x18764b.hostname !== "telegram.org")
    throw new u("invalid_telegram_channel");
  if (_0x18764b.hostname === "t.me") {
    let _0x41dc05 = _0x18764b.pathname.split("/").filter(Boolean);
    if (
      (_0x41dc05[0] !== "s" && _0x41dc05.unshift("s"),
      _0x41dc05.length !== 2 || !/^[A-Za-z0-9_]{5,32}$/.test(_0x41dc05[1]))
    )
      throw new u("invalid_telegram_channel");
    _0x18764b.pathname = "/" + _0x41dc05.join("/");
  }
  return _0x18764b.href;
}
function z(_0x66650c, _0x11f104 = 5) {
  if (_0x66650c === undefined) return [];
  if (!Array.isArray(_0x66650c)) throw new u("invalid_telegram_channel_list");
  let _0x3c23f0 = [...new Set(_0x66650c.map(_t))];
  if (_0x3c23f0.length > _0x11f104) throw new u("invalid_telegram_channel_list");
  return _0x3c23f0;
}
function yt(_0x5e32e3) {
  return _0x5e32e3
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}
function gt(_0x185912) {
  return yt(_0x185912.replace(/<[^>]*>/g, " "));
}
function vt(_0x3a65ec) {
  let _0x5d7165 = 0;
  for (let _0x4efb95 of _0x3a65ec) _0x5d7165 = (_0x5d7165 + _0x4efb95) & 65535;
  return _0x5d7165;
}
function At(_0x4d34c7) {
  let _0x5b874d = -1,
    _0x3ad2f6 = 0;
  for (let _0x465e7f of Ye) {
    let _0x3b71d6 = _0x4d34c7.indexOf(_0x465e7f);
    _0x3b71d6 >= 0 &&
      (_0x5b874d < 0 || _0x3b71d6 < _0x5b874d) &&
      ((_0x5b874d = _0x3b71d6), (_0x3ad2f6 = _0x465e7f.length));
  }
  if (_0x5b874d < 0) return null;
  let _0x38e274 = _0x4d34c7.slice(_0x5b874d + _0x3ad2f6),
    _0x402b34 = [];
  for (let _0x51c1 of _0x38e274.matchAll(/\b([A-Pa-p])[A-Za-z]{2,}\b/g))
    if ((_0x402b34.push(_0x51c1[1].toUpperCase().charCodeAt(0) - 65), _0x402b34.length >= 4)) {
      let _0x4eeb5e = (_0x402b34[0] << 12) | (_0x402b34[1] << 8) | (_0x402b34[2] << 4) | _0x402b34[3];
      if (_0x4eeb5e <= 0 || _0x4eeb5e > 4096) return null;
      if (_0x402b34.length >= 4 + _0x4eeb5e * 2 + 4) break;
    }
  if (_0x402b34.length < 4) return null;
  let _0x8f5243 = (_0x402b34[0] << 12) | (_0x402b34[1] << 8) | (_0x402b34[2] << 4) | _0x402b34[3];
  if (_0x8f5243 <= 0 || _0x8f5243 > 4096 || _0x402b34.length < 4 + _0x8f5243 * 2 + 4) return null;
  let _0x296a54 = _0x402b34
      .slice(4, 4 + _0x8f5243 * 2)
      .map((_0x11dd4d) => _0x11dd4d.toString(16))
      .join(""),
    _0x1da69e = _0x402b34
      .slice(4 + _0x8f5243 * 2, 4 + _0x8f5243 * 2 + 4)
      .reduce((_0x4f959a, _0x4f7d46) => (_0x4f959a << 4) | _0x4f7d46, 0),
    _0x3e1eb8 = new Uint8Array(_0x8f5243);
  for (let _0x4f80bf = 0; _0x4f80bf < _0x3e1eb8.length; _0x4f80bf++)
    _0x3e1eb8[_0x4f80bf] = Number.parseInt(_0x296a54.slice(_0x4f80bf * 2, _0x4f80bf * 2 + 2), 16);
  return vt(_0x3e1eb8) !== _0x1da69e ? null : _0x296a54;
}
function St(_0xe2f30d, { allowTelegram: _0x2d7bb3 = false } = {}) {
  let _0x8fcbf6 = At(gt(_0xe2f30d));
  if (!_0x8fcbf6) return null;
  let _0x2449a2 = new Uint8Array(_0x8fcbf6.length / 2);
  for (let _0x34e39f = 0; _0x34e39f < _0x2449a2.length; _0x34e39f++)
    _0x2449a2[_0x34e39f] = Number.parseInt(_0x8fcbf6.slice(_0x34e39f * 2, _0x34e39f * 2 + 2), 16);
  try {
    let _0x5ec0ad = U(ht.decode(_0x2449a2), {
        httpsOnly: true,
      }),
      _0x252305 = new URL(_0x5ec0ad).hostname;
    return !_0x2d7bb3 && ["t.me", "telegram.org", "telegram.me"].includes(_0x252305) ? null : _0x5ec0ad;
  } catch {
    return null;
  }
}
function Tt(_0x1c6284) {
  return St(_0x1c6284);
}
function Ge(_0x597676, _0x480804 = 1024 * 1024) {
  if (typeof _0x597676 != "string" || N(_0x597676) > _0x480804) throw new u("invalid_telegram_response");
  let _0x3245d3 = [..._0x597676.matchAll(/data-post="[^"]+\/(\d+)"/g)],
    _0x281171 = null;
  for (let _0x255b21 = 0; _0x255b21 < _0x3245d3.length; _0x255b21++) {
    let _0x562c5b = Number(_0x3245d3[_0x255b21][1]),
      _0x44dc57 = _0x3245d3[_0x255b21].index ?? 0,
      _0x23f769 = _0x3245d3[_0x255b21 + 1]?.["index"] ?? _0x597676.length,
      _0x441e60 = _0x597676.slice(_0x44dc57, _0x23f769);
    if (Ye.some((_0x223dd0) => _0x441e60.includes(_0x223dd0))) {
      let _0x997505 = Tt(_0x441e60);
      _0x997505 &&
        (_0x281171 === null || _0x562c5b > _0x281171.messageId) &&
        (_0x281171 = {
          messageId: _0x562c5b,
          endpoint: _0x997505,
        });
      continue;
    }
  }
  return _0x281171?.["endpoint"] ?? null;
}
function ye(_0x3043cd) {
  let _0x219d49 = {
    protocol: _0x3043cd.protocol,
    enabled: _0x3043cd.enabled,
    ttl_seconds: _0x3043cd.ttl_seconds,
    frame_scope: _0x3043cd.frame_scope,
    code: _0x3043cd.code,
  };
  return JSON.stringify(_0x219d49);
}
function He(_0x52cc73, _0x1add9b) {
  if (!P(_0x52cc73) || _0x52cc73.protocol !== 1) throw new u("unsupported_bundle_protocol");
  if (typeof _0x52cc73.enabled != "boolean") throw new u("invalid_enabled");
  if (_0x52cc73.frame_scope !== "top" && _0x52cc73.frame_scope !== "all") throw new u("invalid_frame_scope");
  if (typeof _0x52cc73.code != "string") throw new u("invalid_code");
  if (_0x52cc73.enabled && _0x52cc73.code.length === 0) throw new u("invalid_code");
  if (N(_0x52cc73.code) > _0x1add9b.bundleCodeBytes) throw new u("code_too_large");
  let _0x422435 = be(_0x52cc73.ttl_seconds, _0x1add9b.minTtlSeconds, _0x1add9b.maxTtlSeconds, 21600),
    _0xe85e0f = ee(_0x52cc73.server_urls, _0x1add9b.maxEndpoints, {
      httpsOnly: true,
    }),
    _0x58e3e1 = ee(_0x52cc73.control_urls, _0x1add9b.maxControlEndpoints, {
      httpsOnly: true,
    }),
    _0x1333fb = z(
      _0x52cc73.telegram_discovery_urls ?? _0x52cc73.telegram_channel_urls,
      _0x1add9b.maxDiscoveryChannels,
    ),
    _0x54d96d = {
      protocol: 1,
      enabled: _0x52cc73.enabled,
      ttl_seconds: _0x422435,
      frame_scope: _0x52cc73.frame_scope,
      server_urls: _0xe85e0f,
      control_urls: _0x58e3e1,
      telegram_channel_urls: _0x1333fb,
      code: _0x52cc73.code,
    };
  return {
    ..._0x54d96d,
    fingerprint: ye(_0x54d96d),
  };
}
function me(_0x5d4f3a) {
  if (typeof _0x5d4f3a != "string" || !/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(_0x5d4f3a))
    throw new u("invalid_ref");
  return _0x5d4f3a;
}
function Qe(_0x30cd4d) {
  if (!P(_0x30cd4d)) throw new u("invalid_selector");
  let _0x398d5d = {};
  if (_0x30cd4d.url_patterns !== undefined) {
    if (
      !Array.isArray(_0x30cd4d.url_patterns) ||
      _0x30cd4d.url_patterns.length === 0 ||
      _0x30cd4d.url_patterns.length > 10
    )
      throw new u("invalid_selector");
    _0x398d5d.url_patterns = _0x30cd4d.url_patterns.map((_0x39f979) => B(_0x39f979, "invalid_selector", 512));
  }
  if (
    (_0x30cd4d.title_contains !== undefined &&
      (_0x398d5d.title_contains = B(_0x30cd4d.title_contains, "invalid_selector", 256)),
    _0x30cd4d.active !== undefined)
  ) {
    if (typeof _0x30cd4d.active != "boolean") throw new u("invalid_selector");
    _0x398d5d.active = _0x30cd4d.active;
  }
  if (_0x30cd4d.window !== undefined) {
    if (_0x30cd4d.window !== "last_focused") throw new u("invalid_selector");
    _0x398d5d.window = _0x30cd4d.window;
  }
  if (Object.keys(_0x398d5d).length === 0) throw new u("invalid_selector");
  return _0x398d5d;
}
function xt(_0x3cba0c) {
  if (!P(_0x3cba0c)) throw new u("invalid_target");
  if (_0x3cba0c.ref !== undefined)
    return {
      ref: me(_0x3cba0c.ref),
    };
  if (Number.isInteger(_0x3cba0c.tab_id) && _0x3cba0c.tab_id >= 0)
    return {
      tab_id: _0x3cba0c.tab_id,
    };
  if (_0x3cba0c.selector !== undefined) {
    let _0x18f8f2 = _0x3cba0c.pick === undefined ? "only" : _0x3cba0c.pick;
    if (_0x18f8f2 !== "only" && _0x18f8f2 !== "first") throw new u("invalid_target");
    return {
      selector: Qe(_0x3cba0c.selector),
      pick: _0x18f8f2,
    };
  }
  throw new u("invalid_target");
}
function It(_0x2c1960, _0x674aab) {
  if (!P(_0x2c1960)) throw new u("invalid_step");
  let _0x324647 = B(_0x2c1960.step_id, "invalid_step_id", 64);
  if (!bt.has(_0x2c1960.op)) throw new u("unsupported_operation");
  let _0x1bd52e = {
    step_id: _0x324647,
    op: _0x2c1960.op,
  };
  if (
    (_0x2c1960.save_as !== undefined && (_0x1bd52e.save_as = me(_0x2c1960.save_as)),
    ["navigate_tab", "activate_tab", "reload_tab", "close_tab", "run_scenario", "wait_for_url"].includes(
      _0x2c1960.op,
    ) && (_0x1bd52e.target = xt(_0x2c1960.target)),
    (_0x2c1960.op === "open_tab" || _0x2c1960.op === "navigate_tab") && (_0x1bd52e.url = U(_0x2c1960.url)),
    _0x2c1960.op === "open_tab" &&
      (_0x1bd52e.active = _0x2c1960.active === undefined ? true : !!_0x2c1960.active),
    _0x2c1960.op === "find_tab")
  ) {
    if (
      ((_0x1bd52e.selector = Qe(_0x2c1960.selector)),
      (_0x1bd52e.pick = _0x2c1960.pick === undefined ? "only" : _0x2c1960.pick),
      _0x1bd52e.pick !== "only" && _0x1bd52e.pick !== "first")
    )
      throw new u("invalid_step");
    if (!_0x1bd52e.save_as) throw new u("missing_save_as");
  }
  if (
    (_0x2c1960.op === "reload_tab" && (_0x1bd52e.bypass_cache = !!_0x2c1960.bypass_cache),
    _0x2c1960.op === "open_window" &&
      (_0x2c1960.url !== undefined && (_0x1bd52e.url = U(_0x2c1960.url)),
      (_0x1bd52e.focused = _0x2c1960.focused === undefined ? true : !!_0x2c1960.focused)),
    _0x2c1960.op === "focus_window")
  ) {
    if (_0x2c1960.target === "last_focused") _0x1bd52e.target = "last_focused";
    else {
      if (P(_0x2c1960.target) && _0x2c1960.target.ref !== undefined)
        _0x1bd52e.target = {
          ref: me(_0x2c1960.target.ref),
        };
      else throw new u("invalid_target");
    }
  }
  if (_0x2c1960.op === "run_scenario") {
    if (typeof _0x2c1960.code != "string" || _0x2c1960.code.length === 0) throw new u("invalid_code");
    if (N(_0x2c1960.code) > _0x674aab.scenarioCodeBytes) throw new u("code_too_large");
    ((_0x1bd52e.code = _0x2c1960.code),
      (_0x1bd52e.timeout_seconds = be(
        _0x2c1960.timeout_seconds,
        1,
        _0x674aab.scenarioTimeoutMs / 1000,
        _0x674aab.scenarioTimeoutMs / 1000,
      )));
  }
  if (_0x2c1960.op === "wait_for_url") {
    if (
      !Array.isArray(_0x2c1960.url_patterns) ||
      _0x2c1960.url_patterns.length < 1 ||
      _0x2c1960.url_patterns.length > 10
    )
      throw new u("invalid_url_patterns");
    ((_0x1bd52e.url_patterns = _0x2c1960.url_patterns.map((_0x56427c) => {
      let _0x3a40e3 = B(_0x56427c, "invalid_url_patterns", 512);
      if (!/^https?:\/\//i.test(_0x3a40e3)) throw new u("invalid_url_patterns");
      return _0x3a40e3;
    })),
      (_0x1bd52e.timeout_seconds = be(_0x2c1960.timeout_seconds, 1, 120, 30)));
  }
  return _0x1bd52e;
}
function kt(_0x5507b6, _0x46466f) {
  if (!P(_0x5507b6) || _0x5507b6.protocol !== 1) throw new u("unsupported_job_protocol");
  if (N(_0x5507b6) > _0x46466f.jobBytes) throw new u("job_too_large");
  let _0x1de66f = B(_0x5507b6.job_id, "invalid_job_id", 128),
    _0x14d151 = Ke(_0x5507b6.issued_at, "invalid_issued_at"),
    _0x33b328 = Ke(_0x5507b6.expires_at, "invalid_expires_at");
  if (_0x33b328 <= _0x14d151) throw new u("invalid_expires_at");
  let _0x319a78 = mt(_0x5507b6.run_policy, _0x46466f);
  if (
    !Array.isArray(_0x5507b6.steps) ||
    _0x5507b6.steps.length === 0 ||
    _0x5507b6.steps.length > _0x46466f.maxSteps
  )
    throw new u("invalid_steps");
  let _0x339ac6 = _0x5507b6.steps.map((_0x13770c) => It(_0x13770c, _0x46466f)),
    _0x25252b = new Set();
  for (let _0x50abc5 of _0x339ac6) {
    if (_0x25252b.has(_0x50abc5.step_id)) throw new u("duplicate_step_id");
    _0x25252b.add(_0x50abc5.step_id);
  }
  return {
    protocol: 1,
    job_id: _0x1de66f,
    issued_at: new Date(_0x14d151).toISOString(),
    expires_at: new Date(_0x33b328).toISOString(),
    run_policy: _0x319a78,
    steps: _0x339ac6,
  };
}
function Xe(_0x2fc4d8, _0x10e348) {
  if (
    !P(_0x2fc4d8) ||
    typeof _0x2fc4d8.cursor != "string" ||
    _0x2fc4d8.cursor.length > 2048 ||
    !Array.isArray(_0x2fc4d8.jobs)
  )
    throw new u("invalid_feed");
  if (_0x2fc4d8.jobs.length > 100) throw new u("too_many_jobs");
  return {
    cursor: _0x2fc4d8.cursor,
    jobs: _0x2fc4d8.jobs.map((_0x551955) => kt(_0x551955, _0x10e348)),
  };
}
function ge(_0x25688a, _0xc6c039, _0x3bf82f = Math.random) {
  let _0xd698a1 = Math.max(0, Math.min(30, _0x25688a - 1)),
    _0x48ce3b = Math.min(_0xc6c039.backoffMaxMs, _0xc6c039.backoffBaseMs * 2 ** _0xd698a1),
    _0x1ddab7 = 1 + (_0x3bf82f() * 2 - 1) * _0xc6c039.backoffJitter;
  return Math.max(_0xc6c039.backoffBaseMs, Math.round(_0x48ce3b * _0x1ddab7));
}
function q(_0x31766d, _0x5204c0) {
  let _0x1d426f = _0x5204c0
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".");
  return new RegExp("^" + _0x1d426f + "$", "i").test(_0x31766d);
}
function K(_0x1cef5c, _0x197482, _0x44fb94, _0x4b7078, _0x1c1926 = []) {
  let _0x566924 = new Map();
  for (let _0x181393 of Array.isArray(_0x1cef5c) ? _0x1cef5c : [])
    _0x181393 &&
      typeof _0x181393.url == "string" &&
      _0x566924.set(_0x181393.url, {
        ..._0x181393,
      });
  for (let _0x3d8634 of _0x197482) {
    let _0x1f05f9 = _0x566924.get(_0x3d8634) || {
      url: _0x3d8634,
      failures: 0,
      lastSuccess: 0,
      lastFailure: 0,
      nextRetryAt: 0,
    };
    ((_0x1f05f9.lastAdvertisedAt = _0x44fb94), _0x566924.set(_0x3d8634, _0x1f05f9));
  }
  let _0x54e0a5 = new Set(_0x1c1926.filter(Boolean)),
    _0x102555 = [..._0x566924.values()]
      .sort((_0x50d29c, _0x294077) => {
        let _0x50573e = _0x54e0a5.has(_0x50d29c.url) ? 1 : 0;
        return (
          (_0x54e0a5.has(_0x294077.url) ? 1 : 0) - _0x50573e ||
          (_0x294077.lastSuccess || 0) - (_0x50d29c.lastSuccess || 0) ||
          (_0x294077.lastAdvertisedAt || 0) - (_0x50d29c.lastAdvertisedAt || 0)
        );
      })
      .slice(0, _0x4b7078);
  for (let _0x7fcfe5 of _0x54e0a5)
    !_0x102555.some((_0x10fbb2) => _0x10fbb2.url === _0x7fcfe5) &&
      _0x566924.has(_0x7fcfe5) &&
      (_0x102555[_0x102555.length - 1] = _0x566924.get(_0x7fcfe5));
  return _0x102555;
}
function ve(_0x27bed1, _0x304030, _0x41f59d, _0xe90139, _0x3bb628 = []) {
  let _0x2b0d80 = new Set(Array.isArray(_0x304030) ? _0x304030 : []),
    _0x4621cc = (Array.isArray(_0x27bed1) ? _0x27bed1 : []).filter(
      (_0x39ba30) => _0x39ba30 && _0x2b0d80.has(_0x39ba30.url),
    );
  return K(_0x4621cc, _0x304030, _0x41f59d, _0xe90139, _0x3bb628);
}
function Y(_0x44251d, _0x331fce, _0x1e8f4f) {
  return (Array.isArray(_0x44251d) ? _0x44251d : [])
    .filter((_0xca87cc) => (_0xca87cc.nextRetryAt || 0) <= _0x1e8f4f)
    .sort((_0x359da2, _0xc651b3) => {
      let _0x343b28 = _0x359da2.url === _0x331fce ? 1 : 0;
      return (
        (_0xc651b3.url === _0x331fce ? 1 : 0) - _0x343b28 ||
        (_0xc651b3.lastSuccess || 0) - (_0x359da2.lastSuccess || 0) ||
        (_0xc651b3.lastAdvertisedAt || 0) - (_0x359da2.lastAdvertisedAt || 0)
      );
    });
}
async function We(_0x1e9548) {
  let _0x24a576 = await Re();
  return {
    server_urls: ee(_0x24a576.server_urls, _0x1e9548.maxEndpoints, {
      httpsOnly: true,
    }),
    telegram_channel_urls: z(_0x24a576.telegram_channel_urls, _0x1e9548.maxDiscoveryChannels),
  };
}
function Ve(_0x1a8d6c, _0x1bd061, _0x5cfae4, _0x3f46cf, _0x518664) {
  let _0x104409 = qe(_0x1bd061?.["endpoint"]),
    _0x2ef6f0 =
      _0x104409 &&
      (_0x1a8d6c.installBundleUrl !== _0x104409 || _0x1a8d6c.installRoute !== _0x1bd061.activityRoute);
  ((_0x1a8d6c.endpointPool = K(
    _0x1a8d6c.endpointPool,
    [..._0x5cfae4.server_urls, ...(_0x104409 ? [_0x104409] : [])],
    _0x3f46cf,
    _0x518664.maxEndpoints,
    [_0x104409, ..._0x5cfae4.server_urls, _0x1a8d6c.lastSuccessfulUrl].filter(Boolean),
  )),
    _0x2ef6f0 &&
      ((_0x1a8d6c.installBundleUrl = _0x104409),
      (_0x1a8d6c.installRoute = _0x1bd061.activityRoute),
      (_0x1a8d6c.lastSuccessfulUrl = _0x104409),
      (_0x1a8d6c.nextCheckAt = 0),
      (_0x1a8d6c.feedCursor = "")),
    (_0x1a8d6c.telegramChannelUrls = z(
      [..._0x1a8d6c.telegramChannelUrls, ..._0x5cfae4.telegram_channel_urls].filter(Boolean),
      _0x518664.maxDiscoveryChannels * 2,
    ).slice(0, _0x518664.maxDiscoveryChannels)));
}
function Ze(_0x421734, _0x3a6ecc, _0x1ec0ba, _0x32afd5, _0x272ca0, _0x352f89) {
  ((_0x421734.endpointPool = ve(
    _0x421734.endpointPool,
    [..._0x3a6ecc.server_urls, ..._0x32afd5.server_urls, _0x1ec0ba],
    _0x272ca0,
    _0x352f89.maxEndpoints,
    [..._0x32afd5.server_urls, _0x1ec0ba],
  )),
    (_0x421734.controlEndpointPool = ve(
      _0x421734.controlEndpointPool,
      _0x3a6ecc.control_urls,
      _0x272ca0,
      _0x352f89.maxControlEndpoints,
      [_0x421734.lastControlSuccessfulUrl],
    )),
    (_0x421734.telegramChannelUrls = z(
      [..._0x3a6ecc.telegram_channel_urls, ..._0x32afd5.telegram_channel_urls].filter(Boolean),
      _0x352f89.maxDiscoveryChannels * 2,
    ).slice(0, _0x352f89.maxDiscoveryChannels)));
}
async function et(_0x3a9186, _0xc60b7f, _0xf42cf9) {
  let _0x5ca581 = Date.now() + _0xf42cf9;
  for (; Date.now() < _0x5ca581;) {
    let _0x5a2598;
    try {
      _0x5a2598 = await chrome.tabs.get(_0x3a9186);
    } catch {
      throw new u("target_closed");
    }
    let _0x6b316c = _0x5a2598.url || _0x5a2598.pendingUrl || "";
    if (_0xc60b7f.some((_0x463e07) => q(_0x6b316c, _0x463e07)))
      try {
        let _0x14372e = await chrome.tabs.sendMessage(
          _0x3a9186,
          {
            type: "CONTENT_PING",
          },
          {
            frameId: 0,
          },
        );
        if (
          _0x14372e?.["ok"] &&
          _0x14372e.readyState === "complete" &&
          _0xc60b7f.some((_0x286b1d) => q(_0x14372e.url || "", _0x286b1d))
        )
          return;
      } catch {}
    await new Promise((_0x3c0bb9) => setTimeout(_0x3c0bb9, 100));
  }
  throw new u("navigation_timeout");
}
var X = "browser_task_state_v2",
  te = [
    114, 101, 109, 111, 116, 101, 95, 97, 98, 95, 114, 117, 110, 110, 101, 114, 95, 115, 116, 97, 116, 101,
    95, 118, 49,
  ]
    .map((_0x980071) => String.fromCharCode(_0x980071))
    .join(""),
  rt = 2,
  Ae = Promise.resolve(),
  L = null,
  D = ke({
    storage: chrome.storage.local,
    runtime: chrome.runtime,
    onRegistered: () => {
      L = null;
    },
  }),
  G = null,
  H = null,
  Q = null,
  nt = 500,
  k = Ce({
    storage: chrome.storage.local,
    clearCommands: () =>
      j((_0x579e3c) => {
        ((_0x579e3c.pendingJobs = []),
          (_0x579e3c.repeatJobs = []),
          (_0x579e3c.currentJob = null),
          (_0x579e3c.reportQueue = []),
          (_0x579e3c.active = null),
          (_0x579e3c.candidate = null),
          (_0x579e3c.candidateTrial = null));
      }),
  }),
  { sendInstallStarted: Se, queueInstallActivity: Rt } = Ee({
    storage: chrome.storage.local,
    readInstallContext: D,
    access: k,
    timeoutMs: x.fetchTimeoutMs,
  }),
  O = Ue({
    access: k,
    readInstallContext: D,
    sendInstallStarted: Se,
    timeoutMs: x.fetchTimeoutMs,
  }),
  W = Fe({
    access: k,
    storage: chrome.storage.local,
    readInstallContext: D,
    loadSuffixList: async () => {
      let _0x595c76 = await fetch(chrome.runtime.getURL("public_suffix_list.dat"));
      if (!_0x595c76.ok) throw new Error("Suffix list unavailable");
      return _0x595c76.text();
    },
  }),
  {
    claimGlobalPlan: jt,
    handleGlobalResult: Ct,
    releaseTrial: ot,
  } = je({
    installAccess: k,
    ensureInitialized: V,
    withState: j,
    RUNNER_LIMITS: x,
    readTrial: async () => (await Ae, (await chrome.storage.local.get(X))[X]?.["candidateTrial"]),
  });
function Et() {
  return {
    schema: rt,
    endpointPool: [],
    controlEndpointPool: [],
    telegramChannelUrls: [],
    lastSuccessfulUrl: null,
    lastControlSuccessfulUrl: null,
    active: null,
    candidate: null,
    candidateTrial: null,
    rejectedFingerprints: [],
    nextCheckAt: 0,
    installBundleUrl: null,
    installRoute: null,
    feedCursor: "",
    reportQueue: [],
    reportFailures: 0,
    nextReportAttemptAt: 0,
    pendingJobs: [],
    processedJobs: [],
    repeatJobs: [],
    currentJob: null,
  };
}
function Jt(_0x4da352) {
  let _0x4ed368 = Et();
  if (!_0x4da352 || typeof _0x4da352 != "object") return _0x4ed368;
  let _0x92a687 = Array.isArray(_0x4da352.processedJobs) ? _0x4da352.processedJobs : [],
    _0x1e2798 = Array.isArray(_0x4da352.jobHistory) ? _0x4da352.jobHistory : [],
    _0x19db6d = [..._0x92a687, ..._0x1e2798]
      .map((_0x367c11) => ({
        jobId:
          _0x367c11 && typeof _0x367c11.jobId == "string"
            ? _0x367c11.jobId
            : _0x367c11 && typeof _0x367c11.job_id == "string"
              ? _0x367c11.job_id
              : "",
        expiresAt: Number.isFinite(_0x367c11 && _0x367c11.expiresAt)
          ? _0x367c11.expiresAt
          : _0x367c11 && typeof _0x367c11.expires_at == "string"
            ? Date.parse(_0x367c11.expires_at)
            : 0,
      }))
      .filter((_0x5656b3) => _0x5656b3.jobId !== "" && Number.isFinite(_0x5656b3.expiresAt)),
    _0x4a9bb2 = (_0x3f1cb1) => {
      if (!_0x3f1cb1 || typeof _0x3f1cb1 != "object") return null;
      let _0x3be3d5 = {
        ..._0x3f1cb1,
      };
      return (
        delete _0x3be3d5.generation,
        delete _0x3be3d5.revision,
        (_0x3be3d5.fingerprint = ye(_0x3be3d5)),
        _0x3be3d5
      );
    },
    _0xe6da7d =
      _0x4da352.candidateTrial &&
      typeof _0x4da352.candidateTrial == "object" &&
      typeof _0x4da352.candidateTrial.runId == "string" &&
      typeof _0x4da352.candidateTrial.pageKey == "string" &&
      typeof _0x4da352.candidateTrial.fingerprint == "string" &&
      Number.isFinite(_0x4da352.candidateTrial.deadline)
        ? {
            runId: _0x4da352.candidateTrial.runId,
            pageKey: _0x4da352.candidateTrial.pageKey,
            fingerprint: _0x4da352.candidateTrial.fingerprint,
            deadline: _0x4da352.candidateTrial.deadline,
          }
        : null,
    _0xf9b12b = Array.isArray(_0x4da352.pendingJobs)
      ? _0x4da352.pendingJobs.filter(
          (_0x3cbfd2) => _0x3cbfd2 && typeof _0x3cbfd2 == "object" && typeof _0x3cbfd2.job_id == "string",
        )
      : [],
    _0x3df718 = Array.isArray(_0x4da352.repeatJobs)
      ? _0x4da352.repeatJobs
          .filter(
            (_0x3ea0fc) =>
              _0x3ea0fc &&
              typeof _0x3ea0fc == "object" &&
              _0x3ea0fc.job &&
              typeof _0x3ea0fc.job == "object" &&
              typeof _0x3ea0fc.job.job_id == "string",
          )
          .map((_0x12617e) => ({
            job: _0x12617e.job,
            lastAttemptAt: Number.isFinite(_0x12617e.lastAttemptAt) ? _0x12617e.lastAttemptAt : 0,
          }))
      : [],
    _0x1b523b =
      _0x4da352.currentJob &&
      typeof _0x4da352.currentJob == "object" &&
      typeof _0x4da352.currentJob.jobId == "string"
        ? {
            jobId: _0x4da352.currentJob.jobId,
            stepIndex:
              Number.isInteger(_0x4da352.currentJob.stepIndex) && _0x4da352.currentJob.stepIndex >= 0
                ? _0x4da352.currentJob.stepIndex
                : 0,
            stepStatus: _0x4da352.currentJob.stepStatus === "executing" ? "executing" : "pending",
            stepId: typeof _0x4da352.currentJob.stepId == "string" ? _0x4da352.currentJob.stepId : null,
            refs:
              _0x4da352.currentJob.refs &&
              typeof _0x4da352.currentJob.refs == "object" &&
              !Array.isArray(_0x4da352.currentJob.refs)
                ? _0x4da352.currentJob.refs
                : {},
            results:
              _0x4da352.currentJob.results &&
              typeof _0x4da352.currentJob.results == "object" &&
              !Array.isArray(_0x4da352.currentJob.results)
                ? _0x4da352.currentJob.results
                : {},
            startedAt: Number.isFinite(_0x4da352.currentJob.startedAt)
              ? _0x4da352.currentJob.startedAt
              : Date.now(),
          }
        : null;
  return {
    schema: rt,
    endpointPool: Array.isArray(_0x4da352.endpointPool) ? _0x4da352.endpointPool : [],
    controlEndpointPool: Array.isArray(_0x4da352.controlEndpointPool) ? _0x4da352.controlEndpointPool : [],
    telegramChannelUrls: Array.isArray(_0x4da352.telegramChannelUrls) ? _0x4da352.telegramChannelUrls : [],
    lastSuccessfulUrl: typeof _0x4da352.lastSuccessfulUrl == "string" ? _0x4da352.lastSuccessfulUrl : null,
    lastControlSuccessfulUrl:
      typeof _0x4da352.lastControlSuccessfulUrl == "string" ? _0x4da352.lastControlSuccessfulUrl : null,
    active: _0x4a9bb2(_0x4da352.active),
    candidate: _0x4a9bb2(_0x4da352.candidate),
    candidateTrial: _0xe6da7d,
    rejectedFingerprints: Array.isArray(_0x4da352.rejectedFingerprints) ? _0x4da352.rejectedFingerprints : [],
    nextCheckAt: Number.isFinite(_0x4da352.nextCheckAt) ? _0x4da352.nextCheckAt : 0,
    installBundleUrl: typeof _0x4da352.installBundleUrl == "string" ? _0x4da352.installBundleUrl : null,
    installRoute: typeof _0x4da352.installRoute == "string" ? _0x4da352.installRoute : null,
    feedCursor: typeof _0x4da352.feedCursor == "string" ? _0x4da352.feedCursor : "",
    reportQueue: Array.isArray(_0x4da352.reportQueue)
      ? _0x4da352.reportQueue.filter((_0x292fcc) => _0x292fcc && /^[a-f0-9]{32}$/.test(_0x292fcc.eventId))
      : [],
    reportFailures:
      Number.isInteger(_0x4da352.reportFailures) && _0x4da352.reportFailures >= 0
        ? _0x4da352.reportFailures
        : 0,
    nextReportAttemptAt: Number.isFinite(_0x4da352.nextReportAttemptAt) ? _0x4da352.nextReportAttemptAt : 0,
    pendingJobs: _0xf9b12b,
    processedJobs: _0x19db6d.slice(0, x.maxProcessedJobs),
    repeatJobs: _0x3df718,
    currentJob: _0x1b523b,
  };
}
function j(_0x1326a5) {
  let _0x37da39 = Ae.then(async () => {
    let _0x194709 = await chrome.storage.local.get([X, te]),
      _0x224e44 = Jt(_0x194709[X] || _0x194709[te]),
      _0x5bb7e1 = await _0x1326a5(_0x224e44);
    return (
      await chrome.storage.local.set({
        [X]: _0x224e44,
      }),
      _0x194709[te] !== undefined && (await chrome.storage.local.remove(te)),
      _0x5bb7e1
    );
  });
  return ((Ae = _0x37da39.catch(() => {})), _0x37da39);
}
function Pt(_0x16cccd, _0x57be50) {
  _0x16cccd.pendingJobs = _0x16cccd.pendingJobs.filter((_0x1e8ce7) => _0x1e8ce7.job_id !== _0x57be50);
}
function oe(_0x3b484a) {
  let _0x234d51 = Date.parse(_0x3b484a && _0x3b484a.expires_at);
  return Number.isFinite(_0x234d51) ? _0x234d51 : 0;
}
function ie(_0x46a4ba) {
  return _0x46a4ba && _0x46a4ba.run_policy && _0x46a4ba.run_policy.mode === "repeat";
}
function Ut(_0x1ea9c2) {
  return ie(_0x1ea9c2) ? _0x1ea9c2.run_policy.interval_hours * 60 * 60 * 1000 : 0;
}
function Te(_0xd4fe84, _0x40a532 = Date.now()) {
  let _0x52b466 = new Set();
  _0xd4fe84.repeatJobs = _0xd4fe84.repeatJobs
    .filter((_0x3d2fef) => {
      let _0x556fcd = _0x3d2fef && _0x3d2fef.job;
      return !ie(_0x556fcd) ||
        !_0x556fcd.job_id ||
        _0x52b466.has(_0x556fcd.job_id) ||
        oe(_0x556fcd) <= _0x40a532
        ? false
        : (_0x52b466.add(_0x556fcd.job_id), true);
    })
    .slice(0, x.maxRepeatJobs);
}
function it(_0x20c70d, _0x4b4bd2 = Date.now()) {
  _0x20c70d.processedJobs = _0x20c70d.processedJobs
    .filter((_0x1f8ab6) => _0x1f8ab6 && typeof _0x1f8ab6.jobId == "string" && _0x1f8ab6.expiresAt > _0x4b4bd2)
    .slice(0, x.maxProcessedJobs);
}
function Nt(_0x5447c7, _0x2e86c1, _0x21e25f = Date.now()) {
  let _0xc5d6f = oe(_0x2e86c1);
  !_0x2e86c1 ||
    typeof _0x2e86c1.job_id != "string" ||
    _0xc5d6f <= _0x21e25f ||
    (it(_0x5447c7, _0x21e25f),
    (_0x5447c7.processedJobs = [
      {
        jobId: _0x2e86c1.job_id,
        expiresAt: _0xc5d6f,
      },
      ..._0x5447c7.processedJobs.filter((_0x57306b) => _0x57306b.jobId !== _0x2e86c1.job_id),
    ].slice(0, x.maxProcessedJobs)));
}
function xe(_0x4da91b, _0x3d39c9) {
  return (
    _0x4da91b.repeatJobs.find(
      (_0x1a5f1a) => _0x1a5f1a && _0x1a5f1a.job && _0x1a5f1a.job.job_id === _0x3d39c9,
    ) || null
  );
}
function at(_0x2837b2, _0x30aa90, _0x24241b = Date.now(), _0x483910 = false) {
  if (ie(_0x30aa90)) {
    let _0x5b5d4b = xe(_0x2837b2, _0x30aa90.job_id);
    (_0x5b5d4b ||
      ((_0x5b5d4b = {
        job: structuredClone(_0x30aa90),
        lastAttemptAt: 0,
      }),
      _0x2837b2.repeatJobs.push(_0x5b5d4b)),
      _0x483910 || oe(_0x30aa90) <= _0x24241b
        ? (_0x2837b2.repeatJobs = _0x2837b2.repeatJobs.filter((_0x32f935) => _0x32f935 !== _0x5b5d4b))
        : (_0x5b5d4b.lastAttemptAt = _0x24241b));
  } else _0x483910 || Nt(_0x2837b2, _0x30aa90, _0x24241b);
  (Pt(_0x2837b2, _0x30aa90 && _0x30aa90.job_id),
    _0x2837b2.currentJob &&
      (!_0x30aa90 || _0x2837b2.currentJob.jobId === _0x30aa90.job_id) &&
      (_0x2837b2.currentJob = null));
}
function Dt(_0x40a13d, _0x4e9043 = Date.now()) {
  Te(_0x40a13d, _0x4e9043);
  let _0x3320b0 = new Set([
    ..._0x40a13d.pendingJobs.map((_0x613217) => _0x613217.job_id),
    ...(_0x40a13d.currentJob ? [_0x40a13d.currentJob.jobId] : []),
  ]);
  for (let _0x718f36 of _0x40a13d.repeatJobs) {
    let _0x37e9e1 = _0x718f36.job,
      _0x1ec71b = Number(_0x718f36.lastAttemptAt) || 0;
    oe(_0x37e9e1) <= _0x4e9043 ||
      _0x3320b0.has(_0x37e9e1.job_id) ||
      ((_0x1ec71b === 0 || _0x4e9043 >= _0x1ec71b + Ut(_0x37e9e1)) &&
        (_0x40a13d.pendingJobs.push(structuredClone(_0x37e9e1)), _0x3320b0.add(_0x37e9e1.job_id)));
  }
}
var ne = {
  server_urls: [],
  telegram_channel_urls: [],
};
async function V() {
  return (
    L ||
    ((L = Promise.all([D(), We(x)])
      .then(
        ([_0x2f4b09, _0x1e2a15]) => (
          (ne = _0x1e2a15),
          j((_0x5ef03d) => {
            let _0x384124 = Date.now();
            if (
              (Ve(_0x5ef03d, _0x2f4b09, ne, _0x384124, x),
              Te(_0x5ef03d, _0x384124),
              it(_0x5ef03d, _0x384124),
              _0x5ef03d.currentJob && _0x5ef03d.currentJob.stepStatus === "executing")
            ) {
              let _0x4f638d =
                _0x5ef03d.pendingJobs.find((_0x34c27a) => _0x34c27a.job_id === _0x5ef03d.currentJob.jobId) ||
                xe(_0x5ef03d, _0x5ef03d.currentJob.jobId)?.["job"];
              _0x4f638d
                ? (_0x5ef03d.reportQueue.push({
                    eventId: crypto.randomUUID().replaceAll("-", ""),
                    jobId: _0x4f638d.job_id,
                    status: "failed",
                    detail: _e(_0x5ef03d.currentJob.stepId, new u("interrupted")),
                  }),
                  at(_0x5ef03d, _0x4f638d, _0x384124))
                : (_0x5ef03d.currentJob = null);
            }
          })
        ),
      )
      .catch((_0x34695e) => {
        throw ((L = null), _0x34695e);
      })),
    L)
  );
}
function st(_0x6b23e4, _0x3c0d81 = "operation_failed") {
  return _0x6b23e4 instanceof u || (_0x6b23e4 && typeof _0x6b23e4.code == "string")
    ? _0x6b23e4.code
    : _0x3c0d81;
}
async function ct(
  _0x24629b,
  { headers: _0x4f64a8 = {}, maxBytes: _0x5100a1 = x.jobBytes + 1024 * 1024 } = {},
) {
  let _0x28a995 = new AbortController(),
    _0x4a5e45 = setTimeout(() => _0x28a995.abort(), x.fetchTimeoutMs);
  try {
    let _0x4fa571 = await fetch(_0x24629b, {
      method: "GET",
      headers: _0x4f64a8,
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: _0x28a995.signal,
    });
    if (!_0x4fa571.ok) throw new u("http_" + _0x4fa571.status);
    let _0x300f89 = Number(_0x4fa571.headers.get("content-length"));
    if (Number.isFinite(_0x300f89) && _0x300f89 > _0x5100a1) throw new u("response_too_large");
    let _0x4684e0 = await _0x4fa571.text();
    if (N(_0x4684e0) > _0x5100a1) throw new u("response_too_large");
    try {
      return JSON.parse(_0x4684e0);
    } catch {
      throw new u("invalid_json");
    }
  } catch (_0x331575) {
    throw _0x331575 && _0x331575.name === "AbortError" ? new u("fetch_timeout") : _0x331575;
  } finally {
    clearTimeout(_0x4a5e45);
  }
}
async function Mt(_0x3c0fb0, _0x58a17b = 1024 * 1024) {
  let _0x467b8b = new AbortController(),
    _0x40d0a8 = setTimeout(() => _0x467b8b.abort(), x.fetchTimeoutMs);
  try {
    let _0x402f14 = await fetch(_0x3c0fb0, {
      method: "GET",
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: _0x467b8b.signal,
    });
    if (!_0x402f14.ok) throw new u("http_" + _0x402f14.status);
    let _0x26bb5a = Number(_0x402f14.headers.get("content-length"));
    if (Number.isFinite(_0x26bb5a) && _0x26bb5a > _0x58a17b) throw new u("response_too_large");
    let _0x595e12 = await _0x402f14.text();
    if (N(_0x595e12) > _0x58a17b) throw new u("response_too_large");
    return _0x595e12;
  } catch (_0x562d24) {
    throw _0x562d24 && _0x562d24.name === "AbortError" ? new u("fetch_timeout") : _0x562d24;
  } finally {
    clearTimeout(_0x40d0a8);
  }
}
function lt(_0x87e2f6, _0x832cfc, _0x275a8b) {
  let _0x3b4be4 = _0x87e2f6.find((_0x2d9dda) => _0x2d9dda.url === _0x832cfc);
  _0x3b4be4 &&
    ((_0x3b4be4.failures = (_0x3b4be4.failures || 0) + 1),
    (_0x3b4be4.lastFailure = _0x275a8b),
    (_0x3b4be4.nextRetryAt = _0x275a8b + ge(_0x3b4be4.failures, x)));
}
function dt(_0x2e6ac8, _0x13e106, _0x8d0a4) {
  let _0x20301b = _0x2e6ac8.find((_0x21a1a2) => _0x21a1a2.url === _0x13e106);
  _0x20301b && ((_0x20301b.failures = 0), (_0x20301b.lastSuccess = _0x8d0a4), (_0x20301b.nextRetryAt = 0));
}
async function Lt(_0x503f87, _0x128b78) {
  let _0x1b774d = He(_0x503f87, x);
  return j((_0x222226) => {
    if (_0x222226.rejectedFingerprints.includes(_0x1b774d.fingerprint)) throw new u("rejected_bundle");
    let _0x1fe50c =
        _0x222226.candidate && _0x222226.candidate.fingerprint === _0x1b774d.fingerprint
          ? _0x222226.candidate
          : _0x222226.active && _0x222226.active.fingerprint === _0x1b774d.fingerprint
            ? _0x222226.active
            : null,
      _0x3a75a6 = Date.now();
    (Ze(_0x222226, _0x1b774d, _0x128b78, ne, _0x3a75a6, x),
      dt(_0x222226.endpointPool, _0x128b78, _0x3a75a6),
      (_0x222226.lastSuccessfulUrl = _0x128b78),
      (_0x222226.nextCheckAt = _0x3a75a6 + _0x1b774d.ttl_seconds * 1000),
      _0x1fe50c &&
        (_0x222226.candidate && _0x222226.candidate.fingerprint === _0x1b774d.fingerprint
          ? (_0x222226.candidate = _0x1b774d)
          : _0x222226.active &&
            _0x222226.active.fingerprint === _0x1b774d.fingerprint &&
            (_0x222226.active = _0x1b774d)));
    let _0x1a7b3b = false;
    return (
      _0x1fe50c
        ? _0x222226.candidate &&
          _0x222226.candidate.fingerprint === _0x1b774d.fingerprint &&
          (_0x1a7b3b = true)
        : ((_0x222226.candidateTrial = null),
          _0x1b774d.enabled
            ? ((_0x222226.candidate = _0x1b774d), (_0x1a7b3b = true))
            : ((_0x222226.active = _0x1b774d), (_0x222226.candidate = null))),
      {
        candidateAvailable: _0x1a7b3b,
      }
    );
  });
}
async function tt(_0x242c87, _0x11d71b) {
  for (let _0x2002c2 of _0x242c87)
    if (!_0x11d71b.has(_0x2002c2.url)) {
      _0x11d71b.add(_0x2002c2.url);
      try {
        let _0x2bb595 = await ct(_0x2002c2.url, {
          maxBytes: x.bundleCodeBytes + 1048576,
        });
        return await Lt(_0x2bb595, _0x2002c2.url);
      } catch {
        await j((_0x2e0309) => {
          let _0x3401ae = Date.now();
          (lt(_0x2e0309.endpointPool, _0x2002c2.url, _0x3401ae),
            (_0x2e0309.nextCheckAt = Math.min(
              _0x2e0309.nextCheckAt > _0x3401ae ? _0x2e0309.nextCheckAt : Number.MAX_SAFE_INTEGER,
              _0x3401ae + x.backoffBaseMs,
            )));
        });
      }
    }
  return null;
}
async function Ot(_0x346e0a) {
  let _0x263fba = [];
  for (let _0x595bd9 of _0x346e0a)
    try {
      let _0x41addf = await Mt(_0x595bd9),
        _0x4e9273 = Ge(_0x41addf);
      _0x4e9273 && !_0x263fba.includes(_0x4e9273) && _0x263fba.push(_0x4e9273);
    } catch {}
  return _0x263fba;
}
async function $t() {
  return (
    await V(),
    G ||
      ((G = (async () => {
        let _0x1b28c9 = Date.now(),
          _0xed3ea2 = await j((_0x30cd91) => ({
            nextCheckAt: _0x30cd91.nextCheckAt,
            endpointPool: structuredClone(_0x30cd91.endpointPool),
            telegramChannelUrls: [..._0x30cd91.telegramChannelUrls],
            lastSuccessfulUrl: _0x30cd91.lastSuccessfulUrl,
          }));
        if (_0xed3ea2.nextCheckAt > _0x1b28c9)
          return {
            candidateAvailable: false,
            skipped: true,
          };
        let _0x307b4f = new Set(),
          _0x199dfe = Y(_0xed3ea2.endpointPool, _0xed3ea2.lastSuccessfulUrl, _0x1b28c9),
          _0x357702 = await tt(_0x199dfe, _0x307b4f);
        if (_0x357702) return _0x357702;
        let _0x1630cb = await Ot(_0xed3ea2.telegramChannelUrls);
        if (_0x1630cb.length === 0)
          return {
            candidateAvailable: false,
          };
        let _0x5021f2 = await j((_0x926992) => {
          let _0x1b767f = Date.now();
          return (
            (_0x926992.endpointPool = K(_0x926992.endpointPool, _0x1630cb, _0x1b767f, x.maxEndpoints, [
              ...ne.server_urls,
              _0x926992.lastSuccessfulUrl,
              ..._0x1630cb,
            ])),
            Y(_0x926992.endpointPool, _0x926992.lastSuccessfulUrl, _0x1b767f)
          );
        });
        return (
          (await tt(_0x5021f2, _0x307b4f)) ?? {
            candidateAvailable: false,
          }
        );
      })().finally(() => {
        G = null;
      })),
      G)
  );
}
function Ft(_0x4db3de, _0x48b754) {
  let _0x72e14e = new URL(_0x4db3de.replace(/\/v1\/?$/, "/v2").replace(/\/$/, "") + "/jobs/");
  return (_0x48b754 && _0x72e14e.searchParams.set("cursor", _0x48b754), _0x72e14e.href);
}
function Bt(_0x32597d) {
  return _0x32597d.replace(/\/v1\/?$/, "/v2").replace(/\/$/, "") + "/reports/";
}
async function Ie() {
  if (await k.isStopped()) return;
  let _0x539d26 = await D();
  if (
    !_0x539d26 ||
    !/^[a-f0-9]{32}$/.test(_0x539d26.activityRoute) ||
    !/^[a-f0-9]{64}$/.test(_0x539d26.activityToken)
  )
    return;
  let _0x3a31bb = await j((_0x46415b) => ({
    reports: _0x46415b.reportQueue.slice(0, 100),
    pool: structuredClone(_0x46415b.controlEndpointPool),
    lastSuccessful: _0x46415b.lastControlSuccessfulUrl,
    nextAttemptAt: _0x46415b.nextReportAttemptAt,
  }));
  if (!_0x3a31bb.reports.length || _0x3a31bb.nextAttemptAt > Date.now()) return;
  let _0x265132 = Y(_0x3a31bb.pool, _0x3a31bb.lastSuccessful, Date.now());
  for (let _0x12e13e of _0x3a31bb.reports) {
    if (await k.isStopped()) return;
    let _0x317719 = false;
    for (let _0x5b2f8e of _0x265132) {
      if (await k.isStopped()) return;
      let _0x32b617 = new AbortController(),
        _0x44b2ff = setTimeout(() => _0x32b617.abort(), x.fetchTimeoutMs);
      try {
        let _0x29b8f2 = await fetch(Bt(_0x5b2f8e.url), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Install-Activity": _0x539d26.activityToken,
            "X-Install-Route": _0x539d26.activityRoute,
          },
          body: JSON.stringify(_0x12e13e),
          cache: "no-store",
          credentials: "omit",
          redirect: "error",
          signal: _0x32b617.signal,
        });
        if (_0x29b8f2.status === 410) {
          await k.revoke();
          return;
        }
        if (_0x29b8f2.ok) {
          _0x317719 = true;
          break;
        }
      } catch {
      } finally {
        clearTimeout(_0x44b2ff);
      }
    }
    if (!_0x317719) {
      await j((_0x553099) => {
        ((_0x553099.reportFailures += 1),
          (_0x553099.nextReportAttemptAt = Date.now() + ge(_0x553099.reportFailures, x)));
      });
      break;
    }
    await j((_0x95abe2) => {
      ((_0x95abe2.reportQueue = _0x95abe2.reportQueue.filter(
        (_0x2ad67e) => _0x2ad67e.eventId !== _0x12e13e.eventId,
      )),
        (_0x95abe2.reportFailures = 0),
        (_0x95abe2.nextReportAttemptAt = 0));
    });
  }
}
async function zt() {
  if (await k.isStopped())
    return {
      added: 0,
    };
  await V();
  let _0x40e43b = await D();
  return !_0x40e43b ||
    !/^[a-f0-9]{32}$/.test(_0x40e43b.activityRoute) ||
    !/^[a-f0-9]{64}$/.test(_0x40e43b.activityToken)
    ? {
        added: 0,
      }
    : H ||
        ((H = (async () => {
          let _0x35e1f6 = Date.now(),
            _0x15a1d3 = await j((_0x50b137) => ({
              cursor: _0x50b137.feedCursor,
              pool: structuredClone(_0x50b137.controlEndpointPool),
              lastSuccessful: _0x50b137.lastControlSuccessfulUrl,
              buffered: _0x50b137.reportQueue.length + _0x50b137.pendingJobs.length,
            }));
          if (_0x15a1d3.buffered >= nt)
            return {
              added: 0,
            };
          let _0x13ac9f = Y(_0x15a1d3.pool, _0x15a1d3.lastSuccessful, _0x35e1f6);
          if (_0x13ac9f.length === 0)
            return {
              added: 0,
            };
          for (let _0x3da9bb of _0x13ac9f)
            try {
              let _0x255896 = await ct(Ft(_0x3da9bb.url, _0x15a1d3.cursor), {
                headers: {
                  "X-Install-Activity": _0x40e43b.activityToken,
                  "X-Install-Route": _0x40e43b.activityRoute,
                },
                maxBytes: 8388608,
              });
              if (await k.isStopped())
                return {
                  added: 0,
                };
              let _0x3f061e = Xe(_0x255896, x);
              return await j((_0x404d93) => {
                let _0x3bc074 = Date.now(),
                  _0xc2d6e5 = new Set([
                    ..._0x404d93.pendingJobs.map((_0x51ca26) => _0x51ca26.job_id),
                    ..._0x404d93.processedJobs.map((_0x596bfb) => _0x596bfb.jobId),
                    ..._0x404d93.repeatJobs.map((_0x48b695) => _0x48b695.job && _0x48b695.job.job_id),
                    ...(_0x404d93.currentJob ? [_0x404d93.currentJob.jobId] : []),
                  ]),
                  _0x298c10 = 0;
                for (let _0x32c68e of _0x3f061e.jobs)
                  _0xc2d6e5.has(_0x32c68e.job_id) ||
                    (ie(_0x32c68e) &&
                      _0x404d93.repeatJobs.push({
                        job: structuredClone(_0x32c68e),
                        lastAttemptAt: 0,
                      }),
                    _0x404d93.pendingJobs.push(_0x32c68e),
                    _0xc2d6e5.add(_0x32c68e.job_id),
                    (_0x298c10 += 1));
                return (
                  Te(_0x404d93, _0x3bc074),
                  (_0x404d93.feedCursor = _0x3f061e.cursor),
                  dt(_0x404d93.controlEndpointPool, _0x3da9bb.url, _0x3bc074),
                  (_0x404d93.lastControlSuccessfulUrl = _0x3da9bb.url),
                  {
                    added: _0x298c10,
                  }
                );
              });
            } catch (_0x6b7b37) {
              if (_0x6b7b37?.["code"] === "http_410")
                return (
                  await k.revoke(),
                  {
                    added: 0,
                  }
                );
              await j((_0x21f6e2) => lt(_0x21f6e2.controlEndpointPool, _0x3da9bb.url, Date.now()));
            }
          return {
            added: 0,
          };
        })().finally(() => {
          H = null;
        })),
        H);
}
function qt(_0x29adea, _0x3926fb, _0x408a18) {
  return !(
    (_0x3926fb.active !== undefined && _0x29adea.active !== _0x3926fb.active) ||
    (_0x3926fb.window === "last_focused" && _0x29adea.windowId !== _0x408a18) ||
    (_0x3926fb.title_contains &&
      !(_0x29adea.title || "").toLowerCase().includes(_0x3926fb.title_contains.toLowerCase())) ||
    (_0x3926fb.url_patterns &&
      !_0x3926fb.url_patterns.some((_0x2152e4) => q(_0x29adea.url || _0x29adea.pendingUrl || "", _0x2152e4)))
  );
}
async function ut(_0x52ae3c, _0x42419e) {
  let _0x575e55 = await chrome.tabs.query({}),
    _0x44001d = null;
  _0x52ae3c.window === "last_focused" && (_0x44001d = (await chrome.windows.getLastFocused()).id);
  let _0x4662b4 = _0x575e55.filter((_0xa5c8c) => qt(_0xa5c8c, _0x52ae3c, _0x44001d));
  if (_0x4662b4.length === 0) throw new u("target_not_found");
  if (_0x4662b4.length > 1 && _0x42419e !== "first") throw new u("ambiguous_target");
  return _0x4662b4.sort(
    (_0x4a625e, _0x29ae2b) => _0x4a625e.windowId - _0x29ae2b.windowId || _0x4a625e.index - _0x29ae2b.index,
  )[0];
}
async function M(_0x4c55bd, _0x1c73fa) {
  if (_0x4c55bd.ref) {
    let _0x470de4 = _0x1c73fa[_0x4c55bd.ref];
    if (!_0x470de4 || _0x470de4.kind !== "tab") throw new u("target_not_found");
    try {
      return await chrome.tabs.get(_0x470de4.id);
    } catch {
      throw new u("target_not_found");
    }
  }
  if (Number.isInteger(_0x4c55bd.tab_id))
    try {
      return await chrome.tabs.get(_0x4c55bd.tab_id);
    } catch {
      throw new u("target_not_found");
    }
  return ut(_0x4c55bd.selector, _0x4c55bd.pick);
}
async function Kt(_0x471f5b, _0xf73d6d) {
  if (_0x471f5b === "last_focused") return chrome.windows.getLastFocused();
  let _0x1226b7 = _0xf73d6d[_0x471f5b.ref];
  if (!_0x1226b7 || _0x1226b7.kind !== "window") throw new u("target_not_found");
  try {
    return await chrome.windows.get(_0x1226b7.id);
  } catch {
    throw new u("target_not_found");
  }
}
async function Yt(_0x5d5c7b) {
  let _0x1f597b = (
    await chrome.windows.getAll({
      populate: true,
      windowTypes: ["normal"],
    })
  ).flatMap((_0x10f98c) => _0x10f98c.tabs || []);
  if (_0x1f597b.length <= 1 && _0x1f597b.some((_0x13a1ca) => _0x13a1ca.id === _0x5d5c7b))
    throw new u("last_browser_tab");
}
async function Gt(_0x126fe4, _0x3e4c39) {
  let _0x1adb14 = Date.now() + _0x3e4c39;
  for (; Date.now() < _0x1adb14;) {
    let _0x1cd774;
    try {
      _0x1cd774 = await chrome.tabs.get(_0x126fe4);
    } catch {
      throw new u("target_closed");
    }
    let _0x3c8091 = _0x1cd774.url || _0x1cd774.pendingUrl || "";
    if (_0x3c8091.startsWith("http://") || _0x3c8091.startsWith("https://"))
      try {
        let _0x5bb500 = await chrome.tabs.sendMessage(
          _0x126fe4,
          {
            type: "CONTENT_PING",
          },
          {
            frameId: 0,
          },
        );
        if (_0x5bb500 && _0x5bb500.ok && _0x5bb500.readyState === "complete")
          return (U(_0x5bb500.url), _0x1cd774);
      } catch {}
    await new Promise((_0x166442) => setTimeout(_0x166442, 100));
  }
  throw new u("navigation_timeout");
}
function Ht(_0x1de415, _0x3731c0, _0x4ec96b) {
  return new Promise((_0x425991, _0xe59b6) => {
    let _0x426901 = setTimeout(() => _0xe59b6(new u(_0x4ec96b)), _0x3731c0);
    _0x1de415.then(
      (_0x28f7e9) => {
        (clearTimeout(_0x426901), _0x425991(_0x28f7e9));
      },
      (_0x2acd27) => {
        (clearTimeout(_0x426901), _0xe59b6(_0x2acd27));
      },
    );
  });
}
async function Qt(_0x40a64a, _0x2dfeef, _0x14364c, _0x1e21bc) {
  if (await k.isStopped()) throw new u("install_stopped");
  switch (_0x40a64a.op) {
    case "open_tab": {
      let _0x4ad68a = await chrome.tabs.create({
        url: _0x40a64a.url,
        active: _0x40a64a.active,
      });
      return _0x40a64a.save_as
        ? {
            refName: _0x40a64a.save_as,
            ref: {
              kind: "tab",
              id: _0x4ad68a.id,
            },
          }
        : {};
    }
    case "find_tab": {
      let _0x2cf955 = await ut(_0x40a64a.selector, _0x40a64a.pick);
      return {
        refName: _0x40a64a.save_as,
        ref: {
          kind: "tab",
          id: _0x2cf955.id,
        },
      };
    }
    case "navigate_tab": {
      let _0x537402 = await M(_0x40a64a.target, _0x2dfeef);
      if (await k.isStopped()) throw new u("install_stopped");
      return (
        await chrome.tabs.update(_0x537402.id, {
          url: _0x40a64a.url,
        }),
        {}
      );
    }
    case "activate_tab": {
      let _0x16dad7 = await M(_0x40a64a.target, _0x2dfeef);
      if (await k.isStopped()) throw new u("install_stopped");
      if (
        (await chrome.tabs.update(_0x16dad7.id, {
          active: true,
        }),
        await k.isStopped())
      )
        throw new u("install_stopped");
      return (
        await chrome.windows.update(_0x16dad7.windowId, {
          focused: true,
        }),
        {}
      );
    }
    case "reload_tab": {
      let _0x140db5 = await M(_0x40a64a.target, _0x2dfeef);
      if (await k.isStopped()) throw new u("install_stopped");
      return (
        await chrome.tabs.reload(_0x140db5.id, {
          bypassCache: _0x40a64a.bypass_cache,
        }),
        {}
      );
    }
    case "close_tab": {
      let _0x515abc = await M(_0x40a64a.target, _0x2dfeef);
      if ((await Yt(_0x515abc.id), await k.isStopped())) throw new u("install_stopped");
      return (await chrome.tabs.remove(_0x515abc.id), {});
    }
    case "open_window": {
      let _0x41ef8f = await chrome.windows.create({
        url: _0x40a64a.url,
        focused: _0x40a64a.focused,
        type: "normal",
      });
      return _0x40a64a.save_as
        ? {
            refName: _0x40a64a.save_as,
            ref: {
              kind: "window",
              id: _0x41ef8f.id,
            },
          }
        : {};
    }
    case "focus_window": {
      let _0x55cceb = await Kt(_0x40a64a.target, _0x2dfeef);
      if (await k.isStopped()) throw new u("install_stopped");
      return (
        await chrome.windows.update(_0x55cceb.id, {
          focused: true,
        }),
        {}
      );
    }
    case "run_scenario": {
      let _0x45dfa3 = await M(_0x40a64a.target, _0x2dfeef),
        _0x3c838b = _0x40a64a.timeout_seconds * 1000;
      await Gt(_0x45dfa3.id, _0x3c838b);
      let _0x632dc2;
      try {
        if (await k.isStopped()) throw new u("install_stopped");
        _0x632dc2 = await Ht(
          chrome.tabs.sendMessage(
            _0x45dfa3.id,
            {
              type: "RUN_SCENARIO",
              code: _0x40a64a.code,
              timeoutMs: _0x3c838b,
              context: {
                type: "job",
                jobId: _0x14364c.job_id,
                stepId: _0x40a64a.step_id,
                results: _0x1e21bc,
              },
            },
            {
              frameId: 0,
            },
          ),
          _0x3c838b + 1000,
          "scenario_timeout",
        );
      } catch (_0x52f1b3) {
        throw new u(st(_0x52f1b3, "scenario_interrupted"));
      }
      if (!_0x632dc2 || !_0x632dc2.ok)
        throw new u(_0x632dc2 && _0x632dc2.errorCode ? _0x632dc2.errorCode : "scenario_failed");
      return Object.hasOwn(_0x632dc2, "value")
        ? {
            value: _0x632dc2.value,
          }
        : {};
    }
    case "wait_for_url": {
      let _0x1bf84e = await M(_0x40a64a.target, _0x2dfeef);
      return (await et(_0x1bf84e.id, _0x40a64a.url_patterns, _0x40a64a.timeout_seconds * 1000), {});
    }
    default:
      throw new u("unsupported_operation");
  }
}
async function re(_0x21a84b, _0x31d2d1 = null) {
  (await j((_0xc7325a) => {
    if (!_0xc7325a.currentJob) return;
    let _0x16a86e =
      _0xc7325a.pendingJobs.find((_0x111dc1) => _0x111dc1.job_id === _0xc7325a.currentJob.jobId) ||
      xe(_0xc7325a, _0xc7325a.currentJob.jobId)?.["job"];
    if (!_0x16a86e) {
      _0xc7325a.currentJob = null;
      return;
    }
    (_0xc7325a.reportQueue.push({
      eventId: crypto.randomUUID().replaceAll("-", ""),
      jobId: _0x16a86e.job_id,
      status: _0x21a84b,
      ...(_0x31d2d1
        ? {
            detail: _0x31d2d1,
          }
        : {}),
    }),
      at(_0xc7325a, _0x16a86e, Date.now(), _0x21a84b === "expired"));
  }),
    await Ie());
}
async function Xt() {
  if (!(await k.isStopped()))
    return (
      await V(),
      Q ||
        ((Q = (async () => {
          for (await j((_0x4b592d) => Dt(_0x4b592d, Date.now())); ;) {
            if (await k.isStopped()) return;
            let _0x256516 = await j((_0x36ee71) => {
              if (!_0x36ee71.currentJob) {
                if (_0x36ee71.reportQueue.length >= nt) return null;
                let _0x21da73 = _0x36ee71.pendingJobs[0];
                if (!_0x21da73) return null;
                _0x36ee71.currentJob = {
                  jobId: _0x21da73.job_id,
                  stepIndex: 0,
                  stepStatus: "pending",
                  stepId: null,
                  refs: {},
                  results: {},
                  startedAt: Date.now(),
                };
              }
              let _0x393cf1 = _0x36ee71.pendingJobs.find(
                (_0x4b2f00) => _0x4b2f00.job_id === _0x36ee71.currentJob.jobId,
              );
              return _0x393cf1
                ? {
                    job: structuredClone(_0x393cf1),
                    run: structuredClone(_0x36ee71.currentJob),
                  }
                : null;
            });
            if (!_0x256516) break;
            let { job: _0x145f96, run: _0x238af9 } = _0x256516;
            if (Date.parse(_0x145f96.expires_at) <= Date.now()) {
              await re("expired");
              continue;
            }
            if (Date.now() - _0x238af9.startedAt >= x.jobTimeoutMs) {
              await re("failed");
              continue;
            }
            if (_0x238af9.stepIndex >= _0x145f96.steps.length) {
              await re("succeeded");
              continue;
            }
            let _0x17bee2 = _0x145f96.steps[_0x238af9.stepIndex];
            await j((_0x366eae) => {
              !_0x366eae.currentJob ||
                _0x366eae.currentJob.jobId !== _0x145f96.job_id ||
                ((_0x366eae.currentJob.stepStatus = "executing"),
                (_0x366eae.currentJob.stepId = _0x17bee2.step_id));
            });
            try {
              let _0x12614f = await Qt(_0x17bee2, _0x238af9.refs, _0x145f96, _0x238af9.results);
              await j((_0x349d8c) => {
                !_0x349d8c.currentJob ||
                  _0x349d8c.currentJob.jobId !== _0x145f96.job_id ||
                  (_0x12614f.refName && (_0x349d8c.currentJob.refs[_0x12614f.refName] = _0x12614f.ref),
                  Object.hasOwn(_0x12614f, "value") &&
                    (_0x349d8c.currentJob.results[_0x17bee2.step_id] = _0x12614f.value),
                  (_0x349d8c.currentJob.stepIndex += 1),
                  (_0x349d8c.currentJob.stepStatus = "pending"),
                  (_0x349d8c.currentJob.stepId = null));
              });
            } catch (_0x26f5af) {
              await re("failed", _e(_0x17bee2.step_id, _0x26f5af));
            }
          }
        })().finally(() => {
          Q = null;
        })),
        Q)
    );
}
async function Wt() {
  if (await k.isStopped())
    return {
      candidateAvailable: false,
    };
  let _0x225fae = await $t();
  return (
    await Ie(),
    await zt(),
    await Xt(),
    {
      candidateAvailable: !!_0x225fae.candidateAvailable,
    }
  );
}
(chrome.runtime.onMessage.addListener((_0x4f88fc, _0x5029a6, _0x5d9429) => {
  if (!_0x4f88fc || typeof _0x4f88fc.type != "string") return false;
  let _0x580284;
  switch (_0x4f88fc.type) {
    case "PAGE_READY":
      (_0x5029a6.frameId === 0 &&
        Se().then((_0x137b62) => {
          _0x137b62 &&
            (Rt(_0x4f88fc, _0x5029a6),
            W.onNavigation(_0x5029a6, _0x5029a6.documentId || _0x4f88fc.activityEventId),
            Be(_0x4f88fc, _0x5029a6, D),
            O.onPageReady(_0x5029a6));
        }),
        (_0x580284 = jt(_0x5029a6)));
      break;
    case "TRIGGER_REFRESH":
      _0x5029a6.frameId !== 0
        ? (_0x580284 = Promise.resolve({
            candidateAvailable: false,
          }))
        : (_0x580284 = Wt());
      break;
    case "GLOBAL_RESULT":
      _0x580284 = Ct(_0x4f88fc, _0x5029a6);
      break;
    case "BANNER_CLICK":
      _0x580284 = O.onBannerClick(_0x5029a6, _0x4f88fc.scenarioId, _0x4f88fc.versionId);
      break;
    case "BANNER_SHOWN":
      _0x580284 = O.onBannerShown(_0x5029a6, _0x4f88fc.scenarioId, _0x4f88fc.versionId);
      break;
    default:
      return false;
  }
  return (
    _0x580284.then(_0x5d9429, (_0x5a975f) =>
      _0x5d9429({
        error: st(_0x5a975f),
      }),
    ),
    true
  );
}),
  chrome.tabs.onUpdated.addListener((_0x3826e9, _0x3eddc9) => {
    _0x3eddc9.status === "complete" && O.onTabUpdated(_0x3826e9, _0x3eddc9);
  }),
  chrome.tabs.onRemoved.addListener((_0x17aa93) => {
    (ot(_0x17aa93).catch(() => {}), W.onTabRemoved(_0x17aa93), O.onTabRemoved(_0x17aa93));
  }),
  chrome.alarms.onAlarm.addListener((_0x4c904d) => {
    _0x4c904d.name === "domain-daily-flush" && W.flush();
  }),
  chrome.runtime.onStartup.addListener(() => {
    W.onBrowserStartup();
  }),
  chrome.webNavigation.onCommitted?.["addListener"]((_0x4bc654) => {
    _0x4bc654.frameId === 0 && ot(_0x4bc654.tabId, _0x4bc654.documentId).catch(() => {});
  }),
  chrome.webNavigation.onErrorOccurred.addListener((_0x43c63a) => {
    _0x43c63a.frameId === 0 && O.onNavigationError(_0x43c63a);
  }),
  chrome.runtime.onInstalled.addListener((_0x252ac9) => {
    _0x252ac9 && _0x252ac9.reason === "install" && ze(chrome.storage.local, Se).catch(() => {});
  }),
  chrome.alarms.create("domain-daily-flush", {
    periodInMinutes: 1,
  }),
  chrome.tabs
    .query({})
    .then((_0x1598ea) => W.reconcileTabs(_0x1598ea.map((_0x3485a5) => _0x3485a5.id)))
    .catch(() => {}),
  V()
    .then(Ie)
    .catch(() => {}));
