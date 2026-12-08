# Number Field

A number with minus and plus buttons. Holding a button repeats, and a note appears at the limits.

```twig {"preview":true}
<div class="flex flex-wrap items-start gap-8">
    <twig:NumberField label="Seats" name="seats" value="{{ 8 }}" min="{{ 1 }}" max="{{ 50 }}" description="Billed per seat." />
    <twig:NumberField label="Price" name="price" value="{{ 29 }}" suffix=" €" size="sm" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:NumberField label="Quantity" name="quantity" value="{{ 1 }}" min="{{ 1 }}" />
```

## API Reference

::: api-reference
