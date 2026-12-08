# Dialog

A modal window on the native dialog element: it traps the focus and closes on Escape or on the backdrop.

```twig {"preview":true}
<twig:Dialog>
    <twig:Dialog:Trigger>Invite a teammate</twig:Dialog:Trigger>
    <twig:Dialog:Content title="Invite a teammate" description="They receive a link by email.">
        <input type="email" aria-label="Email" placeholder="name@company.com" class="min-h-11 w-full rounded-control border border-input bg-card px-3 text-sm outline-none focus:border-foreground">
        <div class="flex justify-end">
            <twig:Dialog:Close>Send invitation</twig:Dialog:Close>
        </div>
    </twig:Dialog:Content>
</twig:Dialog>
```

## Installation

::: installation

## Usage

```twig
<twig:Dialog>
    <twig:Dialog:Trigger>Open</twig:Dialog:Trigger>
    <twig:Dialog:Content title="Title">…</twig:Dialog:Content>
</twig:Dialog>
```

## API Reference

::: api-reference
