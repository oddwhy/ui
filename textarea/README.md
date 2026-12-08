# Textarea

A labelled multi line field with a hint and an error. It grows with its content.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-5">
    <twig:Textarea label="Release notes" name="notes" placeholder="What changed?" description="Markdown is supported." />
    <twig:Textarea label="Reason" name="reason" value="No" error="Write at least 10 characters." />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Textarea label="Message" name="message" rows="4" />
```

## API Reference

::: api-reference
