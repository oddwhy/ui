# Progress

A bar with an optional label and percentage. The fill and the number move together, and a check lands at 100%.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-6">
    <twig:Progress value="{{ 62 }}" label="Uploading invoices" showValue />
    <twig:Progress value="{{ 8 }}" max="{{ 8 }}" label="Tests" showValue />
    <twig:Progress value="{{ 30 }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Progress value="{{ run.done }}" max="{{ run.total }}" label="Indexing" showValue />
```

## Update from JavaScript

Set the `data-progress-percent-value` attribute, between 0 and 100, and the bar follows.

## API Reference

::: api-reference
