# Site Header

A website header with navigation, actions and a mobile menu.

```twig {"preview":true}
<div class="min-h-72">
    <twig:SiteHeader brand="Acme" homeUrl="#" cta="{{ {label: 'Start free', url: '#'} }}" links="{{ [{label: 'Product', url: '#', current: true}, {label: 'Pricing', url: '#'}, {label: 'Docs', url: '#'}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:SiteHeader brand="Acme" links="{{ menu }}" cta="{{ {label: 'Sign in', url: path('app_login')} }}" />
```

## API Reference

::: api-reference
