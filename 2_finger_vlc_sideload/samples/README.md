# samples/

`CONTENTS.sha256` lists the SHA-256 of every live-captured artefact. The
samples themselves live unencrypted under `../work/samples/` (same policy
as the sibling `1_clickfix_extension/` repo; see the top-level
[WARNING](../README.md) before using them).

To package them into a single password-protected archive:

```bash
cd ../work/samples
7z a -pinfected ../../samples/samples.7z \
    finger_dlvbuc.curl.sample \
    storage6.zip storage6.headers.txt storage6/
```
