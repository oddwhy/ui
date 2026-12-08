# Switch

A native checkbox presented as a switch, for settings that apply at once.

```twig {"preview":true}
<div class="grid">
    <twig:Switch label="Automatic renewal" name="renew" checked />
    <twig:Switch label="Send a copy to accounting" name="copy" />
    <twig:Switch label="Managed by your team" name="locked" disabled />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Switch label="Notifications" name="notifications" checked="{{ user.notifications }}" />
```

## API Reference

::: api-reference
