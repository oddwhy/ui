# Plan Comparison

Pricing plans side by side with a monthly and yearly switch.

```twig {"preview":true}
<twig:PlanComparison plans="{{ [
    {name: 'Solo', monthly: 9, yearly: 7, url: '#', features: ['20 invoices a month', 'Email reminders']},
    {name: 'Team', monthly: 29, yearly: 23, url: '#', highlighted: true, features: ['Unlimited invoices', 'Up to 20 seats', 'Exports']},
    {name: 'Scale', monthly: 99, yearly: 79, url: '#', features: ['Everything in Team', 'Single sign-on', 'Priority support']},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:PlanComparison plans="{{ plans }}" currency="$" />
```

## API Reference

::: api-reference
