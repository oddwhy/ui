# File Tree

The files an agent touched, as a tree. Folders open, changed files carry A, M or D marks, and the arrow keys walk the tree.

```twig {"preview":true}
<twig:FileTree
    class="w-full max-w-xs"
    expanded="{{ ['src', 'src/Billing'] }}"
    selected="src/Billing/Total.php"
    tree="{{ [
        {name: 'src', children: [
            {name: 'Billing', children: [
                {name: 'Invoice.php'},
                {name: 'Total.php', status: 'modified'},
                {name: 'TaxRule.php', status: 'added'},
            ]},
            {name: 'Legacy.php', status: 'deleted'},
        ]},
        {name: 'composer.json'},
    ] }}"
/>
```

## Installation

::: installation

## Usage

```twig
<twig:FileTree tree="{{ run.files }}" expanded="{{ ['src'] }}" data-action="file-tree:select->preview#open" />
```

## API Reference

::: api-reference
