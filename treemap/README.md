# Treemap

Rectangles sized by value, to compare many parts of a whole.

```twig {"preview":true}
<twig:Treemap label="Storage by team" suffix=" GB" class="max-w-lg" data="{{ [{label: 'Design', value: 38}, {label: 'Engineering', value: 62}, {label: 'Sales', value: 18}, {label: 'Support', value: 12}, {label: 'Legal', value: 6}, {label: 'Finance', value: 22}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Treemap label="Costs" data="{{ costs }}" suffix=" €" />
```

## API Reference

::: api-reference
