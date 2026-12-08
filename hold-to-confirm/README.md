# Hold To Confirm

A button for destructive actions: it must stay pressed before the action runs.

```twig {"preview":true}
<twig:HoldToConfirm>
    <twig:ux:icon name="lucide:trash-2" />
    Hold to delete
</twig:HoldToConfirm>
```

## Installation

::: installation

## Usage

```twig
<form method="post">
    <twig:HoldToConfirm type="submit" name="decision" value="delete">Hold to delete</twig:HoldToConfirm>
</form>
```

## API Reference

::: api-reference
