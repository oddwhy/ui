# Shortcut Recorder

Records a keyboard shortcut by pressing it, and shows it as keys.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-3">
    <twig:ShortcutRecorder label="Search" name="search" value="mod+k" />
    <twig:ShortcutRecorder label="New invoice" name="invoice" value="mod+shift+n" />
    <twig:ShortcutRecorder label="Archive" name="archive" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:ShortcutRecorder label="Send" name="shortcuts[send]" value="{{ shortcuts.send }}" />
```

## API Reference

::: api-reference
