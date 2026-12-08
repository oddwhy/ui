# Message

One turn of a conversation. User turns sit in a bubble on the right. Assistant turns read as a document, with actions that appear on hover.

```twig {"preview":true}
<div class="grid w-full max-w-xl gap-6">
    <twig:Message from="user">
        <twig:Message:Content>What changed in the billing service this week?</twig:Message:Content>
    </twig:Message>
    <twig:Message>
        <twig:Message:Avatar class="bg-foreground text-background">AI</twig:Message:Avatar>
        <twig:Message:Content>
            <p>Three changes shipped: proration now rounds to the cent, failed renewals retry twice, and invoices include the tax ID when one is on file.</p>
            <twig:Message:Actions>
                <twig:Message:Action label="Copy"><twig:ux:icon name="lucide:copy" /></twig:Message:Action>
                <twig:Message:Action label="Regenerate"><twig:ux:icon name="lucide:refresh-cw" /></twig:Message:Action>
                <twig:Message:Action label="Good response"><twig:ux:icon name="lucide:thumbs-up" /></twig:Message:Action>
                <twig:Message:Action label="Bad response"><twig:ux:icon name="lucide:thumbs-down" /></twig:Message:Action>
            </twig:Message:Actions>
        </twig:Message:Content>
    </twig:Message>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Message from="{{ message.role }}">
    <twig:Message:Content>{{ message.text }}</twig:Message:Content>
</twig:Message>
```

## API Reference

::: api-reference
