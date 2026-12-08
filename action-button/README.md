# Action Button

A button that shows pending, then success or failure, around an asynchronous action.

```twig {"preview":true}
<twig:ActionButton label="Save changes" />
```

## Installation

::: installation

## Usage

```twig
<twig:ActionButton label="Send reminder" successLabel="Sent" url="{{ path('app_remind', {id: invoice.id}) }}" csrfToken="{{ csrf_token('remind') }}" />
```

## API Reference

::: api-reference
