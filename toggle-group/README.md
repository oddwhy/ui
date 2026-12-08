# Toggle Group

A row of toggle buttons, for one or several choices. Built on native radios or checkboxes.

```twig {"preview":true}
<div class="flex flex-wrap items-center gap-4">
    <twig:ToggleGroup type="multiple" label="Text style" value="{{ ['bold'] }}" options="{{ [
        {value: 'bold', label: 'Bold', icon: 'lucide:bold', iconOnly: true},
        {value: 'italic', label: 'Italic', icon: 'lucide:italic', iconOnly: true},
        {value: 'underline', label: 'Underline', icon: 'lucide:underline', iconOnly: true},
    ] }}" />
    <twig:ToggleGroup label="Alignment" value="left" size="sm" options="{{ [
        {value: 'left', label: 'Left'},
        {value: 'center', label: 'Center'},
        {value: 'right', label: 'Right'},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ToggleGroup type="multiple" label="Days" name="days" value="{{ days }}" options="{{ weekdays }}" />
```

## API Reference

::: api-reference
