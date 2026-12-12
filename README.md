# browser-page-tasks-analysis

A small collection of interesting malware samples I stumbled upon in the wild, each analysed
end-to-end — from the initial lure, through every download and loader stage, down to the final
capability — with reproducible scripts, hashes, IOCs and YARA rules.

Nothing in this repo is theoretical. Every stage was captured live, every hash is verifiable,
and every tool reproduces its output byte-for-byte on the committed samples.

> [!WARNING]
> This repository contains live, unencrypted malware under each `work/samples/` directory.
> Read each sub-folder's top-level warning before cloning or scanning, and do not execute
> anything outside an isolated analysis environment. Some AV products may quarantine files
> from `work/` on checkout.

## [`1_clickfix_chrome_extension/`](1_clickfix_chrome_extension/README.md)

A ClickFix "verify you are human" page tricks the victim into pasting a PowerShell one-liner
that pulls three further PowerShell stages and side-loads an unpacked Chrome extension named
**"Browser Page Tasks"** by driving the Chrome UI with Windows UI Automation (Developer mode →
Load unpacked → type the folder path). The extension removes CSP on every site, runs operator-
supplied JavaScript in the page's own world, exfiltrates browsing activity and Google search
queries, injects ad banners and opens background ad tabs. Persistence is a logon scheduled task
that reinstalls it if the folder or Secure Preferences entry is missing. Its C2 is nine `.my.id`
domains behind Cloudflare, with a Telegram-channel dead-drop as the discovery fallback.

## [`2_finger_vlc_sideload/`](2_finger_vlc_sideload/README.md)

A ClickFix-style Run-dialog one-liner abuses Windows `finger.exe` (TCP/79) as a stealth
downloader — no literal `finger`, no literal IPv4, and a long trailing space pad so the victim
sees only `Press Enter` in the Run-dialog viewport. The finger server replies with a batch
script that drops a **legitimate signed VLC 3.0.20** next to a **trojanised `libvlc.dll`** under
`%APPDATA%\sysdrv\`, registers an `HKCU\…\Run\VideoLANCache` persistence entry and starts
`vlc.exe` so the fake DLL side-loads. The fake DLL is MSVC-built (real libvlc is MinGW), has
exactly 19 stub exports matching `vlc.exe`'s imports, hides its payload in a 1.7 MB `.rsrc`
resource with a `0x18` interleave pad, and its `libvlc_new` resolves `CreateProcessA`,
`NtAllocateVirtualMemory`, `Get/SetThreadContext`, `AddVectoredExceptionHandler` and
`ResumeThread` via stack-string + `GetProcAddress` — a textbook process-hollowing surface,
with `App Paths\CMMGR32.EXE` referenced as a plausible hollow target.

