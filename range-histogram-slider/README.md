# Range Histogram Slider

A range picked over the distribution of the data, for prices, sizes or durations.

```twig {"preview":true}
<twig:RangeHistogramSlider label="Price" name="price" suffix=" €" bins="{{ 24 }}" start="{{ 20 }}" end="{{ 75 }}" class="max-w-sm" data="{{ [5, 12, 14, 18, 22, 24, 25, 27, 30, 31, 33, 35, 35, 38, 40, 41, 42, 44, 45, 45, 47, 49, 50, 52, 55, 58, 60, 62, 70, 74, 80, 88, 95] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:RangeHistogramSlider label="Price" name="price" data="{{ products|map(p => p.price) }}" />
```

## API Reference

::: api-reference
