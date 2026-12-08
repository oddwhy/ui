# Segmented Control

A few choices side by side, with a pill that glides to the selected one. Native radios, so it works in forms.

```twig {"preview":true}
<twig:SegmentedControl label="Range" value="month" options="{{ [
    {value: 'week', label: 'Week'},
    {value: 'month', label: 'Month'},
    {value: 'year', label: 'Year'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:SegmentedControl label="View" name="view" value="list" options="{{ [{value: 'list', label: 'List'}, {value: 'board', label: 'Board'}] }}" />
```

## API Reference

::: api-reference
