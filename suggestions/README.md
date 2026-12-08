# Suggestions

A row of follow-up prompts that scrolls sideways on small screens.

```twig {"preview":true}
<twig:Suggestions class="w-full max-w-lg">
    <twig:Suggestions:Item><twig:ux:icon name="lucide:bug" /> Find the cause</twig:Suggestions:Item>
    <twig:Suggestions:Item><twig:ux:icon name="lucide:flask-conical" /> Write a test</twig:Suggestions:Item>
    <twig:Suggestions:Item><twig:ux:icon name="lucide:file-text" /> Summarize the changes</twig:Suggestions:Item>
</twig:Suggestions>
```

## Installation

::: installation

## Usage

```twig
<twig:Suggestions>
    {% for prompt in prompts %}
        <twig:Suggestions:Item data-action="live#action" data-live-action-param="ask" data-live-prompt-param="{{ prompt }}">{{ prompt }}</twig:Suggestions:Item>
    {% endfor %}
</twig:Suggestions>
```

## API Reference

::: api-reference
