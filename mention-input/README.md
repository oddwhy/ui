# Mention Input

A text field where @ suggests people and # suggests channels. The form also receives the ids.

```twig {"preview":true}
<div class="min-h-64 w-full max-w-md">
    <twig:MentionInput name="comment" value="Can you review this, " people="{{ [{id: 'u1', name: 'maya', role: 'Design'}, {id: 'u2', name: 'noah', role: 'Billing'}] }}" channels="{{ [{id: 'c1', name: 'releases'}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:MentionInput name="message" people="{{ team }}" channels="{{ channels }}" />
```

## API Reference

::: api-reference
