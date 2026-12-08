# Plan

A plan that an agent wants to execute, held for your approval. Long plans fold, and the plan can run by itself after a countdown.

```twig {"preview":true}
<twig:Plan class="w-full max-w-md" autoRun="{{ 30 }}" steps="{{ [
    {label: 'Read the billing service', done: true},
    {label: 'Move the tax rule into a service', done: true},
    {label: 'Call it from the PDF renderer'},
    {label: 'Add tests with and without a tax ID'},
    {label: 'Update the changelog'},
    {label: 'Open a pull request'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Plan steps="{{ plan.steps }}" action="{{ path('app_plan_decide', {id: plan.id}) }}" csrfToken="{{ csrf_token('plan') }}" shortcuts />
```

## API Reference

::: api-reference
