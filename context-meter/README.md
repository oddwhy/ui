# Context Meter

How full the context window of the model is. Hover for the token breakdown and the cost.

```twig {"preview":true}
<div class="flex items-center gap-4 pb-40">
    <twig:ContextMeter used="{{ 42000 }}" max="{{ 200000 }}" breakdown="{{ {input: 31000, output: 8000, cached: 3000} }}" cost="{{ 0.18 }}" />
    <twig:ContextMeter used="{{ 150000 }}" max="{{ 200000 }}" />
    <twig:ContextMeter used="{{ 192000 }}" max="{{ 200000 }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ContextMeter used="{{ usage.tokens }}" max="{{ model.contextWindow }}" cost="{{ usage.cost }}" />
```

## API Reference

::: api-reference
