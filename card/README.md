# Card

A titled block with optional media, avatar, status and details that unfold.

```twig {"preview":true}
<twig:Card title="Billing service" description="Invoices, payments and reminders." status="Healthy" meta="Updated 2 hours ago" class="max-w-xs">
    <button type="button" class="mt-2 rounded-control border border-border px-4 py-2 text-sm font-medium hover:bg-muted">Open</button>
</twig:Card>
```

## Installation

::: installation

## Usage

```twig
<twig:Card title="{{ project.name }}" description="{{ project.summary }}">…</twig:Card>
```

## API Reference

::: api-reference
