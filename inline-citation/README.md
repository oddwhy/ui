# Inline Citation

A numbered citation inside a sentence. Hover or focus it to preview the source.

```twig {"preview":true}
<p class="max-w-md pb-40 text-sm leading-relaxed">
    Container queries are built into Tailwind CSS 4<twig:InlineCitation index="{{ 1 }}" title="Responsive design" url="https://tailwindcss.com/docs/responsive-design" excerpt="Use container queries to style something based on the size of a parent element." />, so no plugin is needed.
</p>
```

## Installation

::: installation

## Usage

```twig
<twig:InlineCitation index="{{ loop.index }}" title="{{ source.title }}" url="{{ source.url }}" />
```

## API Reference

::: api-reference
