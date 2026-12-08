# Task

The to-do list an agent works through: a progress bar, the active item shimmering, finished ones checked off.

```twig {"preview":true}
<twig:Task title="Fix the invoice total" class="max-w-md" items="{{ [
    {label: 'Reproduce the bug', status: 'done'},
    {label: 'Write a failing test', status: 'done'},
    {label: 'Move the tax rule', status: 'active'},
    {label: 'Run the test suite', status: 'todo'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Task title="{{ run.title }}" items="{{ run.todos }}" />
```

## API Reference

::: api-reference
