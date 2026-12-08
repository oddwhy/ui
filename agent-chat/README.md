# Agent Chat

A complete chat built on a Live Component and a Symfony Form: messages, reasoning, tool calls, suggestions and the composer. Plug your model into one interface.

```twig {"preview":true}
<div class="mx-auto w-full max-w-2xl p-4">
    <twig:AgentChat />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:AgentChat />
```

## Connect your model

The recipe installs `App\Agent\DemoAgent`, which only repeats the question. Replace it with your own implementation of `App\Agent\ChatAgentInterface`:

```php
final class MyAgent implements ChatAgentInterface
{
    public function reply(string $prompt, array $history): array
    {
        // Call your model here.
        return ['text' => '…'];
    }
}
```

Delete `DemoAgent` afterwards, so that Symfony autowires your class.

> [!WARNING]
> A chat that calls a paid model needs authentication and a rate limit before you put it online.

## API Reference

::: api-reference
