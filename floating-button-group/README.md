# Floating Button Group

A floating toolbar of actions and toggles, with separators and tooltips.

```twig {"preview":true}
<twig:FloatingButtonGroup label="Editing tools" items="{{ [
    {id: 'bold', label: 'Bold', icon: 'lucide:bold', pressed: true},
    {id: 'italic', label: 'Italic', icon: 'lucide:italic', pressed: false},
    {type: 'separator'},
    {id: 'link', label: 'Link', icon: 'lucide:link', shortcut: '⌘K'},
    {id: 'image', label: 'Image', icon: 'lucide:image'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:FloatingButtonGroup label="Canvas tools" orientation="vertical" items="{{ tools }}" />
```

## API Reference

::: api-reference
