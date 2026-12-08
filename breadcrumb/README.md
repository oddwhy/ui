# Breadcrumb

The path to the current page.

```twig {"preview":true}
<twig:Breadcrumb items="{{ [{label: 'Workspace', href: '#'}, {label: 'Invoices', href: '#'}, {label: 'INV-0042'}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Breadcrumb items="{{ [{label: 'Home', href: path('app_home')}, {label: page.title}] }}" />
```

## API Reference

::: api-reference
