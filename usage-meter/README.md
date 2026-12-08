# Usage Meter

How much of a quota is used, split by what uses it.

```twig {"preview":true}
<div class="grid w-full max-w-md gap-8">
    <twig:UsageMeter label="Storage" unit="GB" limit="{{ 50 }}" segments="{{ [{label: 'Invoices', value: 12.4}, {label: 'Attachments', value: 18}, {label: 'Backups', value: 6.2}] }}" />
    <twig:UsageMeter label="API calls" unit="k" limit="{{ 100 }}" decimals="{{ 0 }}" segments="{{ [{label: 'Production', value: 96}, {label: 'Staging', value: 12}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:UsageMeter label="Seats" limit="{{ plan.seats }}" decimals="{{ 0 }}" segments="{{ usage }}" />
```

## API Reference

::: api-reference
