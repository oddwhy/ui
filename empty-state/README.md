# Empty State

What to show when a list has nothing yet, with the action that fills it.

```twig {"preview":true}
<twig:EmptyState title="No invoices yet" description="Create the first one and it will show up here." icon="lucide:receipt" class="max-w-md">
    <button type="button" class="rounded-control bg-foreground px-4 py-2.5 text-sm font-medium text-background">New invoice</button>
</twig:EmptyState>
```

## Installation

::: installation

## Usage

```twig
<twig:EmptyState title="No results" description="Try another search." />
```

## API Reference

::: api-reference
