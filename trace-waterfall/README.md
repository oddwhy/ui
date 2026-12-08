# Trace Waterfall

One agent run on a timeline: nested agents, model calls and tools as bars, with duration, tokens and cost.

```twig {"preview":true}
<twig:TraceWaterfall class="w-full max-w-2xl" spans="{{ [
    {id: 'run', name: 'support-agent', kind: 'agent', start: 0, end: 8.4, children: [
        {id: 'plan', name: 'plan', kind: 'llm', start: 0.1, end: 1.6, tokens: 1840, cost: 0.011},
        {id: 'search', name: 'search_orders', kind: 'tool', start: 1.7, end: 2.9},
        {id: 'sub', name: 'refund-agent', kind: 'agent', start: 3, end: 6.2, children: [
            {id: 'check', name: 'check_policy', kind: 'tool', start: 3.2, end: 4, error: true},
            {id: 'decide', name: 'decide', kind: 'llm', start: 4.1, end: 6, tokens: 920, cost: 0.006},
        ]},
        {id: 'answer', name: 'answer', kind: 'llm', start: 6.3, tokens: 410},
    ]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:TraceWaterfall spans="{{ run.spans }}" now="{{ run.elapsed }}" />
```

## API Reference

::: api-reference
