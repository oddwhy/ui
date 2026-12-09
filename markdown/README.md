# Markdown

The markdown of a reply, shown as HTML, even while the reply is still coming in. Lists, tables, code and links are styled with the theme, and the HTML is cleaned before it reaches the page.

```twig {"preview":true}
{% set sample %}
## Three tips

1. **Practice** every day
2. Read the `documentation`
3. Build a small project

~~~php
echo 'Hello';
~~~

| Tip | Time |
|-----|------|
| Practice | 20 min |
| Read | 10 min |

> Start small, then grow.
{% endset %}
<div class="w-full max-w-xl">
    <twig:Markdown text="{{ sample }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Markdown text="{{ message.content }}" />
```

Until the controller has rendered it, the text keeps its line breaks, so a page that cannot run scripts still shows the reply.

## Streaming

While a reply arrives, give the page's text to the element, as often as you like. It renders again, at most once per frame, and the HTML that was made before is replaced:

```js
const reply = document.querySelector('#reply'); // <twig:Markdown id="reply" streaming />
let text = '';

source.addEventListener('delta', (event) => {
    text += JSON.parse(event.data).content;
    reply.dataset.markdownSourceValue = text;
});

// At the end, the caret goes away.
source.addEventListener('done', () => (reply.dataset.markdownStreamingValue = 'false'));
```

A fenced code block that is not closed yet is shown as code until the end of the text, and a `**` that is not closed yet is shown as it is until its pair arrives.

## Safety

The text of a model must not run code on your page. The HTML is cleaned with [DOMPurify](https://github.com/cure53/DOMPurify): scripts, event attributes, `style`, frames, forms and `javascript:` addresses are removed. Images are removed too, because a reply could use the address of an image to send data to another site. Links open in a new tab with `rel="noopener noreferrer nofollow"`.

## API Reference

::: api-reference
