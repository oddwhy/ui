# Checkbox

A native checkbox with a drawn check, a label and a description. It supports the indeterminate state.

```twig {"preview":true}
<div class="grid">
    <twig:Checkbox label="Email me the invoices" description="One message for each payment." name="invoices" checked />
    <twig:Checkbox label="Select all" name="all" indeterminate />
    <twig:Checkbox label="Weekly summary" name="weekly" />
    <twig:Checkbox label="Unavailable on this plan" name="sms" disabled />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Checkbox label="I accept the terms" name="terms" value="1" required />
```

## API Reference

::: api-reference
