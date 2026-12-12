# `199.91.220.12:79` finger-server behaviour

Captured 2026-12-12 18:47 UTC. Connections completed in ~300 ms. No
reverse DNS (`12.220.91.199.in-addr.arpa` → NXDOMAIN).

| Query sent      | Response size | Payload size (after stripped padding) | Content                                          |
|---|---|---|---|
| `\r\n`           |   705 B       | 569 B                                 | VLC-sideload batch script (same as `dlvbuc`)     |
| `root\r\n`       |    22 B       |  22 B                                 | `finger: no such user\r\n`                      |
| `dlvbuc\r\n`     |   705 B       | 569 B                                 | VLC-sideload batch script                        |
| `noexist\r\n`    |    22 B       |  22 B                                 | `finger: no such user\r\n`                      |

So `dlvbuc` is a configured per-victim-campaign key. Arbitrary names return
the standard "no such user" string — characteristic of a stock
`cfingerd`/`efingerd`-family daemon. The empty query behaves like the
default user and returns the same payload, which is probably a server-side
convenience.

The server prepends 68 CRLF pairs (136 bytes of `0x0d 0x0a`) before the
actual batch. Those blank lines are harmless in the `.cmd` file that
`finger.exe` writes to `%TEMP%\s.cmd` on Windows — `cmd.exe` skips them.
The padding is almost certainly there to swallow any header line Windows
`finger.exe` may interleave into the output in some locales, and to push
the real commands well past any pager / preview cut-off a defender might
be looking at.
