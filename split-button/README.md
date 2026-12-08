# Split Button

A main action with a menu of related ones beside it.

```twig {"preview":true}
<div class="flex min-h-56 items-start gap-4">
    <twig:SplitButton label="Send invoice" actions="{{ [{label: 'Schedule', icon: 'lucide:clock'}, {label: 'Save as draft', icon: 'lucide:file'}] }}" />
    <twig:SplitButton label="Export" variant="secondary" actions="{{ [{label: 'As CSV'}, {label: 'As PDF'}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:SplitButton label="Merge" actions="{{ options }}" data-action="split-button:main->pr#merge" />
```

## API Reference

::: api-reference
