import sys
import re
import os
import time
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def make_session():
    session = requests.Session()
    retry = Retry(total=4, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])
    session.mount("https://", HTTPAdapter(max_retries=retry))
    session.headers.update({
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
    })
    return session


def download_with_retry(session, url, dest, referer, attempts=3):
    for attempt in range(1, attempts + 1):
        try:
            session.headers["Referer"] = referer
            session.headers["Accept"] = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"
            resp = session.get(url, stream=True, timeout=30)
            if not resp.ok:
                return resp.status_code, 0
            with open(dest, "wb") as f:
                for chunk in resp.iter_content(16384):
                    f.write(chunk)
            return 200, os.path.getsize(dest)
        except Exception:
            if attempt < attempts:
                time.sleep(2 * attempt)
            else:
                return -1, 0


def main():
    if len(sys.argv) < 3:
        print("Usage: python scripts/yupoo-download.py <url> <slug>")
        print("Exemple: python scripts/yupoo-download.py https://yishan-ess.x.yupoo.com/albums/210965292 hoodie-25sp-zip")
        sys.exit(1)

    album_url = sys.argv[1].rstrip("/")
    slug = sys.argv[2]

    match = re.match(r"https?://([^/]+)/albums/(\d+)", album_url)
    if not match:
        print(f"[error] URL non reconnue : {album_url}")
        print("        Format attendu : https://<shop>.x.yupoo.com/albums/<id>")
        sys.exit(1)

    host = match.group(1)
    base_url = f"https://{host}"
    page_url = album_url if "uid=" in album_url else album_url + "?uid=1"

    session = make_session()
    session.headers["Referer"] = base_url
    session.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"

    print(f"[>] Chargement : {page_url}")
    # Visit root first to get cookies (mimics browser navigation)
    session.get(base_url, timeout=10)
    time.sleep(0.5)

    resp = session.get(page_url, timeout=15)
    if not resp.ok:
        print(f"[error] HTTP {resp.status_code}")
        sys.exit(1)

    shop_match = re.search(r"photo\.yupoo\.com/([^/]+)/([a-f0-9]+)/", resp.text)
    if not shop_match:
        print("[error] Aucune image photo.yupoo.com trouvee dans la page.")
        print("        L'album est peut-etre prive ou l'URL est incorrecte.")
        sys.exit(1)

    shop_name = shop_match.group(1)

    photo_ids_raw = re.findall(
        rf"photo\.yupoo\.com/{re.escape(shop_name)}/([a-f0-9]+)/", resp.text
    )
    seen = set()
    photo_ids = []
    for pid in photo_ids_raw:
        if pid not in seen:
            seen.add(pid)
            photo_ids.append(pid)

    print(f"[>] {len(photo_ids)} photo(s) trouvee(s) (shop: {shop_name})")

    out_dir = os.path.join("public", "images", "products", slug)
    os.makedirs(out_dir, exist_ok=True)

    done = 0
    for i, photo_id in enumerate(photo_ids, start=1):
        img_url = f"https://photo.yupoo.com/{shop_name}/{photo_id}/big.jpg"
        filename = f"{str(i).zfill(2)}.jpg"
        dest = os.path.join(out_dir, filename)

        status, size = download_with_retry(session, img_url, dest, referer=page_url)
        if status == 200:
            print(f"  {filename} OK  ({size // 1024} KB)")
            done += 1
        else:
            print(f"  {filename} FAIL  (status {status})")

        # Polite delay between requests
        if i < len(photo_ids):
            time.sleep(0.8)

    print(f"\n[OK] {done}/{len(photo_ids)} images dans {out_dir}")


if __name__ == "__main__":
    main()
