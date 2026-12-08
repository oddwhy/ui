# User Menu

The account button: identity, availability, theme and the links of the account.

```twig {"preview":true}
<div class="flex min-h-96 w-full max-w-md justify-end">
    <twig:UserMenu user="{{ {name: 'Maya Chen', email: 'maya@acme.test', plan: 'Team'} }}" signOutUrl="#" items="{{ [{label: 'Settings', icon: 'lucide:settings', keys: '⌘,'}, {label: 'Billing', icon: 'lucide:credit-card'}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:UserMenu user="{{ {name: app.user.name, email: app.user.email} }}" signOutUrl="{{ path('app_logout') }}" csrfToken="{{ csrf_token('logout') }}" />
```

## API Reference

::: api-reference
