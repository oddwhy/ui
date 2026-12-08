# Icon Morph

A toggle whose icon morphs into another one: menu to close, play to pause.

```twig {"preview":true}
<div class="flex gap-3">
    <twig:IconMorph label="Menu" />
    <twig:IconMorph label="Play" icons="play-pause" />
    <twig:IconMorph label="Expand" icons="plus-minus" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:IconMorph label="Menu" data-action="icon-morph:change->nav#toggle" />
```

## API Reference

::: api-reference
