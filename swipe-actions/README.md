# Swipe Actions

A row that reveals actions when it is swiped, or from a menu button with the keyboard.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-2">
    {% for title in ['Invoice from Acme', 'Weekly report'] %}
        <twig:SwipeActions actions="{{ [{id: 'archive', label: 'Archive', icon: 'lucide:archive'}, {id: 'delete', label: 'Delete', icon: 'lucide:trash-2', tone: 'danger'}] }}">
            <p class="font-medium">{{ title }}</p>
            <p class="text-xs text-muted-foreground">Swipe left</p>
        </twig:SwipeActions>
    {% endfor %}
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:SwipeActions actions="{{ actions }}">…</twig:SwipeActions>
```

## API Reference

::: api-reference
