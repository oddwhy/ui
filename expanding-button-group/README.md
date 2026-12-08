# Expanding Button Group

Icon actions where the chosen one widens to show its label, then confirms.

```twig {"preview":true}
<twig:ExpandingButtonGroup label="Message actions" items="{{ [
    {id: 'copy', label: 'Copy', icon: 'lucide:copy', doneLabel: 'Copied'},
    {id: 'save', label: 'Save', icon: 'lucide:bookmark', doneLabel: 'Saved'},
    {id: 'delete', label: 'Delete', icon: 'lucide:trash-2', tone: 'danger', doneLabel: 'Deleted'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ExpandingButtonGroup label="Actions" items="{{ actions }}" data-action="expanding-button-group:select->message#run" />
```

## API Reference

::: api-reference
