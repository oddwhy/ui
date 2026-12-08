# Sparkline

A tiny trend line to sit beside a number, rendered on the server.

```twig {"preview":true}
<div class="grid gap-4 text-sm">
    <div class="flex items-center gap-4"><span class="w-24 font-medium">Revenue</span><twig:Sparkline label="Revenue" values="{{ [12, 14, 13, 18, 17, 22, 26] }}" /></div>
    <div class="flex items-center gap-4"><span class="w-24 font-medium">Churn</span><twig:Sparkline label="Churn" area="{{ false }}" class="text-destructive" values="{{ [9, 8, 8, 6, 7, 5, 4] }}" /></div>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Sparkline label="Signups" values="{{ stats.last30Days }}" />
```

## API Reference

::: api-reference
