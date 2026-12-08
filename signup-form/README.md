# Signup Form

An account creation form with a password meter and consent.

```twig {"preview":true}
<div class="grid min-h-[46rem] place-items-center p-6">
    <twig:SignupForm action="#" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:SignupForm action="{{ path('app_register') }}" csrfToken="{{ csrf_token('register') }}" errors="{{ errors }}" />
```

## API Reference

::: api-reference
