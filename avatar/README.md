# Avatar

A portrait, or initials when there is none, with an online dot.

```twig {"preview":true}
<div class="flex items-center gap-3">
    <twig:Avatar name="Maya Chen" size="sm" />
    <twig:Avatar name="Noah Berg" status="online" />
    <twig:Avatar name="Lina Roux" size="lg" status="offline" />
    <twig:Avatar name="Sam Okafor" size="xl" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Avatar name="{{ user.name }}" src="{{ user.avatarUrl }}" status="online" />
```

## API Reference

::: api-reference
