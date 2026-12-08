# Blog Grid

Recent articles in a grid, the first one wider.

```twig {"preview":true}
<twig:BlogGrid posts="{{ [
    {title: 'How we made reminders polite', url: '#', category: 'Product', date: '2026-12-01', excerpt: 'And why they get paid faster.'},
    {title: 'Tax IDs on invoices', url: '#', category: 'Guide', date: '2026-11-18'},
    {title: 'A calmer dashboard', url: '#', category: 'Design', date: '2026-11-02'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:BlogGrid posts="{{ posts }}" />
```

## API Reference

::: api-reference
