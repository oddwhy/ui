# Search Field

A search input with an icon and a button that clears it.

```twig {"preview":true}
<twig:SearchField label="Search invoices" name="q" value="Acme" placeholder="Number or customer" field:class="w-full max-w-sm" />
```

## Installation

::: installation

## Usage

```twig
<twig:SearchField label="Search" name="q" value="{{ app.request.query.get('q') }}" />
```

## API Reference

::: api-reference
