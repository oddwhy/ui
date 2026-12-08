# Tag Input

Type a word and press Enter to add a tag. Backspace picks the last tag, then removes it.

```twig {"preview":true}
<twig:TagInput label="Recipients" name="emails" value="{{ ['maya', 'noah'] }}" description="Press Enter after each name." class="max-w-sm" />
```

## Installation

::: installation

## Usage

```twig
<twig:TagInput label="Tags" name="tags" value="{{ article.tags }}" />
```

## API Reference

::: api-reference
