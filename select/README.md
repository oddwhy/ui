# Select

A custom listbox with keyboard support. The chosen value is sent with the form.

```twig {"preview":true}
<div class="min-h-80 w-full max-w-xs">
    <twig:Select label="Region" name="region" value="eu" description="Where the data is stored." options="{{ [
        {value: 'eu', label: 'Europe'},
        {value: 'us', label: 'United States'},
        {value: 'ap', label: 'Asia Pacific'},
        {value: 'sa', label: 'South America', disabled: true},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Select label="Country" name="country" value="{{ user.country }}" options="{{ countries }}" />
```

## API Reference

::: api-reference
