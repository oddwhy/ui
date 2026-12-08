# Copy Button

A button that copies a text and confirms with a check.

```twig {"preview":true}
<div class="flex items-center gap-2 rounded-lg border border-border bg-card py-1 ps-3 pe-1 font-mono text-xs">
    composer require symfony/ux-toolkit
    <twig:CopyButton value="composer require symfony/ux-toolkit" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:CopyButton value="{{ command }}" label="Copy command" />
```

## API Reference

::: api-reference
