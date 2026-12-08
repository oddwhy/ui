# JSON Viewer

A JSON value as a tree that folds, with copy.

```twig {"preview":true}
<twig:JsonViewer class="max-w-md" data="{{ {id: 'inv_42', paid: false, amount: 1250, customer: {name: 'Acme', country: 'FR'}, lines: [{label: 'Design', price: 800}, {label: 'Hosting', price: 450}], note: null} }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:JsonViewer data="{{ webhook.payload }}" depth="{{ 3 }}" />
```

## API Reference

::: api-reference
