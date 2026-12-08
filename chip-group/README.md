# Chip Group

Filter chips that people toggle often. A check grows in when a chip is selected, and long sets fold behind "+N more".

```twig {"preview":true}
<twig:ChipGroup label="Topics" maxVisible="{{ 4 }}" value="{{ ['billing'] }}" class="w-full max-w-md justify-center" options="{{ [
    {value: 'billing', label: 'Billing'},
    {value: 'api', label: 'API'},
    {value: 'design', label: 'Design'},
    {value: 'security', label: 'Security'},
    {value: 'mobile', label: 'Mobile'},
    {value: 'search', label: 'Search'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ChipGroup label="Tags" name="tags" value="{{ filters.tags }}" options="{{ tags }}" />
```

## API Reference

::: api-reference
