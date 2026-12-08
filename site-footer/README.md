# Site Footer

A footer with columns of links, a newsletter field and the legal line.

```twig {"preview":true}
<twig:SiteFooter brand="Acme" tagline="Invoices that get paid on time." newsletterUrl="#" columns="{{ [
    {title: 'Product', links: [{label: 'Features', url: '#'}, {label: 'Pricing', url: '#'}]},
    {title: 'Company', links: [{label: 'About', url: '#'}, {label: 'Blog', url: '#'}]},
    {title: 'Legal', links: [{label: 'Terms', url: '#'}, {label: 'Privacy', url: '#'}]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:SiteFooter brand="Acme" columns="{{ footer }}" />
```

## API Reference

::: api-reference
