# Reorderable List

Items put in order by dragging, or with the keyboard.

```twig {"preview":true}
<twig:ReorderableList name="steps" class="max-w-sm" items="{{ [{id: '1', label: 'Send the invoice', meta: 'Day 0'}, {id: '2', label: 'First reminder', meta: 'Day 7'}, {id: '3', label: 'Second reminder', meta: 'Day 14'}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ReorderableList name="order" items="{{ sections }}" />
```

## API Reference

::: api-reference
