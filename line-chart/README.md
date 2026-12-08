# Line Chart

One or several series over time, with gridlines, a legend and values on hover.

```twig {"preview":true}
<twig:LineChart label="Payments" class="max-w-xl" labels="{{ ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'] }}" series="{{ [{name: 'Paid', values: [24, 32, 28, 41, 47, 52]}, {name: 'Failed', values: [4, 6, 3, 5, 2, 3]}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:LineChart label="Visits" labels="{{ days }}" series="{{ [{name: 'Visits', values: counts}] }}" />
```

## API Reference

::: api-reference
