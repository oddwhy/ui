# Billing Toggle

A monthly and yearly switch with a saving badge, and prices that roll when it changes.

```twig {"preview":true}
<div class="grid justify-items-center gap-5">
    <twig:BillingToggle />
    <twig:BillingToggle:Price amounts="{{ {monthly: 29, yearly: 23} }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:BillingToggle value="yearly" />
<twig:BillingToggle:Price amounts="{{ plan.prices }}" period="yearly" />
```

## API Reference

::: api-reference
