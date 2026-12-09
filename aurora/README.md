# Aurora

Stripes of color that drift slowly across the top of a page or a panel, behind its content.

```twig {"preview":true}
<div class="relative isolate grid h-80 w-full place-items-center overflow-hidden rounded-[2rem] border border-border bg-background">
    <twig:Aurora />
    <p class="text-lg font-medium">Behind the content</p>
</div>
```

## Installation

::: installation

## Usage

Put it first in a container that is `relative isolate`: it fills the top of the container, 70% of its height at most, and stays behind the other children.

```twig
<main class="relative isolate">
    <twig:Aurora />
    …
</main>
```

The colors are the ones of the Oddwhy logo. Change them with the `base`, `accent` and `accentAlt` props:

```twig
<twig:Aurora base="#7c3aed" accent="#f472b6" accentAlt="#38bdf8" />
```

## Light and dark

The aurora is a mask over its colors, not black paint, so it suits both themes. It is 50% opaque, and 35% in dark mode. Change that with a class:

```twig
<twig:Aurora class="opacity-30 dark:opacity-20" />
```

## Motion

The stripes drift by one of their periods in `duration` seconds, then the picture is the same again: the loop has no jump. The drift is a `translate`, which the browser does without painting the stripes again. It stops with `prefers-reduced-motion`, and the aurora is hidden in forced colors.

## API Reference

::: api-reference
