"""Lager app-ikonene til beredskapslageret (samme motiv som canvas-ikonet i index.html).

Kjør:  python scripts/lag_ikoner.py
Skriver icon-192.png og icon-512.png i mapperota (repoet som GitHub Pages serverer).
"""
from pathlib import Path

from PIL import Image, ImageDraw

MAPPE = Path(__file__).resolve().parent.parent / "."
BAKGRUNN = (11, 17, 32, 255)        # #0b1120
GRONN = (16, 185, 129, 255)         # #10b981
GRONN_FYLL = (16, 185, 129, 41)     # rgba(16,185,129,0.16)
HVIT = (236, 253, 245, 255)         # #ecfdf5


def lag_ikon(storrelse: int) -> Image.Image:
    s = storrelse
    skala = 4  # tegn stort og krymp for glatte kanter
    S = s * skala
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    d.rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * 0.22), fill=BAKGRUNN)

    # Skjold (samme punkter som i createAppIconDataUrl)
    skjold = [
        (S * 0.50, S * 0.18),
        (S * 0.78, S * 0.29),
        (S * 0.78, S * 0.52),
    ]
    # Buet bunn: tilnærmet med punkter langs to kvadratiske kurver
    def kurve(p0, p1, p2, n=24):
        return [
            (
                (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t**2 * p2[0],
                (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t**2 * p2[1],
            )
            for t in [i / n for i in range(1, n + 1)]
        ]

    skjold += kurve((S * 0.78, S * 0.52), (S * 0.78, S * 0.73), (S * 0.50, S * 0.84))
    skjold += kurve((S * 0.50, S * 0.84), (S * 0.22, S * 0.73), (S * 0.22, S * 0.52))
    skjold += [(S * 0.22, S * 0.29)]

    lag = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lag)
    ld.polygon(skjold, fill=GRONN_FYLL)
    img.alpha_composite(lag)
    d.line(skjold + [skjold[0]], fill=GRONN, width=int(S * 0.055), joint="curve")

    # Hake
    hake = [(S * 0.37, S * 0.51), (S * 0.46, S * 0.61), (S * 0.65, S * 0.41)]
    d.line(hake, fill=HVIT, width=int(S * 0.065), joint="curve")
    for p in hake:
        r = S * 0.065 / 2
        d.ellipse((p[0] - r, p[1] - r, p[0] + r, p[1] + r), fill=HVIT)

    return img.resize((s, s), Image.LANCZOS)


if __name__ == "__main__":
    MAPPE.mkdir(parents=True, exist_ok=True)
    for st in (192, 512):
        sti = MAPPE / f"icon-{st}.png"
        lag_ikon(st).save(sti, optimize=True)
        print(f"skrev {sti} ({sti.stat().st_size} byte)")
