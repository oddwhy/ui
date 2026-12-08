# Calendar

A month grid with keyboard navigation, limits and a Today button. The chosen day is sent with the form.

```twig {"preview":true}
<twig:Calendar value="2026-12-18" min="2026-12-08" showToday />
```

## Installation

::: installation

## Usage

```twig
<twig:Calendar name="delivery" min="{{ 'today'|date('Y-m-d') }}" />
```

## API Reference

::: api-reference
