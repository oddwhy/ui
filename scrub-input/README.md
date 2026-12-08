# Scrub Input

A compact number for property panels. Drag the label to change it, or type a calculation such as 12*4.

```twig {"preview":true}
<div class="grid w-full max-w-xs grid-cols-2 gap-2">
    <twig:ScrubInput label="W" value="{{ 320 }}" unit="px" name="width" />
    <twig:ScrubInput label="H" value="{{ 180 }}" unit="px" name="height" />
    <twig:ScrubInput label="Opacity" value="{{ 80 }}" min="{{ 0 }}" max="{{ 100 }}" unit="%" />
    <twig:ScrubInput label="Angle" value="{{ 45 }}" unit="°" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ScrubInput label="X" name="x" value="{{ layer.x }}" unit="px" />
```

## API Reference

::: api-reference
