# Button

Displays a button or a link that looks like a button.

```twig {"preview":true}
<div class="flex flex-wrap items-center gap-2">
    <twig:Button>Button</twig:Button>
    <twig:Button variant="secondary">Secondary</twig:Button>
    <twig:Button variant="outline">Outline</twig:Button>
    <twig:Button variant="ghost">Ghost</twig:Button>
    <twig:Button variant="destructive">Destructive</twig:Button>
    <twig:Button variant="link">Link</twig:Button>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Button variant="outline">Button</twig:Button>
```

## Examples

### Size

Use the `size` prop to change the size of the button.

```twig {"preview":true}
<div class="flex flex-wrap items-center gap-2">
    <twig:Button size="xs" variant="outline">Extra small</twig:Button>
    <twig:Button size="sm" variant="outline">Small</twig:Button>
    <twig:Button variant="outline">Default</twig:Button>
    <twig:Button size="lg" variant="outline">Large</twig:Button>
    <twig:Button size="icon" variant="outline" aria-label="Send">
        <twig:ux:icon name="lucide:arrow-up" />
    </twig:Button>
</div>
```

## API Reference

::: api-reference
