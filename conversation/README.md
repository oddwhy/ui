# Conversation

A chat transcript that follows the latest message while it streams, and offers a way back after the user scrolled up.

```twig {"preview":true}
<twig:Conversation class="h-72 w-full max-w-lg rounded-xl border border-border bg-card">
    <twig:Conversation:Content>
        {% for i in 1..5 %}
            <twig:Message from="user">
                <twig:Message:Content>Question number {{ i }}</twig:Message:Content>
            </twig:Message>
            <twig:Message>
                <twig:Message:Content>Answer number {{ i }}, long enough to make the transcript scroll.</twig:Message:Content>
            </twig:Message>
        {% endfor %}
    </twig:Conversation:Content>
</twig:Conversation>
```

## Installation

::: installation

## Usage

```twig
<twig:Conversation class="h-full">
    <twig:Conversation:Content>
        {% for message in messages %}…{% endfor %}
    </twig:Conversation:Content>
</twig:Conversation>
```

## Under a floating composer

A composer can float over the transcript, which then scrolls under it. The `PromptInput` is translucent and blurred for this. Position it with `absolute inset-x-0 bottom-0` in a container that is `relative`, and give the transcript the height of the composer, as the `--composer-height` variable of that container:

```twig
<div class="relative flex min-h-0 flex-col" style="--composer-height: 7rem">
    <twig:Conversation class="flex-1">
        <twig:Conversation:Content class="pb-[calc(var(--composer-height)+1rem)]">…</twig:Conversation:Content>
    </twig:Conversation>
    <div class="absolute inset-x-0 bottom-0 p-3">
        <twig:PromptInput />
    </div>
</div>
```

The "Latest" button stays above the composer. Measure the variable with a `ResizeObserver` when the composer grows with its text.

## API Reference

::: api-reference
