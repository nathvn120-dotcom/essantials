import re
import sys
import json
import time
import unicodedata
import html as html_lib
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

BASE_URL = "https://yishan-ess.x.yupoo.com"
ALBUMS_URL = f"{BASE_URL}/albums"
OUT_FILE = "scripts/albums.json"


def make_session():
    session = requests.Session()
    retry = Retry(total=4, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])
    session.mount("https://", HTTPAdapter(max_retries=retry))
    session.headers.update({
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Referer": BASE_URL,
    })
    return session


def slugify(text):
    # Normalize accents (é → e, ü → u, etc.)
    text = unicodedata.normalize("NFD", text)
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    text = text.lower()
    # Replace non-alphanumeric characters with hyphens
    text = re.sub(r"[^a-z0-9]+", "-", text)
    text = text.strip("-")
    return text


def parse_albums(page_html):
    albums = []
    seen_ids = set()

    for m in re.finditer(
        r'<a\s[^>]*href="/albums/(\d+)[^"]*"[^>]*>(.*?)</a>',
        page_html,
        re.DOTALL,
    ):
        album_id = m.group(1)
        if album_id in seen_ids:
            continue

        full_tag = m.group(0)
        inner = m.group(2)

        # Prefer the title attribute (most reliable on Yupoo)
        title_m = re.search(r'title="([^"]+)"', full_tag)
        if title_m:
            name = html_lib.unescape(title_m.group(1).strip())
        else:
            name = re.sub(r"<[^>]+>", " ", inner)
            name = html_lib.unescape(name)
            name = re.sub(r"\s+", " ", name).strip()

        if not name:
            continue

        seen_ids.add(album_id)
        slug = slugify(name)
        url = f"{BASE_URL}/albums/{album_id}"
        albums.append({"id": album_id, "name": name, "slug": slug, "url": url})

    return albums


def fetch_all_pages(session):
    albums = []
    page = 1

    while True:
        url = f"{ALBUMS_URL}?page={page}&uid=1"
        print(f"[>] Page {page} : {url}")
        resp = session.get(url, timeout=15)
        if not resp.ok:
            print(f"[error] HTTP {resp.status_code}")
            break

        page_albums = parse_albums(resp.text)
        if not page_albums:
            break

        albums.extend(page_albums)

        # Stop if there is no "next page" link
        if not re.search(r'href="/albums\?[^"]*page=\d+[^"]*"', resp.text, re.DOTALL):
            break

        page += 1
        time.sleep(0.8)

    # Deduplicate by id while preserving order
    seen = set()
    unique = []
    for a in albums:
        if a["id"] not in seen:
            seen.add(a["id"])
            unique.append(a)
    return unique


def main():
    session = make_session()

    # Warm up cookies
    session.get(BASE_URL, timeout=10)
    time.sleep(0.5)

    albums = fetch_all_pages(session)

    if not albums:
        print("[error] Aucun album trouve. La page est peut-etre privee ou le HTML a change.")
        return

    col_id = max(len(a["id"]) for a in albums)
    col_name = max(len(a["name"]) for a in albums)
    col_slug = max(len(a["slug"]) for a in albums)

    header = f"{'ID':<{col_id}}  {'Nom':<{col_name}}  {'Slug':<{col_slug}}"
    print(f"\n{header}")
    print("-" * len(header))
    for a in albums:
        print(f"{a['id']:<{col_id}}  {a['name']:<{col_name}}  {a['slug']:<{col_slug}}")

    with open(OUT_FILE, "w", encoding="utf-8") as f:
        json.dump(albums, f, ensure_ascii=False, indent=2)

    print(f"\n[OK] {len(albums)} album(s) sauvegarde(s) dans {OUT_FILE}")


if __name__ == "__main__":
    main()
