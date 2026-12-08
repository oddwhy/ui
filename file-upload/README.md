# File Upload

A titled upload form: drop files, check them, send them.

```twig {"preview":true}
<div class="grid min-h-[32rem] place-items-center p-6">
    <twig:FileUpload action="#" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:FileUpload action="{{ path('app_upload') }}" accept=".pdf" csrfToken="{{ csrf_token('upload') }}" />
```

## API Reference

::: api-reference
