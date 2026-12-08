# Command Palette

A search over commands opened with Ctrl or Cmd + K, with groups and keyboard navigation.

```twig {"preview":true}
<div class="grid min-h-96 place-items-center p-6">
    <twig:CommandPalette groups="{{ [
        {label: 'Navigate', commands: [{id: 'invoices', label: 'Go to invoices', icon: 'lucide:receipt'}, {id: 'team', label: 'Go to team', icon: 'lucide:users'}]},
        {label: 'Create', commands: [{id: 'invoice', label: 'New invoice', icon: 'lucide:plus', keys: 'N'}]},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:CommandPalette groups="{{ commands }}" data-action="command-palette:run->app#command" />
```

## API Reference

::: api-reference
