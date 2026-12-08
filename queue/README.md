# Queue

Messages that wait while the agent is busy. Reorder them with Alt and the arrow keys, or remove them.

```twig {"preview":true}
<twig:Queue class="w-full max-w-md" items="{{ [
    {id: '1', text: 'Also update the changelog'},
    {id: '2', text: 'Then run the test suite'},
    {id: '3', text: 'Open a draft pull request'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Queue items="{{ queued }}" data-action="queue:change->chat#reorder" />
```

## API Reference

::: api-reference
