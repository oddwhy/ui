# Comparison Table

Features compared across plans or products, with a sticky first column.

```twig {"preview":true}
<twig:ComparisonTable title="Compare" highlight="{{ 1 }}" columns="{{ ['Solo', 'Team', 'Scale'] }}" rows="{{ [
    {feature: 'Invoices a month', values: ['20', 'Unlimited', 'Unlimited']},
    {feature: 'Reminders', values: [true, true, true]},
    {feature: 'Exports', values: [false, true, true]},
    {feature: 'Single sign-on', values: [false, false, true]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ComparisonTable columns="{{ plans }}" rows="{{ features }}" />
```

## API Reference

::: api-reference
