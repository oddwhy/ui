# Carousel

Slides that snap, with arrows and dots.

```twig {"preview":true}
<twig:Carousel label="Plans" class="max-w-sm">
    {% for slide in ['Invoices in seconds', 'Reminders that get paid', 'Exports for your accountant'] %}
        <div class="grid h-40 place-items-center rounded-panel border border-border bg-muted p-6 text-center font-medium">{{ slide }}</div>
    {% endfor %}
</twig:Carousel>
```

## Installation

::: installation

## Usage

```twig
<twig:Carousel>
    {% for image in images %}<img src="{{ image }}" alt="">{% endfor %}
</twig:Carousel>
```

## API Reference

::: api-reference
