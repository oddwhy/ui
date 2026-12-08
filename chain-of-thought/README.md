# Chain Of Thought

The steps an agent takes, on a rail that fills as it goes. The header counts the finished steps.

```twig {"preview":true}
<twig:ChainOfThought class="max-w-md">
    <twig:ChainOfThought:Step label="Read the billing service">
        <span class="font-mono text-xs">src/Billing/Invoice.php</span>
    </twig:ChainOfThought:Step>
    <twig:ChainOfThought:Step label="Find where totals are computed" />
    <twig:ChainOfThought:Step label="Write the shared rule" status="active" />
    <twig:ChainOfThought:Step label="Run the tests" status="pending" icon="lucide:flask-conical" />
</twig:ChainOfThought>
```

## Installation

::: installation

## Usage

```twig
<twig:ChainOfThought title="Research">
    {% for step in steps %}
        <twig:ChainOfThought:Step label="{{ step.label }}" status="{{ step.status }}" />
    {% endfor %}
</twig:ChainOfThought>
```

## API Reference

::: api-reference
