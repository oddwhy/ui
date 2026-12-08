# Bottom Sheet

A sheet for small screens: it rises from the bottom and can be dragged down to close.

```twig {"preview":true}
<twig:BottomSheet title="Share invoice" description="Drag the handle down to close." trigger="Share">
    <div class="grid gap-2">
        {% for label in ['Copy link', 'Send by email', 'Download PDF'] %}
            <button type="button" class="rounded-control border border-border px-4 py-3 text-start text-sm hover:bg-muted">{{ label }}</button>
        {% endfor %}
    </div>
</twig:BottomSheet>
```

## Installation

::: installation

## Usage

```twig
<twig:BottomSheet title="Options" trigger="More">…</twig:BottomSheet>
```

## API Reference

::: api-reference
