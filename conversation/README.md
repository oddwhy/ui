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

## API Reference

::: api-reference
