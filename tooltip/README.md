# Tooltip

A short label that appears when an element is hovered or focused. CSS only.

```twig {"preview":true}
<twig:Tooltip content="Copy to clipboard">
    <twig:Button variant="outline" size="icon" aria-label="Copy">
        <twig:ux:icon name="lucide:copy" />
    </twig:Button>
</twig:Tooltip>
```

## Installation

::: installation

## Usage

```twig
<twig:Tooltip content="Regenerate" side="bottom">
    <button type="button">…</button>
</twig:Tooltip>
```

## API Reference

::: api-reference
