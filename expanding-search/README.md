# Expanding Search

A search that waits as an icon button, then grows into a field with results.

```twig {"preview":true}
<div class="min-h-80 w-full max-w-md">
    <twig:ExpandingSearch label="Search the workspace" items="{{ [
        {id: '1', title: 'Invoices', meta: 'Page'},
        {id: '2', title: 'Payment settings', meta: 'Settings', keywords: ['stripe']},
        {id: '3', title: 'Team members', meta: 'Page'},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ExpandingSearch label="Search" items="{{ pages }}" data-action="expanding-search:select->nav#visit" />
```

## API Reference

::: api-reference
