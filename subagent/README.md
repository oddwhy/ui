# Subagent

Work delegated to a sub-agent, nested in the turn of its parent: a live activity line, and the full transcript inside.

```twig {"preview":true}
<div class="grid w-full max-w-lg gap-2">
    <twig:Subagent name="explore" task="Find every place where totals are computed" activity="Reading src/Pdf/Renderer.php">
        <p>Searching the codebase.</p>
    </twig:Subagent>
    <twig:Subagent name="review" task="Review the tax rule" status="done" duration="{{ 12.4 }}" open>
        <p>The rule is correct. One test is missing for invoices without a tax ID.</p>
    </twig:Subagent>
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Subagent name="{{ agent.name }}" task="{{ agent.task }}" status="{{ agent.status }}">…</twig:Subagent>
```

## API Reference

::: api-reference
