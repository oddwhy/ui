# Dropdown Menu

A menu of actions opened by a button, with arrow keys and typeahead.

```twig {"preview":true}
<div class="min-h-64">
    <twig:DropdownMenu label="Actions" items="{{ [
        {label: 'Duplicate', icon: 'lucide:copy'},
        {label: 'Download PDF', icon: 'lucide:download'},
        {label: 'Archive', icon: 'lucide:archive', disabled: true},
        {label: 'Delete', icon: 'lucide:trash-2', destructive: true, separatorBefore: true},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:DropdownMenu label="Options" items="{{ menu }}" data-action="dropdown-menu:select->invoice#run" />
```

## API Reference

::: api-reference
