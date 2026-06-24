---
name: imggen-image-generation
description: Generate and edit images using Azure OpenAI GPT-Image models via the `imggen` CLI. Use this skill when the user asks to create, generate, make, or edit images with AI. Supports text-to-image and image editing. Trigger on requests like "create an image", "generate a picture", "make me a logo", "edit this photo", "add X to this image".
---

# imggen Image Generation

Generate and edit images using Azure OpenAI GPT-Image-1.5 via the `imggen` CLI located in `generator/`.

## Prerequisites

- `AZURE_OPENAI_ENDPOINT` environment variable must be set
- `AZURE_OPENAI_API_KEY` environment variable must be set
- Poetry project in `generator/` folder with `openai` + `typer` dependencies

## Usage

Run from anywhere in the project:

```bash
poetry run --directory generator imggen <command> [options]
```

## Commands

### Generate

```bash
poetry run --directory generator imggen generate "<prompt>" [options]
```

| Option | Default | Description |
|--------|---------|-------------|
| `--size <WxH>` | `1024x1024` | Image dimensions (multiples of 16, max 1024px edge) |
| `--quality <q>` | `medium` | `low`, `medium`, or `high` |
| `--format <f>` | `png` | `png` or `jpg` |
| `--n <num>` | `1` | Number of images (1-2) |

### Edit

```bash
poetry run --directory generator imggen edit "<prompt>" --image <file> [options]
```

| Option | Required | Description |
|--------|----------|-------------|
| `--image <file>` | Yes | Input image path |
| `--mask <file>` | No | Mask image for targeted edits |
| `--size <WxH>` | No | Output dimensions (default: 1024x1024) |
| `--quality <q>` | No | `low`, `medium`, or `high` |
| `--format <f>` | No | `png` or `jpg` |
| `--n <num>` | No | Number of outputs (1-2) |

## Output

Images are saved in the current working directory as:
- Generate: `generated_image_<unixTimestamp>.<ext>`
- Edit: `edited_image_<unixTimestamp>.<ext>`

## Constraints

- Both edges must be multiples of 16px
- Max edge: 1,024px
- Aspect ratio: up to 3:1
- Pixel range: 65,536 - 1,048,576
- Max 2 images per request

## Workflow

### Step 1: Craft the Prompt

Be specific about subject, style, mood, and composition. See `examples/` for templates.

### Step 2: Generate

```bash
poetry run --directory generator imggen generate "A fluffy orange tabby cat on a velvet armchair, soft sunlight, photorealistic" --size 1024x1024 --quality high --format png
```

### Step 3: Iterate or Edit

If refinement is needed, edit the generated image:

```bash
poetry run --directory generator imggen edit "add sunglasses to the cat" --image generated_image_1.png --format png
```
