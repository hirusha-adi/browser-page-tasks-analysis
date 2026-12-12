# `libvlc.dll` resources

All resources sit in `.rsrc` (RVA `0x4d000`, 1.7 MB). The DLL claims to be
`libvlc.dll 3.0.20.0` with `CompanyName "VideoLAN"` — but `LegalCopyright`
reads `Copyright В© 1996-2023 VideoLAN and VLC Authors`. The `В©` is the UTF-8
bytes `0xC2 0xA9` (©) re-interpreted as code page 1251 (Russian/Cyrillic),
which is a common build-host locale artefact in Russian-speaking actor tooling.

| Resource path        | Lang | Type           | Size      | Notes |
|---|---|---|---|---|
| `6 / 1 / 1033`       | 1033 | `RT_STRING`    | 194       | Mostly blank string table |
| `16 / 1 / 1033`      | 1033 | `RT_VERSION`   | 772       | Spoofed VideoLAN `VERSIONINFO` |
| `299 / 154 / 1033`   | 1033 | user type 299  | 46        | High-entropy key / nonce blob |
| `299 / 180 / 1033`   | 1033 | user type 299  | 17,121    | Second-stage, high-entropy |
| `299 / 444 / 1033`   | 1033 | user type 299  | 1,710,532 | **Primary payload**, interleaved with `0x18` pad bytes |

## The `299 / 444` carrier

`1 710 532` bytes. Every byte at an **odd** file offset is literally `0x18`
(50.20% of all bytes are `0x18` — the pad). The useful stream is exactly:

    payload[i] = resource[2*i]        # 855,266 bytes

Hex of first 32 even-offset bytes:

    d3 36 7e 3a 17 63 bd 37 cc fc 7e ec 7a 7c 73 93
    f9 3f a4 96 0e 94 16 81 11 cc 32 a5 1e 0a 36 7a

No static key XOR, additive, or subtract-then-XOR against `MZ` recovers a
valid PE, and no `MZ`/`PK`/`ELF` marker appears anywhere in the raw or
interleave-stripped blob. The loader in `libvlc_new` (see below) resolves
`NtAllocateVirtualMemory`, `VirtualProtect`, `GetThreadContext`,
`SetThreadContext`, `ResumeThread` — i.e. it unpacks and injects the carrier
at runtime into a hollowed process. Full reverse of the unpack key would
require dynamic tracing of the resolved stub; this report does not run the
sample.

`tools/strip_padding.py` reproduces the even-byte stream for anyone who
wants to attack the second layer.

## The `299 / 180` second stage

17,121 bytes, high entropy (looks like a fully-encrypted blob, no obvious
interleave). Most likely a configuration or secondary module decrypted and
used by the main carrier after injection.

## The `299 / 154` key

46 bytes, high entropy. Prefix `ab ec ca 47 1e 3f ee f0 3f 04 75 e5` almost
exactly matches the prefix of the 180-byte resource
(`fb bf fa 76 1f 3f ef f0 32 04 75 e5`) at offsets 4-5, 7, 10-11. That
family resemblance suggests 154 is the key schedule / nonce used to
decrypt 180 (and probably 444).
