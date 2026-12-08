# Hover Card

A rich preview of a person or a link, opened by hover or keyboard focus. A click stays free for navigation.

```twig {"preview":true}
<p class="pb-72 text-sm">
    Reviewed by
    <twig:HoverCard>
        <a href="#" class="font-medium underline underline-offset-4">@maya</a>
        <twig:HoverCard:Content>
            <twig:HoverCard:Profile
                name="Maya Chen"
                role="Product designer, Payments"
                bio="Keeps the checkout calm and the invoices readable."
                stats="{{ [{label: 'Reviews', value: '128'}, {label: 'Merged', value: '64'}] }}"
                meta="Lyon · 14:32 local time"
            />
        </twig:HoverCard:Content>
    </twig:HoverCard>
    two hours ago.
</p>
```

## Installation

::: installation

## Usage

```twig
<twig:HoverCard>
    <a href="#">Trigger</a>
    <twig:HoverCard:Content side="top" align="end">…</twig:HoverCard:Content>
</twig:HoverCard>
```

## API Reference

::: api-reference
