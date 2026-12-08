# Empty States

Ready made empty states for the usual cases: first use, no result, error and no access.

```twig {"preview":true}
<div class="grid gap-4 p-6 sm:grid-cols-2">
    <twig:EmptyStates action="{{ {label: 'New invoice', url: '#'} }}" />
    <twig:EmptyStates variant="no-results" action="{{ {label: 'Clear filters', url: '#'} }}" />
    <twig:EmptyStates variant="error" action="{{ {label: 'Retry', url: '#'} }}" />
    <twig:EmptyStates variant="no-access" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:EmptyStates variant="no-results" action="{{ {label: 'Reset', url: path('app_invoices')} }}" />
```

## API Reference

::: api-reference
