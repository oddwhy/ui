# Hover Card

Extra content shown when a link or a button is hovered or focused. CSS only.

```twig {"preview":true}
<twig:HoverCard>
    <twig:Button variant="link">@symfony</twig:Button>
    <twig:HoverCard:Content>
        <span class="block font-medium">Symfony UX</span>
        <span class="block text-muted-foreground">Modern front-end tools for Symfony applications.</span>
    </twig:HoverCard:Content>
</twig:HoverCard>
```

## Installation

::: installation

## Usage

```twig
<twig:HoverCard>
    <a href="#">Trigger</a>
    <twig:HoverCard:Content side="top" align="start">…</twig:HoverCard:Content>
</twig:HoverCard>
```

## API Reference

::: api-reference
