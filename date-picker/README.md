# Date Picker

A field that opens a calendar. The chosen day is sent with the form.

```twig {"preview":true}
<div class="min-h-[30rem] w-full max-w-xs">
    <twig:DatePicker label="Due date" name="due" value="2026-12-18" description="The invoice is sent that day." />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:DatePicker label="Start" name="start" min="{{ 'today'|date('Y-m-d') }}" />
```

## API Reference

::: api-reference
