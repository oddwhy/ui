# Streamgraph

Stacked series flowing around a middle line, to show how a mix changes.

```twig {"preview":true}
<twig:Streamgraph label="Traffic sources" class="max-w-xl" labels="{{ ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'] }}" series="{{ [{name: 'Search', values: [20, 26, 22, 30, 34, 31]}, {name: 'Direct', values: [12, 10, 16, 14, 18, 22]}, {name: 'Social', values: [6, 14, 8, 12, 9, 16]}] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Streamgraph label="Usage" labels="{{ weeks }}" series="{{ products }}" />
```

## API Reference

::: api-reference
