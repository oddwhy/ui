# Newsletter Signup

An email capture with consent and a success state, backed by a real form.

```twig {"preview":true}
<twig:NewsletterSignup action="#" />
```

## Installation

::: installation

## Usage

```twig
<twig:NewsletterSignup action="{{ path('app_subscribe') }}" csrfToken="{{ csrf_token('subscribe') }}" subscribed="{{ app.flashes('subscribed')|length > 0 }}" />
```

## API Reference

::: api-reference
