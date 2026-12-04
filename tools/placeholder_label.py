"""Apply the required attribution to generated raster artwork."""

from PIL import Image, ImageDraw, ImageFont


def mark_placeholder(image):
    label = "AI created placeholders"
    size = max(15, min(28, round(image.width * .024)))
    try:
        font = ImageFont.truetype("DejaVuSans-Bold.ttf", size)
    except OSError:
        font = ImageFont.load_default(size=size)
    margin = max(10, round(image.height * .024))
    padding = round(size * .42)

    image = image.convert("RGBA")
    overlay = Image.new("RGBA", image.size)
    draw = ImageDraw.Draw(overlay)
    left, top, right, bottom = font.getbbox(label)
    width = right - left + padding * 2
    height = bottom - top + padding * 2
    y = image.height - margin - height
    draw.rounded_rectangle((margin, y, margin + width, y + height), radius=5, fill=(20, 20, 20, 210))
    draw.text((margin + padding - left, y + padding - top), label, font=font, fill="white")
    return Image.alpha_composite(image, overlay).convert("RGB")
