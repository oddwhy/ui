# Filter Toolbar

A search, filter chips and a sort order in one form that submits on change. Works with Turbo Frames.

```twig {"preview":true}
<twig:FilterToolbar action="#" class="max-w-xl" filters="{{ [
    {name: 'status', label: 'Status', value: 'paid', options: [{value: 'paid', label: 'Paid'}, {value: 'due', label: 'Due'}]},
    {name: 'owner', label: 'Owner', options: [{value: 'maya', label: 'Maya'}, {value: 'noah', label: 'Noah'}]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:FilterToolbar query="{{ app.request.query.get('q') }}" filters="{{ filters }}" data-turbo-frame="invoices" />
```

## API Reference

::: api-reference
