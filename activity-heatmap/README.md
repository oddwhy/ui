# Activity Heatmap

A year or a few months of daily activity, one square per day.

```twig {"preview":true}
<twig:ActivityHeatmap label="Invoices sent" unit="invoices" until="2026-12-08" weeks="{{ 18 }}" class="max-w-md" data="{{ {'2026-12-01': 3, '2026-12-02': 7, '2026-12-04': 1, '2026-11-24': 5, '2026-11-17': 9, '2026-11-03': 2, '2026-10-20': 4, '2026-10-06': 8, '2026-09-15': 6} }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ActivityHeatmap label="Commits" data="{{ commitsPerDay }}" weeks="{{ 52 }}" />
```

## API Reference

::: api-reference
