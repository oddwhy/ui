# Popover

A floating panel opened by a button. It closes on Escape or on an outside click, and returns the focus.

```twig {"preview":true}
<div class="flex min-h-64 items-start justify-center">
    <twig:Popover>
        <twig:Popover:Trigger class="rounded-control border border-border bg-card px-4 py-2.5 text-sm font-medium">Open popover</twig:Popover:Trigger>
        <twig:Popover:Content class="grid w-72 gap-3">
            <div>
                <p class="font-medium">Notifications</p>
                <p class="text-muted-foreground">You get an email when a run ends.</p>
            </div>
            <twig:Popover:Close class="justify-self-end rounded-control bg-foreground px-4 py-2 text-sm font-medium text-background">Done</twig:Popover:Close>
        </twig:Popover:Content>
    </twig:Popover>
</div>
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
