# Reasoning

A model's thinking: it shimmers while it streams, then collapses to "Thought for 6s".

```twig {"preview":true}
<div class="grid w-full max-w-lg gap-6">
    <twig:Reasoning streaming>
        <p>The user wants the invoice total to include tax only when a tax ID is present.</p>
        <p>Totals are computed in two places: the API and the PDF renderer. Both need the same rule.</p>
    </twig:Reasoning>
    <twig:Reasoning duration="{{ 6 }}">
        <p>Safest change: move the rule into a shared service and call it from both.</p>
        <p>Add a test for invoices with and without a tax ID.</p>
    </twig:Reasoning>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Reasoning streaming="{{ message.streaming }}" duration="{{ message.thinkingSeconds }}">
    {{ message.reasoning }}
</twig:Reasoning>
```

## Streaming

Set `data-reasoning-streaming-value="false"` on the element when the answer starts. The trace closes after a short delay and shows the elapsed time. A Live Component re-render does the same.

## Examples

### Open

Use `open` to keep a finished trace visible.

```twig {"preview":true}
<twig:Reasoning duration="{{ 3 }}" open class="w-full max-w-lg">
    <p>The question is about the retry policy, so the answer is in the billing worker.</p>
</twig:Reasoning>
```

## API Reference

::: api-reference
