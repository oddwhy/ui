# Page Header

The top of an application page: breadcrumb, title, status, actions and tabs.

```twig {"preview":true}
<div class="p-6">
    <twig:PageHeader title="Billing service" status="Healthy" description="Invoices, payments and reminders." breadcrumb="{{ [{label: 'Projects', href: '#'}, {label: 'Billing'}] }}" tabs="{{ [{label: 'Overview', url: '#', current: true}, {label: 'Activity', url: '#'}, {label: 'Settings', url: '#'}] }}">
        <twig:Button variant="secondary" size="sm">Share</twig:Button>
        <twig:Button size="sm">Deploy</twig:Button>
    </twig:PageHeader>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:PageHeader title="{{ project.name }}">
    <twig:Button size="sm">New</twig:Button>
</twig:PageHeader>
```

## API Reference

::: api-reference
