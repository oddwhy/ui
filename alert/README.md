# Alert

A message that stays on the page, in four tones, optionally dismissible.

```twig {"preview":true}
<div class="grid w-full max-w-md gap-3">
    <twig:Alert title="A new version is available" dismissible>Reload the page to get it.</twig:Alert>
    <twig:Alert tone="success" title="Payment received" />
    <twig:Alert tone="warning" title="Your card expires soon">Update it before 31 December.</twig:Alert>
    <twig:Alert tone="danger" title="The export failed">Try again in a few minutes.</twig:Alert>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Alert tone="warning" title="Trial ends tomorrow" dismissible>Add a payment method to continue.</twig:Alert>
```

## API Reference

::: api-reference
