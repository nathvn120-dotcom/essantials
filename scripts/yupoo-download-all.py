import re
import sys
import json
import os
import time
import shutil
import requests
from datetime import datetime
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ALBUMS_FILE = "scripts/albums.json"
PROGRESS_FILE = "scripts/progress.json"
IMAGES_ROOT = os.path.join("public", "images", "products")
SKIP_SLUGS = {"", "album-prive"}
MAX_ATTEMPTS = 3         # max retries per album across all loop iterations
DELAY_IMAGE = 0.7        # seconds between images
DELAY_ALBUM = 1.0        # seconds between albums
DELAY_RETRY = 30         # seconds before retrying a full pass with all errors


# ── HTTP ──────────────────────────────────────────────────────────────────────

def make_session():
    session = requests.Session()
    retry = Retry(total=4, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])
    session.mount("https://", HTTPAdapter(max_retries=retry))
    session.headers.update({
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                      "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
    })
    return session


def fetch_album_page(session, album_url, host):
    """Returns (shop_name, photo_ids, page_url) or raises RuntimeError."""
    base_url = f"https://{host}"
    page_url = album_url if "uid=" in album_url else album_url + "?uid=1"
    session.headers["Referer"] = base_url
    session.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"

    resp = session.get(page_url, timeout=15)
    if not resp.ok:
        raise RuntimeError(f"HTTP {resp.status_code}")

    shop_match = re.search(r"photo\.yupoo\.com/([^/]+)/([a-f0-9]+)/", resp.text)
    if not shop_match:
        raise RuntimeError("aucune image (album privé ?)")

    shop_name = shop_match.group(1)
    seen, ids = set(), []
    for pid in re.findall(rf"photo\.yupoo\.com/{re.escape(shop_name)}/([a-f0-9]+)/", resp.text):
        if pid not in seen:
            seen.add(pid)
            ids.append(pid)

    return shop_name, ids, page_url


def download_image(session, url, dest, referer, attempts=3):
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


# ── Progress ──────────────────────────────────────────────────────────────────

def load_progress():
    if os.path.exists(PROGRESS_FILE):
        with open(PROGRESS_FILE, encoding="utf-8") as f:
            data = json.load(f)
            # ensure both keys exist
            data.setdefault("completed", {})
            return data
    return {"completed": {}}


def save_progress(progress):
    with open(PROGRESS_FILE, "w", encoding="utf-8") as f:
        json.dump(progress, f, ensure_ascii=False, indent=2)


def count_jpgs(directory):
    try:
        return sum(1 for f in os.listdir(directory) if f.lower().endswith(".jpg"))
    except FileNotFoundError:
        return 0


def _ts():
    return datetime.now().isoformat(timespec="seconds")


# ── Album processing ──────────────────────────────────────────────────────────

