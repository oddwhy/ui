# Image Compare

Two images with a handle that reveals one over the other.

```twig {"preview":true}
<twig:ImageCompare class="max-w-lg" beforeLabel="Draft" afterLabel="Final"
    before="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='640' height='360' fill='%23d4d4d8'/%3E%3Ccircle cx='320' cy='180' r='90' fill='%23a1a1aa'/%3E%3C/svg%3E"
    after="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='640' height='360' fill='%235e6ad2'/%3E%3Ccircle cx='320' cy='180' r='90' fill='%23fbbf24'/%3E%3C/svg%3E" />
```

## Installation

::: installation

## Usage

```twig
<twig:ImageCompare before="{{ asset('images/old.jpg') }}" after="{{ asset('images/new.jpg') }}" />
```

## API Reference

::: api-reference
