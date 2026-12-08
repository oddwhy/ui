# Resizable Panels

Columns separated by handles that can be dragged or moved with the arrow keys.

```twig {"preview":true}
<div class="h-56 w-full max-w-xl overflow-hidden rounded-panel border border-border bg-card text-sm">
    <twig:ResizablePanels>
        <twig:ResizablePanels:Panel size="{{ 30 }}" class="p-4">Files</twig:ResizablePanels:Panel>
        <twig:ResizablePanels:Panel size="{{ 45 }}" class="p-4">Editor</twig:ResizablePanels:Panel>
        <twig:ResizablePanels:Panel size="{{ 25 }}" class="p-4">Preview</twig:ResizablePanels:Panel>
    </twig:ResizablePanels>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ResizablePanels>
    <twig:ResizablePanels:Panel size="{{ 30 }}">…</twig:ResizablePanels:Panel>
    <twig:ResizablePanels:Panel size="{{ 70 }}">…</twig:ResizablePanels:Panel>
</twig:ResizablePanels>
```

## API Reference

::: api-reference
