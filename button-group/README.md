# Button Group

Related actions joined in one control, horizontal or vertical.

```twig {"preview":true}
<div class="flex flex-wrap items-start gap-6">
    <twig:ButtonGroup label="Document actions" items="{{ [{id: 'copy', label: 'Copy', icon: 'lucide:copy'}, {id: 'share', label: 'Share', icon: 'lucide:share-2'}, {id: 'more', label: 'More', icon: 'lucide:ellipsis', iconOnly: true}] }}" />
    <twig:ButtonGroup label="Zoom" orientation="vertical" size="sm" items="{{ [{id: 'in', label: 'Zoom in', icon: 'lucide:plus', iconOnly: true}, {id: 'out', label: 'Zoom out', icon: 'lucide:minus', iconOnly: true}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ButtonGroup label="View" items="{{ actions }}" data-action="button-group:select->view#run" />
```

## API Reference

::: api-reference
