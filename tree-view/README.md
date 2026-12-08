# Tree View

A tree of items that open and close, with arrow key navigation and selection.

```twig {"preview":true}
<twig:TreeView label="Workspace" class="max-w-xs" expanded="{{ ['billing'] }}" selected="invoices" items="{{ [
    {id: 'billing', label: 'Billing', icon: 'lucide:folder', children: [
        {id: 'invoices', label: 'Invoices', icon: 'lucide:file-text'},
        {id: 'payments', label: 'Payments', icon: 'lucide:file-text'},
    ]},
    {id: 'team', label: 'Team', icon: 'lucide:folder', children: [{id: 'members', label: 'Members', icon: 'lucide:file-text'}]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:TreeView items="{{ menu }}" data-action="tree-view:select->nav#open" />
```

## API Reference

::: api-reference
