# Hero Section

The opening of a landing page: announcement, headline, two actions and a figure.

```twig {"preview":true}
<twig:HeroSection eyebrow="New: automatic reminders" title="Invoices that get paid on time" description="Create, send and follow your invoices from one calm place." primary="{{ {label: 'Start free', url: '#'} }}" secondary="{{ {label: 'See how it works', url: '#'} }}">
    <div class="grid h-56 place-items-center rounded-[2.125rem] border border-border bg-muted text-sm text-muted-foreground">Your product screenshot</div>
</twig:HeroSection>
```

## Installation

::: installation

## Usage

```twig
<twig:HeroSection title="…" description="…" primary="{{ {label: 'Start', url: path('app_register')} }}" />
```

## API Reference

::: api-reference
