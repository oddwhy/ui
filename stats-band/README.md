# Stats Band

A row of key figures that count up when scrolled to.

```twig {"preview":true}
<twig:StatsBand title="Used every day" stats="{{ [{label: 'Teams', value: 4200}, {label: 'Invoices sent', value: 1.8, suffix: 'M', decimals: 1}, {label: 'Paid on time', value: 94, suffix: '%'}, {label: 'Countries', value: 38}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:StatsBand stats="{{ figures }}" />
```

## API Reference

::: api-reference
