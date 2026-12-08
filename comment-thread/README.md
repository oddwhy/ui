# Comment Thread

Comments with replies, and a form to add one.

```twig {"preview":true}
<twig:CommentThread action="#" class="max-w-md" comments="{{ [
    {id: 1, author: 'Maya', body: 'Can we move the due date to the 31st?', at: '2026-12-07 10:12', replies: [{author: 'Noah', body: 'Done, the reminder follows.', at: '2026-12-07 11:03'}]},
    {id: 2, author: 'Lina', body: 'The tax ID is missing on this one.', at: '2026-12-08 08:40'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:CommentThread comments="{{ invoice.comments }}" action="{{ path('app_comment', {id: invoice.id}) }}" csrfToken="{{ csrf_token('comment') }}" />
```

## API Reference

::: api-reference
