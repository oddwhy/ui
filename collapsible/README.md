# Collapsible

A region that opens and closes with a smooth height transition.

```twig {"preview":true}
<twig:Collapsible class="w-full max-w-sm">
    <twig:Collapsible:Trigger class="flex w-full items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium">
        3 files changed
        <twig:ux:icon name="lucide:chevrons-up-down" class="size-4 text-muted-foreground" />
    </twig:Collapsible:Trigger>
    <twig:Collapsible:Content class="grid gap-1 pt-2 font-mono text-xs text-muted-foreground">
        <span>src/Billing/Invoice.php</span>
        <span>src/Billing/Total.php</span>
        <span>tests/Billing/TotalTest.php</span>
    </twig:Collapsible:Content>
</twig:Collapsible>
```

## Installation

::: installation

## Usage

```twig
<twig:Collapsible open>
    <twig:Collapsible:Trigger>Details</twig:Collapsible:Trigger>
    <twig:Collapsible:Content>…</twig:Collapsible:Content>
</twig:Collapsible>
```

## API Reference

::: api-reference
