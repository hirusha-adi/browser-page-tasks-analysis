# "Browser Page Tasks" — ClickFix → PowerShell → malicious Chrome extension

Analysed 2026-12-09. Nothing was executed; all stages fetched with curl and read statically.

## Summary

A ClickFix-style lure has the victim paste a PowerShell one-liner. A chain of PowerShell loaders
side-loads an unpacked Chrome extension by driving the Chrome UI with UI Automation (Developer mode →
Load unpacked), then persists via a logon scheduled task that re-installs it. The extension strips CSP on
every site and gives the operator remote JavaScript execution in every page's main world, plus a job
runner for tab/window automation. Monetisation evident in the code: browsing-history and Google-search
exfiltration, injected ad banners, forced background ad tabs (click/traffic fraud). The live payload at
analysis time was a disabled operator test that injects a `traf.cash` link into Google results.

## Chain

| Stage | File | SHA-256 |
|---|---|---|
| 1 | clipboard one-liner → `networkiki.my.id/e/i/9a50cc343fa5c38813927f91c19cbb7a` | — |
| 2 | `i.ps1` | `641085eb850ecafaaf02a56b6c6d075e2adf969810e73a2ea0da900bc5e675f7` |
| 3 | `b.ps1` (route `6a24a90e…`) | `b8f9bf907008c7cdff7e5dfdc9dc02f5aafc6bc31cc07875ce9daf455c86bd27` |
| 4a | `l.ps1` Chrome UI-automation loader (route `21859a8c…`) | `76f8a64b1cd5d24197e397ab5959675f26c5b31addede1f3971e506d32fc4d03` |
| 4b | `x.zip` extension (route `2bc0182b…`) | `3510f01b862b5268a07a9eaf510e5a0f90f7443370842b54094feb86a6cdd381` |
| 4c | `install-recovery.psm1` persistence (route `680dbe87…`) | `9737372960f48b624dec0d18b577fe271e71d31b4b8f6b45535a82d4e16aea07` |
| ext | `service-worker.js` | `e1af30149d283731e09000e6c6c0b41bc713982d503719588423946011038d1b` |
| ext | `content-loader.js` | `fb06529a8c4ba5275ef334d30558c21cdc83d9d06e651ff45aaf86e6d77ec394` |
| ext | `main-world-bridge.js` | `980d2510005ed7aaf3e51e61622b8603dac6f9edac3036abe69f68bc8a8a68c5` |
| ext | `manifest.json` | `cf6413f5d02b8502e71c31448d8136f295a0d45784759ef5257886150a4aeb42` |
| ext | `rules.json` | `411ba467bb41e14970c70a5a79ea027e1fbf581ee3316d68a00da6c6bfc68d24` |
| live | `bundle.json` (C2 config + page code) | `2cbcd8cef3f53fbc228adfa6ccd50158282216d7dc75f4fef8591fdeee11252c` |

All payload requests go to `https://<c2>/e/install.php?r=<32-hex route>` with header
`X-Install-Session: 0541a827e5fe89a328c7f5cf6d7c434072f873bc372948bab8fe7693acd518b4`.

### Stage 2 — `i.ps1`
Base64-JSON config (`config.decoded.json`): six C2s, session token, install id
`32f3bb412ccfbc8016bc27a742450692`, and route/token values. Iterates C2s, downloads `b.ps1` to
`%TEMP%\AB-<guid>\`, `Unblock-File`, runs it with `-ExecutionPolicy RemoteSigned`, deletes it.
Only output is `INSTALL_FAILED: <reason>`.

### Stage 3 — `b.ps1`
- Install root: `%LOCALAPPDATA%\BrowserRuntime\<install_id>\` (`extension\`, `l.ps1`, `recovery\`).
- Downloads `x.zip` and `install-recovery.psm1` in parallel runspaces; `l.ps1` in foreground.
- Extracts zip, writes `extension\install-context.json` (endpoint, install_id, completion_token,
  event_code, activity_route, activity_token, version).
- Runs `l.ps1` to load the extension, then installs the persistence task.
- Beacons success: `POST install.php?r=<event_code>` with `X-Install-Completion: <c>` and `{"e":…,"v":…}`.

### Stage 4a — `l.ps1` (side-load via UI Automation)
Finds `chrome.exe` (App Paths registry, then standard paths), opens/moves an 800×600 window to the
bottom-right corner, `Ctrl+L` → `chrome://extensions/`, toggles `devMode`, clicks `loadUnpacked`, finds the
Win32 folder dialog (`#32770`), types the extension path, confirms, waits for the extension name to
appear, then sends `WM_CLOSE`. No policy or registry tampering, so no admin needed.

