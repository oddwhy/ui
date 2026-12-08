# Contact Section

Ways to reach you beside a contact form that works with Symfony.

```twig {"preview":true}
<twig:ContactSection action="#" channels="{{ [{icon: 'lucide:mail', label: 'Email', value: 'hello@acme.test', url: 'mailto:hello@acme.test'}, {icon: 'lucide:map-pin', label: 'Office', value: '12 rue de la Paix, Lyon'}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ContactSection action="{{ path('app_contact') }}" csrfToken="{{ csrf_token('contact') }}" channels="{{ channels }}" />
```

## API Reference

::: api-reference
