# Text Morph

A label that morphs into the next one: shared letters stay, new ones fade in.

```twig {"preview":true}
<p class="text-2xl font-medium"><twig:TextMorph text="Draft" cycle="{{ ['Sending', 'Sent', 'Paid', 'Draft'] }}" /></p>
```

## Installation

::: installation

## Usage

```twig
<twig:TextMorph text="{{ invoice.status }}" />
```

## API Reference

::: api-reference
