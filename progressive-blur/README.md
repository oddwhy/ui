# Progressive Blur

A blur that is strong at one edge and fades towards the other, with no background color.

```twig {"preview":true}
<div class="relative isolate h-80 w-full overflow-hidden rounded-[2rem] border border-border bg-background">
    <twig:Aurora />
    <p class="absolute inset-x-8 top-1/2 -translate-y-1/2 text-2xl font-medium">The text behind the blur cannot be read on the left, and it gets sharper towards the right.</p>
    <twig:ProgressiveBlur class="absolute inset-y-0 start-0 w-2/3" />
</div>
```

## Installation

::: installation

## Usage

Put it over the content to blur, in a box that gives it a size and a position. The blur is the strongest at `side`.

```twig
<aside class="relative w-88">
    <twig:ProgressiveBlur class="absolute inset-y-0 start-0 w-[26rem]" />
    <div class="relative">…</div>
</aside>
```

Six layers make the blur: each one blurs more than the one before and stops sooner. A layer reads its blur from the `--blur` variable. Change `layerClass` to animate it, for example from `backdrop-blur-[0px]` to `backdrop-blur-(--blur)`.

Do not give the component or one of its parents an opacity under 1: the browser would no longer blur the page behind it.

## API Reference

::: api-reference
