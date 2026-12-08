# Chat Thread

A conversation between people, grouped by author and day, with a composer.

```twig {"preview":true}
<twig:ChatThread action="#" class="max-w-md" messages="{{ [
    {author: 'Maya', body: 'The new invoices look great.', at: '2026-12-07 17:40'},
    {author: 'Me', body: 'Thanks. The tax ID is on them now.', at: '2026-12-07 17:42', mine: true},
    {author: 'Maya', body: 'Can you send me one?', at: '2026-12-08 09:02'},
    {author: 'Maya', body: 'Any customer will do.', at: '2026-12-08 09:02'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ChatThread messages="{{ messages }}" action="{{ path('app_message') }}" csrfToken="{{ csrf_token('message') }}" />
```

## API Reference

::: api-reference
