# Tree Table

A table whose rows have children that open and close.

```twig {"preview":true}
<twig:TreeTable label="Costs" class="max-w-xl" expanded="{{ ['infra'] }}" columns="{{ [{key: 'name', label: 'Item'}, {key: 'owner', label: 'Owner'}, {key: 'cost', label: 'Cost', align: 'end'}] }}" rows="{{ [
    {id: 'infra', name: 'Infrastructure', owner: 'Noah', cost: '1 240 €', children: [
        {id: 'db', name: 'Database', owner: 'Noah', cost: '640 €'},
        {id: 'cdn', name: 'CDN', owner: 'Lina', cost: '600 €'},
    ]},
    {id: 'tools', name: 'Tools', owner: 'Maya', cost: '310 €', children: [{id: 'design', name: 'Design', owner: 'Maya', cost: '310 €'}]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:TreeTable columns="{{ columns }}" rows="{{ tree }}" />
```

## API Reference

::: api-reference
