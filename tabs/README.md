# Tabs

Panels behind a row of tabs, with a pill that glides to the active one.

```twig {"preview":true}
<twig:Tabs value="overview" class="max-w-md" tabs="{{ [{value: 'overview', label: 'Overview'}, {value: 'activity', label: 'Activity'}, {value: 'settings', label: 'Settings'}] }}">
    <div data-tab="overview" class="text-sm text-muted-foreground">Twelve invoices are open.</div>
    <div data-tab="activity" class="text-sm text-muted-foreground" hidden>Maya paid an invoice an hour ago.</div>
    <div data-tab="settings" class="text-sm text-muted-foreground" hidden>Reminders are sent every Monday.</div>
</twig:Tabs>
```

## Installation

::: installation

## Usage

```twig
<twig:Tabs tabs="{{ [{value: 'a', label: 'First'}, {value: 'b', label: 'Second'}] }}">
    <div data-tab="a">…</div>
    <div data-tab="b" hidden>…</div>
</twig:Tabs>
```

Vertical tabs stand beside the panels, as in a settings window. The `aside` block goes under them:

```twig
<twig:Tabs orientation="vertical" tabs="{{ [{value: 'account', label: 'Account'}, {value: 'security', label: 'Security'}] }}">
    <twig:block name="aside"><button type="button">Sign out</button></twig:block>
    <div data-tab="account">…</div>
    <div data-tab="security" hidden>…</div>
</twig:Tabs>
```

## API Reference

::: api-reference
