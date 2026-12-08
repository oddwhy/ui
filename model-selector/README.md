# Model Selector

Picks the model of the next message. The list searches by name, provider or tag, grouped by provider.

```twig {"preview":true}
<div class="flex min-h-80 items-start">
    <twig:ModelSelector name="model" models="{{ [
        {id: 'opus', name: 'Claude Opus', provider: 'Anthropic', context: '1M', tags: ['reasoning']},
        {id: 'sonnet', name: 'Claude Sonnet', provider: 'Anthropic', context: '1M', tags: ['balanced']},
        {id: 'mistral-large', name: 'Mistral Large', provider: 'Mistral', context: '128k', tags: ['open weights']},
        {id: 'llama', name: 'Llama', provider: 'Meta', context: '128k', tags: ['local']},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ModelSelector name="model" value="{{ conversation.model }}" models="{{ models }}" />
```

## Forms

With a `name`, the component renders a hidden input, so the choice is sent with the surrounding form. Attributes prefixed with `input:` go to that input, for example `input:data-model="model"` in a Live Component.

## API Reference

::: api-reference
