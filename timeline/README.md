# Timeline

Events in order on a rail, with who did what and details that unfold.

```twig {"preview":true}
<twig:Timeline label="Invoice history" class="max-w-md" events="{{ [
    {at: '2026-12-08 09:12', actor: 'Maya', title: 'created the invoice', icon: 'lucide:file-plus'},
    {at: '2026-12-08 09:20', title: 'Sent to billing@acme.test', icon: 'lucide:send', meta: 'Delivered'},
    {at: '2026-12-09 14:02', title: 'Payment failed', icon: 'lucide:x', tone: 'danger', detail: 'The card was declined by the bank.'},
    {at: '2026-12-10 08:45', title: 'Paid', icon: 'lucide:check', tone: 'success'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Timeline label="Activity" events="{{ events }}" />
```

## API Reference

::: api-reference
