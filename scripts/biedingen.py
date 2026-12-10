"""Haalt het huidige bod per kavel op bij Auction Today en schrijft assets/veiling/biedingen.json.

Wordt elke paar minuten uitgevoerd door .github/workflows/biedingen.yml.
Alleen bedrag en aantal biedingen worden bewaard: geen namen of e-mailadressen.
"""
import json, pathlib, time, urllib.request
from datetime import datetime, timezone

SHOP = "0jfaxc-7d.myshopify.com"
URL = ("https://" + SHOP + "/apps/auction-today/customer-portal/api/auction-last-bid"
       "?shop=" + SHOP + "&productId={p}&variantId={v}&customerId=0&auctionId={a}")

# handle (zoals in de link op veiling.html): (productId, variantId, auctionId)
KAVELS = {
    "kavel-1-appel-grien":          (16313929859406, 61911735042382, 310312),
    "kavel-2-hieele-hans-grien":    (16313929400654, 61911734583630, 310322),
    "kavel-3-oos-nienof":           (16313929498958, 61911734681934, 310314),
    "kavel-4-wettelmania":          (16313929564494, 61911734747470, 310316),
    "kavel-5-flipken":              (16313929531726, 61911734714702, 310317),
    "kavel-6-slaghmoiljer":         (16313929630030, 61911734813006, 310318),
    "kavel-7-blout-tempelierken":   (16313929662798, 61911734845774, 310321),
    "kavel-8-marieken":             (16313929728334, 61911734911310, 310315),
    "kavel-9-ma-papau-en-de-rest":  (16313929761102, 61911734944078, 310313),
    "kavel-10-grauisj-geschiljert": (16313929826638, 61911735009614, 310320),
    "kavel-11-int-zwet":            (16317930078542, 61928105869646, 310614),
}

OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "veiling" / "biedingen.json"


def fetch(p, v, a):
    req = urllib.request.Request(URL.format(p=p, v=v, a=a), headers={"User-Agent": "biedingen-site/1.0 (riddersindewortelorde.be)"})
    with urllib.request.urlopen(req, timeout=20) as r:
        d = json.load(r)
    bids = d.get("auctionBiddings") or []
    amounts = [float(b["amount"]) for b in bids if b.get("amount") is not None]
    return {"bod": max(amounts) if amounts else None, "aantal": int(d.get("numberOfBids") or len(bids))}


def main():
    old = {}
    if OUT.exists():
        old = json.loads(OUT.read_text(encoding="utf-8")).get("kavels", {})
    kavels, changed = {}, False
    for handle, ids in KAVELS.items():
        try:
            kavels[handle] = fetch(*ids)
        except Exception as e:  # bij een fout de vorige waarde houden
            print("fout bij", handle, e)
            kavels[handle] = old.get(handle, {"bod": None, "aantal": 0})
        changed |= kavels[handle] != old.get(handle)
        time.sleep(1)
    if changed or not OUT.exists():
        OUT.parent.mkdir(parents=True, exist_ok=True)
        data = {"bijgewerkt": datetime.now(timezone.utc).isoformat(timespec="seconds"), "kavels": kavels}
        OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("biedingen.json bijgewerkt")
    else:
        print("geen nieuwe biedingen")


if __name__ == "__main__":
    main()
