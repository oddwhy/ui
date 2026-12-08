# Reactions

Emoji reactions with their counts, and a picker to add one.

```twig {"preview":true}
<div class="min-h-32 pt-16">
    <twig:Reactions reactions="{{ [{emoji: '👍', count: 4, mine: true}, {emoji: '🎉', count: 2}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Reactions reactions="{{ comment.reactions }}" data-action="reactions:toggle->comment#react" />
```

## API Reference

::: api-reference
