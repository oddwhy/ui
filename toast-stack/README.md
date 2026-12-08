# Toast Stack

A corner where messages pile up. Send one from any script with a `toast` event.

```twig {"preview":true}
<div class="min-h-64">
    <button type="button" class="rounded-control border border-border bg-card px-4 py-2.5 text-sm font-medium hover:bg-muted" onclick="window.dispatchEvent(new CustomEvent('toast', {detail: {title: 'Invoice sent', description: 'Acme will receive it shortly.'}}))">Send invoice</button>
    <twig:ToastStack />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ToastStack position="bottom-center" />
```

## API Reference

::: api-reference