### Stage 4c — persistence
Scheduled task **`Browser Runtime <install_id>`**: at logon of current user, 30 s delay, Limited,
hidden `powershell.exe -File %LOCALAPPDATA%\BrowserRuntime\<id>\recovery\check-extension.ps1`.
The runner restores `extension\` from `recovery\extension.zip` if tampered, then checks each Chrome
profile's `Secure Preferences` for an unpacked (`location == 4`) entry pointing at the folder; if absent
it re-runs `l.ps1` to side-load again.

## Extension (MV3, "Browser Page Tasks" 1.0.0.2532)

Obfuscated with javascript-obfuscator (rotated base64 string array). Deobfuscated copies in
`deobfuscated/` (`tools/deob.mjs`). Permissions: `storage tabs webNavigation alarms
declarativeNetRequestWithHostAccess`, host `<all_urls>`.

- **CSP stripping** — `rules.json` removes `Content-Security-Policy(-Report-Only)` on every main/sub frame.
- **Main-world RCE** — `main-world-bridge.js` (MAIN world, all frames) listens for a CustomEvent
  `__20261207091458409_05e5db461f8fe3b9__` and runs `code` via the `AsyncFunction` constructor with
  `(ready, complete, fail, context)`. `content-loader.js` relays code from the service worker. Code
  sources: the C2 *bundle* (runs on every page load; "candidate" bundles are trialled on one page, then
  promoted to "active" or rejected), and `run_scenario` job steps.
- **Job runner** — polls `GET <control>/jobs/?cursor=` (headers `X-Install-Activity`,
  `X-Install-Route`); ops `open_tab find_tab navigate_tab activate_tab reload_tab close_tab open_window
  focus_window run_scenario wait_for_url`; one-shot or repeat (≤168 h); results to `<control>/reports/`.
- **Telemetry/exfil** (all `POST install.php?r=<activity_route>`, header `X-Install-Activity`):
  - every top-level page: hostname + event id + time;
  - `&daily=1`: per registrable-domain daily requests/visits/open-seconds (days bucketed in UTC+3);
  - `&search-statistics=1`: Google search query text (skips queries with `@`, phone-like digits, >120 chars).
- **Ads / traffic fraud** — `&ad=placement` returns a CSS selector + creative; a closed-shadow-DOM banner is
  injected and impressions/clicks reported (`&ad=shown`, `&ad=report`). `&ad=issue` returns URLs that are
  opened as **background tabs** up to 48×/day, every ≥5 min, with navigation outcome reported.
- **C2 resilience** — endpoint pool from `bootstrap-config.json` + `bundle.json` `server_urls`/`control_urls`,
  exponential backoff with jitter. Fallback dead-drop: public Telegram channel pages; posts containing
  "Market digest / Daily briefing / Local notes / Weekly review" hide a URL in the first letters (A–P = hex
  nibble) of subsequent words: 16-bit length, bytes, 16-bit additive checksum (`tools/tg_deaddrop.py`).
- **Kill switch** — any HTTP 410 sets `browser_install_revoked_v1` and stops all activity.
- Storage keys: `browser_task_state_v2`, `browser_distribution_context_v1`, `browser_distribution_nonce_v1`,
  `browser_install_ping_v1`, `browser_install_activity_queue_v1`, `browser_install_activity_stopped_v1`,
  `browser_install_revoked_v1`, `browser_domain_daily_v1`, `browser_personal_ad_v1`, `browser_banner_ad_v1`.
  Alarm `domain-daily-flush` (1 min).
- Alternate registration path (unused in this build): `distribution-source.json` with `source`
  `d1.<32hex>.<64hex>` → `POST install.php?register=1`.

### Live bundle (fetched 2026-12-08 16:09 UTC)
`enabled: false`, `ttl_seconds: 60`, `frame_scope: top`. Code is an operator test: on Google `/search`
with query `traf-demo-20261109`, prepend `<aside id="traf-demo-search-link">` linking to
`https://traf.cash/?demo=google-search`. Adds `elucidateok`, `garrulousok`, `halcyonk` to the pool.

## IOCs

Domains (all `.my.id`):
`networkiki`, `abeyance`, `apricityd`, `callowok`, `catacombok`, `diaphanouski`, `ebullientk`,
`elucidateok`, `garrulousok`, `halcyonk` (mostly `www.` prefixed).
Related: `traf.cash`; Telegram `t.me/s/fgtujhd`, `t.me/s/fgkhcj`.

URL paths: `/e/i/<32hex>`, `/e/install.php?r=`, `?register=1`, `&daily=1`, `&search-statistics=1`,
`&ad=issue|placement|shown|report`, `/e/bundle.json`, `/e/control/v2/jobs/`, `/e/control/v2/reports/`.

HTTP headers: `X-Install-Session`, `X-Install-Completion`, `X-Install-Activity`, `X-Install-Route`.

Host: `%TEMP%\AB-<32hex>\`, `%LOCALAPPDATA%\BrowserRuntime\<32hex>\{extension,l.ps1,recovery\}`,
`recovery\check-extension.ps1`, `recovery\extension.zip`, scheduled task `Browser Runtime <32hex>`,
unpacked Chrome extension named "Browser Page Tasks", PowerShell `Add-Type` class `ChromeLiteV2Native`.

## Remediation
1. Delete scheduled task `Browser Runtime *`.
2. Remove the extension in `chrome://extensions` (all profiles) and turn Developer mode off.
3. Delete `%LOCALAPPDATA%\BrowserRuntime\`.
4. Treat browser sessions as compromised (arbitrary JS ran on every site with CSP removed): sign out
   everywhere and rotate passwords/sessions for sites used since infection.
5. Block the domains above. In managed fleets, `DeveloperToolsAvailability = 2` disables Developer mode
   (and so Load unpacked), and an `ExtensionInstallBlocklist` of `*` with an allowlist stops side-loads.
