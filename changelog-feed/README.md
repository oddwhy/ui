# Changelog Feed

Releases in order, each with its version, date and changes by kind.

```twig {"preview":true}
<twig:ChangelogFeed releases="{{ [
    {version: '2.4', date: '2026-12-01', title: 'Polite reminders', changes: [{type: 'added', text: 'Reminders before the due date.'}, {type: 'fixed', text: 'Tax rounding on yearly plans.'}]},
    {version: '2.3', date: '2026-11-02', title: 'A calmer dashboard', changes: [{type: 'changed', text: 'The dashboard shows what needs you first.'}]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ChangelogFeed releases="{{ releases }}" />
```

## API Reference

::: api-reference
