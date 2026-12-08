# Accordion

Questions that open one at a time, built on native details elements.

```twig {"preview":true}
<twig:Accordion class="max-w-md" items="{{ [
    {title: 'Can I change plan later?', content: 'Yes. The difference is prorated to the day.'},
    {title: 'Do you offer refunds?', content: 'Within 14 days of the payment.'},
    {title: 'Where is the data stored?', content: 'In the region you choose when you create the workspace.'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Accordion items="{{ faq }}" multiple defaultOpen="{{ null }}" />
```

## API Reference

::: api-reference
