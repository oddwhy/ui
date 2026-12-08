# Scroll Area

A scrolling region whose edges fade while there is more to read.

```twig {"preview":true}
<twig:ScrollArea label="Activity" class="h-48 w-full max-w-xs rounded-panel border border-border bg-card">
    <ul class="m-0 grid list-none gap-3 p-4 text-sm">
        {% for i in 1..14 %}
            <li>Invoice INV-00{{ 30 + i }} was paid.</li>
        {% endfor %}
    </ul>
</twig:ScrollArea>
```

## Installation

::: installation

## Usage

```twig
<twig:ScrollArea orientation="horizontal">
    <div class="flex gap-2">…</div>
</twig:ScrollArea>
```

## API Reference

::: api-reference
