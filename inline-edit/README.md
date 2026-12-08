# Inline Edit

Text that turns into a field in place. Enter saves, Escape cancels.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-2">
    <twig:InlineEdit label="Project name" name="name" value="Billing service" />
    <twig:InlineEdit label="Description" name="description" variant="body" multiline value="Invoices, payments and reminders." />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:InlineEdit label="Name" name="name" value="{{ project.name }}" action="{{ path('app_project_rename', {id: project.id}) }}" csrfToken="{{ csrf_token('rename') }}" />
```

## API Reference

::: api-reference
