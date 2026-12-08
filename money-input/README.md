# Money Input

An amount with its currency, grouped as you leave the field, with quick additions and limits.

```twig {"preview":true}
<twig:MoneyInput label="Invoice amount" name="amount" value="{{ 1250 }}" max="{{ 5000 }}" class="max-w-xs" />
```

## Installation

::: installation

## Usage

```twig
<twig:MoneyInput label="Price" name="price" currency="USD" min="{{ 1 }}" />
```

## API Reference

::: api-reference
