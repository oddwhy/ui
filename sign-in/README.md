# Sign In

A sign in card for Symfony Security: email, password, remember me and the last error.

```twig {"preview":true}
<div class="grid min-h-[40rem] place-items-center p-6">
    <twig:SignIn action="#" forgotUrl="#" signUpUrl="#" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:SignIn
    lastUsername="{{ last_username }}"
    error="{{ error ? error.messageKey|trans(error.messageData, 'security') : null }}"
    csrfToken="{{ csrf_token('authenticate') }}"
/>
```

## API Reference

::: api-reference
