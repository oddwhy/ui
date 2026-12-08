# Skeleton

Grey shapes that stand for content while it loads.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-6">
    <twig:Skeleton avatar />
    <twig:Skeleton lines="{{ 4 }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<turbo-frame id="activity" src="{{ path('app_activity') }}">
    <twig:Skeleton lines="{{ 5 }}" />
</turbo-frame>
```

## API Reference

::: api-reference
