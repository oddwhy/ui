# Time Picker

A list of times at a fixed step, in 12 or 24 hour format.

```twig {"preview":true}
<div class="flex min-h-96 w-full max-w-md items-start gap-4">
    <twig:TimePicker label="Starts at" name="starts" value="09:30" class="flex-1" />
    <twig:TimePicker label="Ends at" name="ends" value="17:00" format="24h" minuteStep="{{ 30 }}" class="flex-1" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:TimePicker label="Reminder" name="reminder" format="24h" />
```

## API Reference

::: api-reference
