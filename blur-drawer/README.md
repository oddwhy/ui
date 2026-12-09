# Blur Drawer

A drawer with no background. It arrives blurred and gets sharp, while the page behind it gets blurred, the most at its edge.

```twig {"preview":true}
<div class="relative isolate flex h-80 w-full flex-wrap items-center justify-center gap-2 overflow-hidden rounded-[2rem] border border-border bg-background">
    <twig:Aurora />
    {% for side in ['left', 'right'] %}
        <twig:BlurDrawer>
            <twig:BlurDrawer:Trigger>Open {{ side }}</twig:BlurDrawer:Trigger>
            <twig:BlurDrawer:Content title="Conversations" side="{{ side }}">
                <ul class="grid gap-1 text-xl">
                    <li class="rounded-lg bg-foreground/10 px-2 py-2.5">Plan the launch</li>
                    <li class="px-2 py-2.5">Fix the invoice export</li>
                    <li class="px-2 py-2.5">Ideas for the blog</li>
                </ul>
            </twig:BlurDrawer:Content>
        </twig:BlurDrawer>
    {% endfor %}
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:BlurDrawer>
    <twig:BlurDrawer:Trigger aria-label="Conversations"><twig:ux:icon name="lucide:menu" /></twig:BlurDrawer:Trigger>
    <twig:BlurDrawer:Content title="Conversations">…</twig:BlurDrawer:Content>
</twig:BlurDrawer>
```

The panel takes the whole width of a small screen, and 26rem from the `md` breakpoint. A click outside the panel closes the drawer.

The drawer has no background, so give the controls inside it a translucent one, such as `bg-foreground/5`, to let the colors of the blur through.

## API Reference

::: api-reference
