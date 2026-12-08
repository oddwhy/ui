# Toast

A short message that leaves by itself. It pauses while hovered. Render it from a flash message.

```twig {"preview":true}
<div class="grid w-full max-w-md gap-3">
    <twig:Toast title="Invoice sent" description="Acme will receive it in a minute." duration="{{ 0 }}" />
    <twig:Toast type="error" title="Payment failed" description="The card was declined." duration="{{ 0 }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
{% for message in app.flashes('success') %}
    <twig:Toast title="{{ message }}" />
{% endfor %}
```

## API Reference

::: api-reference
