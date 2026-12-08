# Morph Select

A pill that grows into a searchable list of grouped options.

```twig {"preview":true}
<div class="min-h-96">
    <twig:MorphSelect label="Assignee" name="assignee" value="maya" items="{{ [
        {label: 'Design', options: [{value: 'maya', label: 'Maya Chen', meta: 'Lead'}, {value: 'lina', label: 'Lina Roux'}]},
        {label: 'Engineering', options: [{value: 'noah', label: 'Noah Berg'}]},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:MorphSelect label="Project" name="project" items="{{ projects }}" />
```

## API Reference

::: api-reference
