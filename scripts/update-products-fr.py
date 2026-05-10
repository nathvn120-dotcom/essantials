"""
Update products.json:
- Add XXS to all sizes
- Add French name translation in parentheses
- Generate French descriptions in Fear of God Essentials style
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).parent.parent
PRODUCTS_FILE = ROOT / "data" / "products.json"

NEW_SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"]


# ---------- Season detection ----------
def get_season_label(slug, name):
    t = (slug + " " + name).lower()
    if "25sp" in t: return "Printemps 2025"
    if "25as" in t: return "Automne 2025"
    if "25ss" in t: return "Printemps/Été 2025"
    if "24fw" in t: return "Automne/Hiver 2024"
    if "24su" in t: return "Été 2024"
    if "24ss" in t: return "Printemps/Été 2024"
    if "fw23" in t or "23fw" in t: return "Automne/Hiver 2023"
    if "ss23" in t or "23ss" in t: return "Printemps/Été 2023"
    if "2022fw" in t or "22fw" in t: return "Automne/Hiver 2022"
    if "2022ss" in t or "22ss" in t or ("1977" in t and "2022" in t): return "Printemps/Été 2022"
    if "2022" in t: return "2022"
    if "2021ss" in t or "21ss" in t: return "Printemps/Été 2021"
    if "2020ss" in t or "20ss" in t: return "Printemps/Été 2020"
    if "2019" in t or "19ss" in t: return "Printemps/Été 2019"
    if "2023" in t: return "2023"
    return None


# ---------- Material detection ----------
def get_material(slug, name):
    t = (slug + " " + name).lower()
    if "480gsm" in t: return "tissu fleece 480g premium"
    if "nylon" in t: return "matière nylon technique"
    if "velvet" in t or "velvety" in t: return "coton avec impression velours signature"
    if "heavy" in t: return "coton lourd 400g"
    if "running" in t: return "matière légère technique"
    if "basic-tee" in t or "basic tee" in t: return "coton doux 200g"
    if "cloud" in t: return "tissu fleece ultra-doux Collection Cloud"
    if "polar" in t or "polor" in t: return "polaire épaisse doublée"
    if "fleece" in t: return "tissu fleece premium"
    if "kids" in t: return "coton doux certifié"
    return None


# ---------- Logo / print detail ----------
def get_logo(slug, name):
    t = (slug + " " + name).lower()
    if "metallic-logo" in t or "metallic logo" in t:
        return "Logo métallique Essentials signature au devant."
    if "rubber-logo" in t or "rubber logo" in t:
        return "Logo Essentials en caoutchouc signature."
    if "1977" in t and ("velvet" in t or "velvety" in t):
        return "Inscription '1977' en velours signature recto-verso."
    if "white" in t and ("velvet" in t or "velvety" in t):
        return "Imprimé velours blanc Essentials recto-verso."
    if "velvet" in t or "velvety" in t:
        return "Imprimé velours noir Essentials recto-verso."
    if "1977" in t:
        return "Inscription '1977' Essentials brodée."
    if "union-x-fog" in t or "union x fog" in t:
        return "Logo co-brandé collaboration exclusive Union x Fear of God."
    if "cloud" in t:
        return "Broderie Essentials Collection Cloud."
    if "state" in t:
        return "Broderie 'State' Essentials."
    if "black-core" in t or ("black" in t and "core" in t):
        return "Broderie Essentials Black Core."
    if "core" in t:
        return "Broderie Essentials Core Collection."
    return "Broderie Essentials signature au devant."


# ---------- Description generation ----------
def generate_description(p):
    slug = p["slug"]
    name = p["name"]
    category = p["category"]
    t = (slug + " " + name).lower()

    season = get_season_label(slug, name)
    material = get_material(slug, name)
    logo = get_logo(slug, name)
    s = f" {season}" if season else ""

    if category == "kids" or "kids" in t:
        if "zip" in t and "hoodie" in t:
            base = "Hoodie zippé enfant"
        elif "hoodie" in t:
            base = "Hoodie enfant"
        elif "crewneck" in t:
            base = "Sweatshirt col rond enfant"
        elif "sweatpants" in t:
            base = "Jogging enfant"
        elif "t-shirt" in t or "sshirt" in t:
            base = "T-shirt enfant"
        elif "shorts" in t:
            base = "Short enfant"
        else:
            base = "Pièce enfant"
        if not material:
            material = "coton doux premium"
        return (
            f"{base}{s} Fear of God Essentials. "
            f"Mêmes finitions premium que la ligne adulte, {material}. "
            f"Coupe adaptée, confortable et stylée. {logo}"
        )

    if category == "hoodie":
        if not material:
            material = "tissu fleece premium"
        return (
            f"Hoodie oversize{s} Fear of God Essentials. "
            f"Coupe oversize signature en {material}. "
            f"{logo} "
            f"Port élégant et décontracté pour toutes les occasions."
        )

    if category == "halfzip-fullzip":
        if "full-zip" in t or "fullzip" in t or "full zip" in t:
            type_name = "Veste full zip"
        elif "half-zip" in t or "halfzip" in t or "half zip" in t:
            type_name = "Sweat demi-zip"
        else:
            type_name = "Hoodie zippé"
        if not material:
            material = "tissu fleece premium"
        return (
            f"{type_name}{s} Fear of God Essentials. "
            f"Coupe oversize en {material}. "
            f"{logo} "
            f"Porté ouvert ou fermé, il s'adapte à tous les styles."
        )

    if category == "sweatpants":
        if not material:
            material = "tissu fleece premium"
        return (
            f"Jogging oversize{s} Fear of God Essentials. "
            f"Coupe ample, taille élastiquée avec cordon de serrage, en {material}. "
            f"{logo} "
            f"Confort et style streetwear signature au quotidien."
        )

    if category == "shorts":
        if not material:
            material = "tissu premium"
        return (
            f"Short oversize{s} Fear of God Essentials. "
            f"Coupe ample en {material}. "
            f"{logo} "
            f"Polyvalent et confortable, parfait pour toutes les occasions."
        )

    if category == "crewneck":
        if not material:
            material = "tissu fleece premium"
        return (
            f"Sweatshirt col rond{s} Fear of God Essentials. "
            f"Coupe oversize en {material}. "
            f"{logo} "
            f"Pièce incontournable du dressing streetwear de luxe."
        )

    if category == "s-shirt":
        if not material:
            material = "coton premium"
        return (
            f"T-shirt oversize{s} Fear of God Essentials. "
            f"Coupe déstructurée en {material}. "
            f"{logo} "
            f"Le basique de luxe incontournable du vestiaire Fear of God."
        )

    if category == "l-shirt":
        if not material:
            material = "coton premium"
        return (
            f"T-shirt manches longues{s} Fear of God Essentials. "
            f"Coupe oversize en {material}. "
            f"{logo} "
            f"L'essentiel du vestiaire Fear of God pour les saisons fraîches."
        )

    # fallback
    if not material:
        material = "tissu premium"
    return (
        f"Pièce{s} Fear of God Essentials en {material}. "
        f"{logo} "
        f"Style oversize signature."
    )


# ---------- Name translation ----------
# Ordered replacements (longer phrases first to avoid partial matches)
NAME_REPLACEMENTS = [
    # Multi-word phrases first
    ("Polor Fleece Jackets Half Zip Or Full Zip", "Vestes Polaires Zippées"),
    ("Polar Fleece Jackets Half Zip Or Full Zip", "Vestes Polaires Zippées"),
    ("Union X Fog Hoodie Sweatpants", "Hoodie & Jogging Union x FOG"),
    ("Union X Fog T-Shirt Shorts", "T-Shirt & Short Union x FOG"),
    ("Ess Full Zip Hoodie", "Veste Full Zip"),
    ("Ess Crewneck Sweatshirt", "Sweatshirt Col Rond"),
    ("Ess Patch Pants", "Pantalon Patch"),
    ("Essentials Fear Of God Made In China Version", "Fear of God Essentials Chine"),
    ("Essentials Rubber Logo Short Sleeve T-Shirt", "T-Shirt Logo Caoutchouc Essentials"),
    ("Essentials Fear Of God", "Fear of God Essentials"),
    ("Nylon Fleece Hoodie", "Hoodie Fleece Nylon"),
    ("480Gsm Fleece", "Fleece 480g"),
    ("480gsm Fleece", "Fleece 480g"),
    ("Half-Zip Sweatshirt", "Sweat Demi-Zip"),
    ("Half Zip Sweatshirt", "Sweat Demi-Zip"),
    ("Half-Zip Hoodie", "Hoodie Demi-Zip"),
    ("Half Zip Hoodie", "Hoodie Demi-Zip"),
    ("Full Zip Hoodie", "Veste Full Zip"),
    ("Zip Hoodie", "Hoodie Zippé"),
    ("Crewneck Sweatshirts", "Sweatshirts Col Rond"),
    ("Crewneck Sweatshirt", "Sweatshirt Col Rond"),
    ("Running Shorts", "Short de Course"),
    ("Relaxed Pants", "Pantalon Décontracté"),
    ("Patch Pants", "Pantalon Patch"),
    ("Heavy T-Shirt", "T-Shirt Épais"),
    ("Basic Tee", "T-Shirt Basique"),
    ("Short Sleeve T-Shirt Men", "T-Shirt Homme"),
    ("Short Sleeve T-Shirt Women", "T-Shirt Femme"),
    ("Short Sleeve T-Shirt", "T-Shirt"),
    ("Long Slv T-Shirt", "T-Shirt Manches Longues"),
    ("Long-Sleeve T-Shirt", "T-Shirt Manches Longues"),
    ("Long Sleeve T-Shirt", "T-Shirt Manches Longues"),
    ("Long-Slv T-Shirt", "T-Shirt Manches Longues"),
    ("Front Back Black Velvety Letter", "Imprimé Velours Noir RV"),
    ("Front Back Velvety Print", "Imprimé Velours RV"),
    ("Black Velvety Print", "Imprimé Velours Noir"),
    ("Front Back White Velvety Letter", "Imprimé Velours Blanc RV"),
    ("Front White Velvety Letter", "Imprimé Velours Blanc"),
    ("Front White Velvety-Letter", "Imprimé Velours Blanc"),
    ("Cloud Collection", "Collection Cloud"),
    ("Core Collection", "Collection Core"),
    ("Classic Hoodies", "Hoodies Classiques"),
    ("Classic Hoodie", "Hoodie Classique"),
    ("State Hoodie", "Hoodie State"),
    ("State Crewneck", "Col Rond State"),
    ("State Sweatpants", "Jogging State"),
    ("Black Core", "Black Core"),
    ("Metallic-Logo", "Logo Métallique"),
    ("Metallic Logo", "Logo Métallique"),
    ("Rubber Logo", "Logo Caoutchouc"),
    ("Velvety Print", "Imprimé Velours"),
    ("Velvety", "Velours"),
    ("Velvet", "Velours"),
    ("Nylon Fleece", "Fleece Nylon"),
    ("Drop 2", "Drop 2"),
    ("Drop-2", "Drop 2"),
    ("Sweatpants", "Jogging"),
    ("Sweatshirt", "Sweatshirt"),
    ("Crewneck", "Col Rond"),
    ("Hoodie", "Hoodie"),
    ("T-Shirt", "T-Shirt"),
    ("S-Shirt", "T-Shirt"),
    ("L-Shirt", "T-Shirt ML"),
    ("Shorts", "Short"),
    ("Collection", "Collection"),
    ("Kids", "Enfants"),
    ("Men", "Homme"),
    ("Women", "Femme"),
    ("Core", "Core"),
    ("State", "State"),
    ("Cloud", "Cloud"),
    ("Fleece", "Fleece"),
    ("Ess", ""),
    ("Union X Fog", "Union x FOG"),
    ("Union x Fog", "Union x FOG"),
]


def translate_name(name):
    result = name
    for eng, fr in NAME_REPLACEMENTS:
        pattern = re.compile(r'\b' + re.escape(eng) + r'\b', re.IGNORECASE)
        result = pattern.sub(fr, result)
    result = re.sub(r'\s+', ' ', result).strip()
    return result


def add_fr_name(original_name):
    fr = translate_name(original_name)
    if fr and fr.strip() != original_name.strip():
        return f"{original_name} ({fr})"
    return original_name


# ---------- Main ----------
def main():
    with open(PRODUCTS_FILE, encoding="utf-8") as f:
        products = json.load(f)

    for p in products:
        # 1. Add XXS to sizes
        current = p.get("sizes", [])
        if "XXS" not in current:
            p["sizes"] = NEW_SIZES

        # 2. French name (add translation in parentheses if not already there)
        name = p["name"]
        if "(" not in name:
            p["name"] = add_fr_name(name)

        # 3. Generate description only if empty
        if not p.get("description"):
            p["description"] = generate_description(p)

    with open(PRODUCTS_FILE, "w", encoding="utf-8") as f:
        json.dump(products, f, ensure_ascii=False, indent=2)

    print(f"Updated {len(products)} products in {PRODUCTS_FILE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
