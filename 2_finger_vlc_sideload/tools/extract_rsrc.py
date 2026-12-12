#!/usr/bin/env python3
"""Dump every leaf in the .rsrc tree of a PE as `<Type>_<Name>_<Lang>.bin`.

Usage:
    python3 extract_rsrc.py libvlc.dll out_dir/

Requires `pefile` (pip install pefile).
"""
import os, sys, hashlib
import pefile


def walk(pe, node, path, out):
    for e in node.entries:
        name = e.name.string.decode() if e.name else f"ID_{e.id}"
        if hasattr(e, "directory"):
            walk(pe, e.directory, path + [name], out)
        else:
            data = pe.get_data(e.data.struct.OffsetToData, e.data.struct.Size)
            fn = "_".join(path + [name]) + ".bin"
            full = os.path.join(out, fn)
            with open(full, "wb") as f:
                f.write(data)
            h = hashlib.sha256(data).hexdigest()
            print(f"{full:60s} {len(data):10d} {h}")


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: extract_rsrc.py <pe> <out_dir>", file=sys.stderr)
        return 2
    pe_path, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    pe = pefile.PE(pe_path, fast_load=False)
    if not hasattr(pe, "DIRECTORY_ENTRY_RESOURCE"):
        print("no resources", file=sys.stderr)
        return 1
    walk(pe, pe.DIRECTORY_ENTRY_RESOURCE, [], out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
