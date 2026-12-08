# Web Preview

A small browser for what an agent built, with an address bar, reload and device widths. The iframe is sandboxed.

```twig {"preview":true}
{# This page is on our own site, so it can keep its origin. #}
<twig:WebPreview url="/toolkit/preview/button/1" sandbox="allow-scripts allow-same-origin" class="h-96 w-full" />
```

## Installation

::: installation

## Usage

```twig
<twig:WebPreview url="{{ deployment.url }}" />
```

## API Reference

::: api-reference
