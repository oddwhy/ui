# Radio Cards

Selectable option cards for choices that need more than a label: plans, shipping speeds, regions. One ring glides from card to card.

```twig {"preview":true}
<twig:RadioCards label="Plan" value="team" class="w-full max-w-xl" options="{{ [
    {value: 'solo', label: 'Solo', description: 'For one person.', meta: '9 €', icon: 'lucide:user'},
    {value: 'team', label: 'Team', description: 'Up to 20 seats.', meta: '29 €', icon: 'lucide:users'},
    {value: 'scale', label: 'Scale', meta: '99 €', icon: 'lucide:building-2', disabled: true, disabledReason: 'Ask for access.'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:RadioCards label="Shipping" name="shipping" layout="list" options="{{ shippingOptions }}" />
```

## API Reference

::: api-reference
