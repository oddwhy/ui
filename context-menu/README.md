# Context Menu

A menu that opens on right click, on a long press or with the menu key.

```twig {"preview":true}
<div class="min-h-64 w-full max-w-sm">
    <twig:ContextMenu items="{{ [{label: 'Open', icon: 'lucide:external-link'}, {label: 'Rename', icon: 'lucide:pencil'}, {label: 'Delete', icon: 'lucide:trash-2', destructive: true}] }}">
        <div class="grid h-32 place-items-center rounded-panel border border-dashed border-input text-sm text-muted-foreground">Right click here</div>
    </twig:ContextMenu>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ContextMenu items="{{ actions }}">
    <article>…</article>
</twig:ContextMenu>
```

## API Reference

::: api-reference
