# Donut Chart

The share of each part, with the total in the middle.

```twig {"preview":true}
<twig:DonutChart label="Revenue by plan" suffix=" k€" data="{{ [{label: 'Team', value: 48}, {label: 'Solo', value: 22}, {label: 'Scale', value: 30}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:DonutChart label="Tickets" data="{{ byStatus }}" />
```

## API Reference

::: api-reference
