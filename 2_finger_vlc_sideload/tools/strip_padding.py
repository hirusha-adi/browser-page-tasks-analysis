#!/usr/bin/env python3
"""Remove the fixed `0x18` pad byte at every odd offset of
`libvlc.dll` resource 299/444 and write the even-byte stream.

The input file is 1,710,532 bytes, with every odd byte equal to 0x18.
The output is the 855,266-byte even-byte stream — the next layer the
in-process loader (`libvlc_new` -> fcn.180005610) will further decrypt
at runtime using the key material in resources 299/154 and 299/180.

Usage:
    python3 strip_padding.py 299_444.bin out.bin

Verifies the pad assumption before writing; refuses otherwise.
"""
import sys


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: strip_padding.py <in> <out>", file=sys.stderr)
        return 2
    data = open(sys.argv[1], "rb").read()
    if len(data) % 2:
        print(f"refusing: length {len(data)} is odd", file=sys.stderr)
        return 1
    bad = [i for i in range(1, len(data), 2) if data[i] != 0x18]
    if bad:
        print(f"refusing: {len(bad)} odd-offset bytes are not 0x18 "
              f"(first at offset {bad[0]}: 0x{data[bad[0]]:02x})",
              file=sys.stderr)
        return 1
    out = bytes(data[0::2])
    open(sys.argv[2], "wb").write(out)
    print(f"wrote {len(out)} bytes to {sys.argv[2]}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
