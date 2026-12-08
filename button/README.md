# Button

A button with four variants, three sizes and a loading state. It presses in softly, and morphs to the width of a new label.

```twig {"preview":true}
<div class="flex flex-wrap items-center gap-3">
    <twig:Button>Primary</twig:Button>
    <twig:Button variant="secondary">Secondary</twig:Button>
    <twig:Button variant="ghost">Ghost</twig:Button>
    <twig:Button variant="danger">Delete</twig:Button>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Button variant="secondary" size="sm">Button</twig:Button>
```

## Loading

`loading` shows a spinner and ignores presses. In a Live Component, toggle it during a request with `data-loading="addAttribute(aria-busy)"`.

## Examples

### Size

Use the `size` prop to change the height of the button.

```twig {"preview":true}
<div class="flex flex-wrap items-center gap-3">
    <twig:Button size="sm" variant="secondary">Small</twig:Button>
    <twig:Button variant="secondary">Medium</twig:Button>
    <twig:Button size="lg" variant="secondary">Large</twig:Button>
    <twig:Button variant="secondary" class="w-11 px-0" aria-label="Send">
        <twig:ux:icon name="lucide:arrow-up" />
    </twig:Button>
</div>
```

### Loading and disabled

```twig {"preview":true}
<div class="flex flex-wrap items-center gap-3">
    <twig:Button loading>Saving</twig:Button>
    <twig:Button variant="secondary" loading>Saving</twig:Button>
    <twig:Button variant="secondary" disabled>Disabled</twig:Button>
</div>
```

## API Reference

::: api-reference
