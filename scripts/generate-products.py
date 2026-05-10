import json
import os
import re
from pathlib import Path
from collections import defaultdict

SCRIPT_DIR = Path(__file__).parent
ROOT_DIR = SCRIPT_DIR.parent

ALBUMS_FILE = SCRIPT_DIR / "albums.json"
IMAGES_DIR = ROOT_DIR / "public" / "images" / "products"
OUTPUT_FILE = ROOT_DIR / "data" / "products.json"

IGNORED_SLUGS = {"all-item-catalogue", "discord", "nba"}

DEFAULT_SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"]


def detect_category(name: str, slug: str) -> str:
    text = (name + " " + slug).lower()
    if "kids" in text:
        return "kids"
    if "hoodie" in text and ("zip" in text or "half-zip" in text or "halfzip" in text or "full-zip" in text or "fullzip" in text):
        return "halfzip-fullzip"
    if "zip" in text and "hoodie" not in text:
        return "halfzip-fullzip"
    if re.search(r'\bzip\b', text) and "hoodie" in text:
        # zip hoodie → halfzip-fullzip
        return "halfzip-fullzip"
    if "hoodie" in text:
        return "hoodie"
    if "sweatpants" in text or re.search(r'\bpants\b', text):
        return "sweatpants"
    if "shorts" in text:
        return "shorts"
    if "crewneck" in text:
        return "crewneck"
    if re.search(r'\bsshirt\b|s-shirt', text):
        return "s-shirt"
    if re.search(r'\blshirt\b|l-shirt|\blong\b', text):
        return "l-shirt"
    if re.search(r'relaxed[-\s]pants', text):
        return "sweatpants"
    if re.search(r'\bt-shirt\b|\btee\b|\bbasic\b', text):
        return "s-shirt"
    return "other"


def detect_collection(name: str, slug: str) -> str:
    text = (name + " " + slug).lower()
    if "kids" in text and not re.search(r'2[0-9]{3}|[0-9]{2}(fw|ss|su|as|sp)', text):
        return "kids"
    if re.search(r'25sp|25ss|25as\b', text):
        return "2025"
    if re.search(r'\b2025\b', text):
        return "2025"
    if re.search(r'24fw|24ss|24su|24as\b', text):
        return "2024"
    if re.search(r'\b2024\b', text):
        return "2024"
    if re.search(r'23fw|23ss|ss23|fw23\b', text):
        return "2023"
    if re.search(r'\b2023\b', text):
        return "2023"
    if re.search(r'22fw|22ss|ss22|fw22\b', text):
        return "2022"
    if re.search(r'\b2022\b', text):
        return "2022"
    if re.search(r'21ss|ss21|21fw|fw21\b', text):
        return "2021"
    if re.search(r'\b2021\b', text):
        return "2021"
    if re.search(r'20ss|ss20|20fw|fw20\b', text):
        return "2020"
    if re.search(r'\b2020\b', text):
        return "2020"
    if re.search(r'19ss|ss19|19fw|fw19\b', text):
        return "2019"
    if re.search(r'\b2019\b', text):
        return "2019"
    if "kids" in text:
        return "kids"
    return "unknown"


def clean_name(name: str) -> str:
    # Remove trailing/leading whitespace and normalize internal spaces
    return re.sub(r'\s+', ' ', name).strip()


def get_images(slug: str) -> list[str]:
    folder = IMAGES_DIR / slug
    if not folder.exists():
        return []
    files = sorted(
        f.name for f in folder.iterdir()
        if f.is_file() and f.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}
    )
    return [f"/images/products/{slug}/{f}" for f in files]


def main():
    with open(ALBUMS_FILE, encoding="utf-8") as f:
        albums = json.load(f)

    products = []
    category_counts = defaultdict(int)

    for album in albums:
        slug = album.get("slug", "").strip()
        name = album.get("name", "").strip()

        if not slug or slug in IGNORED_SLUGS:
            continue

        images = get_images(slug)
        if not images:
            print(f"  [skip] No images found for: {slug}")
            continue

        category = detect_category(name, slug)
        collection = detect_collection(name, slug)

        product = {
            "id": slug,
            "slug": slug,
            "name": clean_name(name),
            "price": 0,
            "images": images,
            "coverImage": images[0],
            "category": category,
            "collection": collection,
            "description": "",
            "sizes": DEFAULT_SIZES,
            "tags": [],
        }

        products.append(product)
        category_counts[category] += 1

    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(products, f, ensure_ascii=False, indent=2)

    print(f"\n{len(products)} produits crees -> {OUTPUT_FILE.relative_to(ROOT_DIR)}")
    print("\nRepartition par categorie :")
    for cat, count in sorted(category_counts.items(), key=lambda x: -x[1]):
        print(f"  {cat:<20} {count}")


if __name__ == "__main__":
    main()
