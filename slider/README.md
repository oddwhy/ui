# Slider

A native range input with a readout, marks and a bubble over the thumb while it moves.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-6">
    <twig:Slider label="Monthly budget" name="budget" value="{{ 400 }}" max="{{ 1000 }}" step="{{ 50 }}" suffix=" €" />
    <twig:Slider label="Seats" name="seats" value="{{ 25 }}" max="{{ 100 }}" marks="{{ [{value: 0, label: '0'}, {value: 25, label: '25'}, {value: 50, label: '50'}, {value: 100, label: '100'}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Slider label="Volume" name="volume" value="{{ 30 }}" suffix="%" />
```

## API Reference

::: api-reference
