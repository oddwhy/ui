# Theme

The design tokens, animations and utilities that every component of the kit uses.

## Installation

::: installation

## Usage

Import the stylesheet after Tailwind CSS, in `assets/styles/app.css`:

```css
@import "tailwindcss";
@import "./oddwhy-ui.css";
```

Every color is a CSS variable. Override the variables to change the theme:

```css
:root {
    --signal: #e5484d;
    --radius: 0.75rem;
}
```
