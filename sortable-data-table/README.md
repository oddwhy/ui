# Sortable Data Table

A table sorted by clicking its headers, with row selection.

```twig {"preview":true}
<twig:SortableDataTable label="Invoices" selectable class="max-w-xl" columns="{{ [{key: 'number', label: 'Number'}, {key: 'customer', label: 'Customer'}, {key: 'total', label: 'Total', align: 'end'}] }}" rows="{{ [
    {id: '1', number: 'INV-0042', customer: 'Acme', total: {label: '1 250 €', sort: 1250}},
    {id: '2', number: 'INV-0043', customer: 'Globex', total: {label: '320 €', sort: 320}},
    {id: '3', number: 'INV-0044', customer: 'Initech', total: {label: '4 800 €', sort: 4800}},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:SortableDataTable columns="{{ columns }}" rows="{{ invoices }}" />
```

## API Reference

::: api-reference
