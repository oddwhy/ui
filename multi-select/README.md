# Multi Select

Several choices from a list. The field shows the first ones and counts the rest.

```twig {"preview":true}
<div class="min-h-80 w-full max-w-xs">
    <twig:MultiSelect label="Notify" name="notify" value="{{ ['billing', 'security', 'product'] }}" options="{{ [
        {value: 'billing', label: 'Billing'},
        {value: 'security', label: 'Security'},
        {value: 'product', label: 'Product'},
        {value: 'marketing', label: 'Marketing'},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:MultiSelect label="Labels" name="labels" value="{{ issue.labels }}" options="{{ labels }}" />
```

## API Reference

::: api-reference
