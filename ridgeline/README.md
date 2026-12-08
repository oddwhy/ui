# Ridgeline

Overlapping curves, one per group, to compare distributions.

```twig {"preview":true}
<twig:Ridgeline label="Response time by region" class="max-w-lg" rows="{{ [
    {label: 'Europe', values: [1, 6, 18, 30, 16, 8, 3, 1]},
    {label: 'America', values: [0, 3, 8, 16, 28, 18, 9, 3]},
    {label: 'Asia', values: [0, 1, 4, 9, 15, 24, 20, 8]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Ridgeline label="Scores" rows="{{ distributions }}" />
```

## API Reference

::: api-reference
