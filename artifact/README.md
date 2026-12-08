# Artifact

Something an agent made (a document, a chart, a component) in its own panel, with a full screen toggle.

```twig {"preview":true}
<twig:Artifact title="Q3 billing report" kind="Document" downloadUrl="#" class="w-full max-w-lg">
    <div class="grid gap-2 p-4 text-sm">
        <p class="font-medium">Summary</p>
        <p class="text-muted-foreground">Revenue grew 12% and failed renewals fell by half after the retry policy changed.</p>
    </div>
</twig:Artifact>
```

## Installation

::: installation

## Usage

```twig
<twig:Artifact title="{{ artifact.title }}" kind="Chart" closable>
    …
</twig:Artifact>
```

## API Reference

::: api-reference
