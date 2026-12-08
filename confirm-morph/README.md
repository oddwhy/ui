# Confirm Morph

A destructive button that turns into its own confirmation, in place.

```twig {"preview":true}
<twig:ConfirmMorph label="Delete invoice" question="Delete INV-0042?" />
```

## Installation

::: installation

## Usage

```twig
<twig:ConfirmMorph action="{{ path('app_invoice_delete', {id: invoice.id}) }}" csrfToken="{{ csrf_token('delete') }}" />
```

## API Reference

::: api-reference