def process_album(session, album, label, progress):
    """
    Returns: "skip" | "ok" | "partial" | "error"
    Updates progress in-place and persists on success.
    """
    slug = album["slug"]
    url  = album["url"]
    name = album["name"]
    out_dir = os.path.join(IMAGES_ROOT, slug)

    match = re.match(r"https?://([^/]+)/albums/(\d+)", url)
    if not match:
        print(f"  {label} [ERROR] URL invalide")
        return "error"
    host = match.group(1)

    # ── Fast skip: already marked complete ────────────────────────────────────
    if slug in progress["completed"]:
        expected = progress["completed"][slug]["count"]
        local = count_jpgs(out_dir)
        if local >= expected:
            print(f"  {label} ✓  skip ({local} images)")
            return "skip"
        # Folder was deleted or is incomplete — clear stale entry and recheck
        del progress["completed"][slug]

    # ── Fetch album page (needed to know expected count) ──────────────────────
    try:
        shop_name, photo_ids, page_url = fetch_album_page(session, url, host)
    except RuntimeError as e:
        print(f"  {label} [ERROR] {e}")
        return "error"

    expected = len(photo_ids)
    if expected == 0:
        print(f"  {label} [WARN] 0 photo trouvée — ignoré")
        return "error"

    # ── Check existing folder ─────────────────────────────────────────────────
    if os.path.isdir(out_dir):
        local = count_jpgs(out_dir)
        if local >= expected:
            print(f"  {label} ✓  déjà complet ({local} images)")
            progress["completed"][slug] = {"count": local, "at": _ts()}
            save_progress(progress)
            return "skip"
        print(f"  {label} ⚠️  incomplet ({local}/{expected}) → retéléchargement...")
        shutil.rmtree(out_dir, ignore_errors=True)

    # ── Download ──────────────────────────────────────────────────────────────
    os.makedirs(out_dir, exist_ok=True)
    print(f"  {label} ↓  {expected} photos  ({name})")

    done = 0
    for i, photo_id in enumerate(photo_ids, start=1):
        img_url  = f"https://photo.yupoo.com/{shop_name}/{photo_id}/big.jpg"
        filename = f"{str(i).zfill(2)}.jpg"
        dest     = os.path.join(out_dir, filename)

        status, size = download_image(session, img_url, dest, referer=page_url)
        if status == 200:
            done += 1
        else:
            print(f"    {filename} ✗  (HTTP {status})")

        if i < expected:
            time.sleep(DELAY_IMAGE)

    if done == expected:
        print(f"  {label} ✓  ({done}/{expected} images)")
        progress["completed"][slug] = {"count": done, "at": _ts()}
        save_progress(progress)
        return "ok"
    elif done > 0:
        print(f"  {label} ⚠️  partiel ({done}/{expected}) — sera retenté")
        shutil.rmtree(out_dir, ignore_errors=True)
        return "partial"
    else:
        print(f"  {label} [ERROR] 0 image téléchargée")
        shutil.rmtree(out_dir, ignore_errors=True)
        return "error"


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    with open(ALBUMS_FILE, encoding="utf-8") as f:
        all_albums = json.load(f)

    albums = [a for a in all_albums if a["slug"] not in SKIP_SLUGS]
    total  = len(albums)
    index  = {a["slug"]: i + 1 for i, a in enumerate(albums)}  # slug → 1-based position

    progress      = load_progress()
    attempt_counts = {}   # slug → failed attempts (resets each script run)

    # Warm up session cookies once
    session = make_session()
    session.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    try:
        first_host = re.match(r"https?://([^/]+)", albums[0]["url"]).group(1)
        session.get(f"https://{first_host}", timeout=10)
        time.sleep(0.5)
    except Exception:
        pass

    print(f"[>] {total} albums à traiter · progression sauvegardée dans {PROGRESS_FILE}\n")

    pass_num = 0
    while True:
        pass_num += 1
        pending = [
            a for a in albums
            if a["slug"] not in progress["completed"]
            and attempt_counts.get(a["slug"], 0) < MAX_ATTEMPTS
        ]
        if not pending:
            break

        if pass_num > 1:
            print(f"\n[loop #{pass_num}] {len(pending)} album(s) à compléter...\n")

        ok_count = partial_count = error_count = 0

        for i, album in enumerate(pending):
            slug  = album["slug"]
            gidx  = index[slug]
            label = f"[{gidx}/{total}] {slug}"

            result = process_album(session, album, label, progress)

            if result == "ok":
                ok_count += 1
            elif result == "skip":
                ok_count += 1      # already done counts as success
            elif result == "partial":
                attempt_counts[slug] = attempt_counts.get(slug, 0) + 1
                partial_count += 1
            else:
                attempt_counts[slug] = attempt_counts.get(slug, 0) + 1
                error_count += 1

            if i < len(pending) - 1:
                time.sleep(DELAY_ALBUM)

        # If every album in this pass failed, pause before retrying
        if ok_count == 0 and (partial_count + error_count) > 0:
            still = [
                a for a in albums
                if a["slug"] not in progress["completed"]
                and attempt_counts.get(a["slug"], 0) < MAX_ATTEMPTS
            ]
            if still:
                print(f"\n[!] Aucun progrès — pause {DELAY_RETRY}s avant retry...")
                time.sleep(DELAY_RETRY)

    # ── Final summary ─────────────────────────────────────────────────────────
    completed = len(progress["completed"])
    failed    = [a["slug"] for a in albums if a["slug"] not in progress["completed"]]

    print(f"\n{'='*62}")
    print(f"  Complétés : {completed}/{total}")
    if failed:
        print(f"  Échecs    : {len(failed)}")
        for s in failed:
            print(f"    - {s}")
        print(f"{'='*62}")
        return 1
    else:
        print(f"  Tous les albums téléchargés !")
        print(f"{'='*62}")
        return 0


if __name__ == "__main__":
    sys.exit(main())
