# Card Stack

A pile of cards: swipe or press to send the top one to the back.

```twig {"preview":true}
<twig:CardStack cards="{{ [
    {title: 'Review INV-0042', description: 'Acme asked for a new due date.', meta: 'Billing'},
    {title: 'Approve the refund', description: 'Order 812, 49 €.', meta: 'Support'},
    {title: 'Sign the contract', description: 'Waiting since Monday.', meta: 'Legal'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:CardStack cards="{{ tasks }}" />
```

## API Reference

::: api-reference
