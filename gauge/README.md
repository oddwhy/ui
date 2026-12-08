# Gauge

One value on a half circle, colored by how close it is to the limit.

```twig {"preview":true}
<div class="flex flex-wrap justify-center gap-6">
    <twig:Gauge label="CPU" value="{{ 42 }}" suffix="%" />
    <twig:Gauge label="Memory" value="{{ 81 }}" suffix="%" />
    <twig:Gauge label="Disk" value="{{ 95 }}" suffix="%" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Gauge label="Quota" value="{{ used }}" max="{{ limit }}" />
```

## API Reference

::: api-reference
