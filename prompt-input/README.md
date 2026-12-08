# Prompt Input

The composer to talk to an agent. It grows with the text, Enter sends, files can be attached, and "Send" becomes "Stop" while the agent works.

```twig {"preview":true}
<div class="grid w-full max-w-xl gap-4">
    <twig:PromptInput attachments />
    <twig:PromptInput status="streaming" placeholder="Queue a follow-up…" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:PromptInput action="{{ path('app_chat_send') }}" name="message" />
```

## Symfony Forms

Use `as="div"` inside the form and put the widget in the `field` block. The component styles the textarea.

```twig
{{ form_start(form) }}
    <twig:PromptInput as="div">
        <twig:block name="field">{{ form_widget(form.prompt) }}</twig:block>
    </twig:PromptInput>
{{ form_end(form) }}
```

## API Reference

::: api-reference
