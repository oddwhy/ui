# Tooltip

A short label shown on hover or keyboard focus. The first one waits a moment, the next ones open at once.

```twig {"preview":true}
<div class="flex gap-2">
    <twig:Tooltip content="Copy to clipboard">
        <twig:Button variant="secondary" class="w-11 px-0" aria-label="Copy"><twig:ux:icon name="lucide:copy" /></twig:Button>
    </twig:Tooltip>
    <twig:Tooltip content="Regenerate the answer">
        <twig:Button variant="secondary" class="w-11 px-0" aria-label="Regenerate"><twig:ux:icon name="lucide:refresh-cw" /></twig:Button>
    </twig:Tooltip>
    <twig:Tooltip content="Share this conversation" side="bottom">
        <twig:Button variant="secondary" class="w-11 px-0" aria-label="Share"><twig:ux:icon name="lucide:share-2" /></twig:Button>
    </twig:Tooltip>
</div>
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
