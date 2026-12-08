# Pagination

Numbered links to the pages of a list. Plain links, so they work without JavaScript and with Turbo.

```twig {"preview":true}
<twig:Pagination page="{{ 6 }}" pageCount="{{ 20 }}" url="#page-{page}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Pagination page="{{ page }}" pageCount="{{ pages }}" url="{{ path('app_invoices') ~ '?page={page}' }}" />
```

## API Reference

::: api-reference
