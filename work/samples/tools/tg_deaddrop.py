"""Decode the Telegram dead-drop used by the 'Browser Page Tasks' extension (port of St/At/Ge in service-worker.js)."""
import html
import re
import sys

MARKERS = ["Market digest", "Daily briefing", "Local notes", "Weekly review"]


def strip_tags(s):
    s = re.sub(r"<[^>]*>", " ", s)
    for a, b in (("&amp;", "&"), ("&quot;", '"'), ("&#39;", "'"), ("&lt;", "<"), ("&gt;", ">")):
        s = s.replace(a, b)
    return s


def decode_post(text):
    pos, mlen = -1, 0
    for m in MARKERS:
        i = text.find(m)
        if i >= 0 and (pos < 0 or i < pos):
            pos, mlen = i, len(m)
    if pos < 0:
        return None
    nibbles = []
    for m in re.finditer(r"\b([A-Pa-p])[A-Za-z]{2,}\b", text[pos + mlen:]):
        nibbles.append(ord(m.group(1).upper()) - 65)
        if len(nibbles) >= 4:
            n = (nibbles[0] << 12) | (nibbles[1] << 8) | (nibbles[2] << 4) | nibbles[3]
            if n <= 0 or n > 4096:
                return None
            if len(nibbles) >= 4 + n * 2 + 4:
                break
    if len(nibbles) < 4:
        return None
    n = (nibbles[0] << 12) | (nibbles[1] << 8) | (nibbles[2] << 4) | nibbles[3]
    if len(nibbles) < 4 + n * 2 + 4:
        return None
    hexs = "".join(format(x, "x") for x in nibbles[4:4 + n * 2])
    want = 0
    for x in nibbles[4 + n * 2:4 + n * 2 + 4]:
        want = (want << 4) | x
    data = bytes(int(hexs[i * 2:i * 2 + 2], 16) for i in range(n))
    if sum(data) & 0xFFFF != want:
        return None
    return data.decode("utf-8", "replace")


def main(path):
    page = open(path, encoding="utf-8").read()
    posts = list(re.finditer(r'data-post="[^"]+/(\d+)"', page))
    for idx, m in enumerate(posts):
        end = posts[idx + 1].start() if idx + 1 < len(posts) else len(page)
        chunk = page[m.start():end]
        if any(k in chunk for k in MARKERS):
            url = decode_post(strip_tags(chunk))
            text = html.unescape(re.sub(r"\s+", " ", strip_tags(chunk))).strip()
            print(f"post {m.group(1)}: decoded={url!r}")
            print(f"   cover text: {text[:160]}...")


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print("==", p)
        main(p)
