# Streaming Text

A reply that arrives token by token: each chunk fades in out of a slight blur, and a caret marks the writing edge.

```twig {"preview":true}
<twig:StreamingText class="max-w-md" reveal text="Three changes shipped this week: proration now rounds to the cent, failed renewals retry twice before emailing the customer, and invoices include the tax ID when one is on file." />
```

## Installation

::: installation

## Usage

```twig
<twig:StreamingText text="{{ message.text }}" streaming="{{ message.streaming }}" />
```

## Server sent events

Append the tokens as they arrive, from `EventSource` or a Mercure subscription:

```js
const stream = this.application.getControllerForElementAndIdentifier(element, 'streaming-text');
source.onmessage = (event) => stream.append(event.data);
```

## API Reference

::: api-reference
