# Popover

Floating content that opens from a button and closes on Escape or on an outside click.

```twig {"preview":true}
<twig:Popover>
    <twig:Popover:Trigger class="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium">Open popover</twig:Popover:Trigger>
    <twig:Popover:Content class="p-3">
        <p class="font-medium">Dimensions</p>
        <p class="text-muted-foreground">Set the dimensions of the layer.</p>
    </twig:Popover:Content>
</twig:Popover>
```

## Installation

::: installation

## Usage

```twig
<twig:Popover>
    <twig:Popover:Trigger>Open</twig:Popover:Trigger>
    <twig:Popover:Content side="top" align="end">…</twig:Popover:Content>
</twig:Popover>
```

## API Reference

::: api-reference
