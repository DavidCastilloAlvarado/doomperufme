import base64
import os
import time

from openai import AzureOpenAI
import typer

app = typer.Typer(help="Azure OpenAI GPT-Image CLI")

DEPLOYMENT = "gpt-image-2"
API_VERSION = "2025-04-01-preview"
MAX_IMAGES = 2
MIN_PIXELS = 256 * 256
MAX_PIXELS = 1024 * 1024
MAX_EDGE = 1_024


def _build_client():
    endpoint = os.getenv("AZURE_OPENAI_ENDPOINT")
    key = os.getenv("AZURE_OPENAI_API_KEY")
    if not endpoint or not key:
        typer.echo("Error: set AZURE_OPENAI_ENDPOINT and AZURE_OPENAI_API_KEY")
        raise typer.Exit(1)
    return AzureOpenAI(
        api_version=API_VERSION,
        azure_endpoint=endpoint,
        api_key=key,
    )


def _validate_size(value: str) -> str:
    try:
        w, h = (int(x) for x in value.split("x"))
    except (ValueError, TypeError):
        typer.echo(f"Error: invalid size format '{value}', use WIDTHxHEIGHT")
        raise typer.Exit(1)

    if w < 16 or h < 16:
        typer.echo("Error: both edges must be >= 16")
        raise typer.Exit(1)
    if w % 16 != 0 or h % 16 != 0:
        typer.echo("Error: both edges must be multiples of 16")
        raise typer.Exit(1)
    if w > MAX_EDGE or h > MAX_EDGE:
        typer.echo(f"Error: long edge cannot exceed {MAX_EDGE}px")
        raise typer.Exit(1)
    ratio = max(w, h) / min(w, h)
    if ratio > 3:
        typer.echo("Error: aspect ratio must be <= 3:1")
        raise typer.Exit(1)
    pixels = w * h
    if pixels < MIN_PIXELS or pixels > MAX_PIXELS:
        typer.echo(f"Error: pixel count {pixels} out of range ({MIN_PIXELS}–{MAX_PIXELS})")
        raise typer.Exit(1)
    return value


def _save_images(response, prefix: str, ext: str):
    data = getattr(response, "data", None)
    if not data:
        typer.echo("Error: no images in response")
        raise typer.Exit(1)
    timestamp = int(time.time())
    for i, item in enumerate(data):
        b64 = getattr(item, "b64_json", None)
        if not b64:
            continue
        ts = timestamp + i if i > 0 else timestamp
        filename = f"{prefix}_{ts}.{ext}"
        with open(filename, "wb") as f:
            f.write(base64.b64decode(b64))
        typer.echo(f"Saved: {filename}")


@app.command()
def generate(
    prompt: str = typer.Argument(help="Text description of the image"),
    size: str = typer.Option("1024x1024", callback=_validate_size, help="WIDTHxHEIGHT"),
    quality: str = typer.Option("medium", help="low, medium, high"),
    fmt: str = typer.Option("png", "--format", help="png or jpg"),
    n: int = typer.Option(1, help=f"Number of images (1-{MAX_IMAGES})"),
):
    """Generate images from a text prompt."""
    if quality not in ("low", "medium", "high"):
        typer.echo("Error: quality must be low, medium, or high")
        raise typer.Exit(1)
    if fmt not in ("png", "jpg"):
        typer.echo("Error: format must be png or jpg")
        raise typer.Exit(1)
    if n < 1 or n > MAX_IMAGES:
        typer.echo(f"Error: n must be between 1 and {MAX_IMAGES}")
        raise typer.Exit(1)

    ext = "png" if fmt == "png" else "jpeg"
    client = _build_client()

    typer.echo(f"Generating {n} image(s) at {size}, quality={quality}, format={fmt} ...")
    response = client.images.generate(
        model=DEPLOYMENT,
        prompt=prompt,
        n=n,
        size=size,
        quality=quality,
        output_format=ext,
    )
    _save_images(response, "generated_image", fmt)


@app.command()
def edit(
    prompt: str = typer.Argument(help="Description of the edit"),
    image: str = typer.Option(None, exists=True, file_okay=True, dir_okay=False, help="Input image file path"),
    mask: str = typer.Option(None, exists=True, file_okay=True, dir_okay=False, help="Optional mask image path"),
    size: str = typer.Option("1024x1024", callback=_validate_size, help="WIDTHxHEIGHT"),
    quality: str = typer.Option("medium", help="low, medium, high"),
    fmt: str = typer.Option("png", "--format", help="png or jpg"),
    n: int = typer.Option(1, help=f"Number of images (1-{MAX_IMAGES})"),
):
    """Edit an existing image with a text prompt."""
    if not image:
        typer.echo("Error: --image is required")
        raise typer.Exit(1)
    if quality not in ("low", "medium", "high"):
        typer.echo("Error: quality must be low, medium, or high")
        raise typer.Exit(1)
    if fmt not in ("png", "jpg"):
        typer.echo("Error: format must be png or jpg")
        raise typer.Exit(1)
    if n < 1 or n > MAX_IMAGES:
        typer.echo(f"Error: n must be between 1 and {MAX_IMAGES}")
        raise typer.Exit(1)

    client = _build_client()
    typer.echo(f"Editing '{image}' ...")

    with open(image, "rb") as img_f:
        kwargs: dict = {
            "image": img_f,
            "prompt": prompt,
            "n": n,
            "size": size,
            "quality": quality,
            "output_format": "png" if fmt == "png" else "jpeg",
        }
        if mask:
            with open(mask, "rb") as mask_f:
                kwargs["mask"] = mask_f
                response = client.images.edit(**kwargs)
        else:
            response = client.images.edit(**kwargs)

    _save_images(response, "edited_image", fmt)


if __name__ == "__main__":
    app()
