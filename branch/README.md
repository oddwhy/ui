# Branch

Flip between the regenerated versions of a reply.

```twig {"preview":true}
<twig:Branch class="w-full max-w-md text-sm">
    <twig:Branch:Version>The renewal failed because the card had expired.</twig:Branch:Version>
    <twig:Branch:Version>The card on file expired in November, so the renewal charge was declined.</twig:Branch:Version>
    <twig:Branch:Version>Short answer: expired card. Ask the customer to update it, then retry.</twig:Branch:Version>
</twig:Branch>
```

## Installation

::: installation

## Usage

```twig
<twig:Branch>
    {% for version in message.versions %}
        <twig:Branch:Version>{{ version }}</twig:Branch:Version>
    {% endfor %}
</twig:Branch>
```

## API Reference

::: api-reference
