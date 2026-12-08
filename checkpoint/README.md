# Checkpoint

A restore point in a conversation. Restoring rewinds the work of the agent to this point.

```twig {"preview":true}
<twig:Checkpoint label="Before refactor" time="14:32" restorable class="w-full max-w-lg" />
```

## Installation

::: installation

## Usage

```twig
<twig:Checkpoint label="Before refactor" action="{{ path('app_restore', {id: checkpoint.id}) }}" csrfToken="{{ csrf_token('restore') }}" />
```

## API Reference

::: api-reference
