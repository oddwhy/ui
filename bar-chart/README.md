# Bar Chart

Vertical bars with their values, for comparing a few categories.

```twig {"preview":true}
<twig:BarChart label="Revenue by month" suffix=" k€" class="max-w-md" data="{{ [{label: 'Jul', value: 32}, {label: 'Aug', value: 28}, {label: 'Sep', value: 41}, {label: 'Oct', value: 47}, {label: 'Nov', value: 52}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:BarChart label="Orders" data="{{ ordersByDay }}" />
```

## API Reference

::: api-reference
