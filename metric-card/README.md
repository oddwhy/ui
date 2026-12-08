# Metric Card

One number with its context and change. It counts up when it comes into view.

```twig {"preview":true}
<div class="grid w-full max-w-xl gap-3 sm:grid-cols-2">
    <twig:MetricCard label="Revenue" value="{{ 48200 }}" suffix=" €" change="+12%" context="vs last month" />
    <twig:MetricCard label="Failed payments" value="{{ 2.4 }}" suffix="%" change="-0.8" context="vs last month" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:MetricCard label="Active users" value="{{ stats.active }}" context="last 30 days" />
```

## API Reference

::: api-reference
