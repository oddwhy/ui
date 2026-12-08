# Sources

The sources an answer used, stacked as tiles that expand into a list of links. No third party favicon is loaded.

```twig {"preview":true}
<twig:Sources open class="max-w-xl" sources="{{ [
    {title: 'Symfony UX Toolkit', url: 'https://symfony.com/bundles/ux-toolkit/current/index.html'},
    {title: 'Tailwind CSS responsive design', url: 'https://tailwindcss.com/docs/responsive-design'},
    {title: 'Stimulus handbook', url: 'https://stimulus.hotwired.dev/handbook/introduction'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Sources sources="{{ answer.sources }}" />
```

## API Reference

::: api-reference
