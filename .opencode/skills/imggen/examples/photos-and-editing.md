# Photography and Editing Prompts

## Photorealistic Generation

### Product Photography
```bash
poetry run --directory generator imggen generate "Professional product photo of sleek wireless headphones on clean white surface. Soft studio lighting from left, subtle shadow, sharp focus, commercial 4K quality" --size 1024x1024 --quality high --format jpg
```

### Food Photography
```bash
poetry run --directory generator imggen generate "Rustic sourdough bread on wooden cutting board. Warm natural lighting, shallow depth of field, artisanal kitchen blurred background, food magazine quality" --size 1024x1024 --quality high --format jpg
```

### Landscape
```bash
poetry run --directory generator imggen generate "Mountain peaks reflected in calm alpine lake at golden hour. Dramatic lighting, rich colors, wide angle, professional nature photography" --size 1024x512 --quality high --format jpg
```

### Interior Design
```bash
poetry run --directory generator imggen generate "Modern Scandinavian living room. Natural wood, white walls, green plants, large windows with natural light, minimalist furniture, cozy textiles" --size 1024x1024 --quality high --format png
```

## Image Editing Examples

### Background Replacement
```bash
poetry run --directory generator imggen edit "Replace background with clean light blue to white gradient, keep subject unchanged" --image generated_image_1.png --format png
```

### Style Transfer
```bash
poetry run --directory generator imggen edit "Transform into watercolor painting style, preserve composition and subjects" --image generated_image_1.png --format png
```

### Add Elements
```bash
poetry run --directory generator imggen edit "Add a hot air balloon floating in sky at upper right corner" --image generated_image_1.png --format png
```

### Remove Elements
```bash
poetry run --directory generator imggen edit "Remove person in background, fill naturally with surrounding environment" --image generated_image_1.png --format png
```

### Lighting Enhancement
```bash
poetry run --directory generator imggen edit "Enhance to warm golden hour lighting, add subtle lens flare" --image generated_image_1.png --format jpg
```

### Color Grading
```bash
poetry run --directory generator imggen edit "Apply cinematic color grading with teal shadows and orange highlights" --image generated_image_1.png --format jpg
```
