# FAQ Section

Questions and answers beside a title, with a way to ask for more.

```twig {"preview":true}
<twig:FaqSection contact="{{ {label: 'Write to us', url: '#'} }}" items="{{ [
    {title: 'Can I change plan later?', content: 'Yes. The difference is prorated to the day.'},
    {title: 'Do you offer refunds?', content: 'Within 14 days of the payment.'},
    {title: 'Where is the data stored?', content: 'In the region you choose.'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:FaqSection items="{{ faq }}" />
```

## API Reference

::: api-reference
