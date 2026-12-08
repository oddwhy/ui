# Combobox

A list that filters as you type, with arrow keys and an empty state. The chosen value is sent with the form.

```twig {"preview":true}
<div class="min-h-96 w-full max-w-xs">
    <twig:Combobox label="Currency" name="currency" value="eur" options="{{ [
        {value: 'eur', label: 'Euro', keywords: ['EUR', '€']},
        {value: 'usd', label: 'US Dollar', keywords: ['USD', '$']},
        {value: 'gbp', label: 'Pound Sterling', keywords: ['GBP']},
        {value: 'chf', label: 'Swiss Franc', keywords: ['CHF']},
        {value: 'jpy', label: 'Yen', keywords: ['JPY']},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Combobox label="Assignee" name="assignee" options="{{ users }}" />
```

## API Reference

::: api-reference
