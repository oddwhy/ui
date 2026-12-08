# Drawer

A panel that slides from an edge of the screen, as a modal.

```twig {"preview":true}
<div class="flex flex-wrap gap-2">
    {% for side in ['right', 'left', 'bottom'] %}
        <twig:Drawer>
            <twig:Drawer:Trigger>Open {{ side }}</twig:Drawer:Trigger>
            <twig:Drawer:Content title="Filters" description="Narrow the list of invoices." side="{{ side }}">
                <p class="text-sm">Put your form here.</p>
            </twig:Drawer:Content>
        </twig:Drawer>
    {% endfor %}
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Drawer>
    <twig:Drawer:Trigger>Filters</twig:Drawer:Trigger>
    <twig:Drawer:Content title="Filters" side="left">…</twig:Drawer:Content>
</twig:Drawer>
```

## API Reference

::: api-reference
