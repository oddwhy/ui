# Expandable Text

Long text cut after a few lines, with a button to read the rest.

```twig {"preview":true}
<twig:ExpandableText lines="{{ 2 }}" class="max-w-sm">
    The invoice was sent on Monday and opened twice. Acme asked to move the due date to the end of the month because their accounting runs on the last Friday. We agreed, and the reminder was rescheduled. Nothing else changed in the amount or in the lines.
</twig:ExpandableText>
```

## Installation

::: installation

## Usage

```twig
<twig:ExpandableText lines="{{ 4 }}">{{ post.body }}</twig:ExpandableText>
```

## API Reference

::: api-reference
