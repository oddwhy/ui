# Radio Group

A list of native radios with descriptions. One highlight travels to the chosen row.

```twig {"preview":true}
<twig:RadioGroup label="Billing period" value="yearly" class="w-full max-w-sm" options="{{ [
    {value: 'monthly', label: 'Monthly', description: 'Billed every month.'},
    {value: 'yearly', label: 'Yearly', description: 'Two months free.'},
    {value: 'custom', label: 'Custom', description: 'Talk to us first.'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:RadioGroup label="Plan" name="plan" value="{{ plan }}" options="{{ plans }}" />
```

## API Reference

::: api-reference
