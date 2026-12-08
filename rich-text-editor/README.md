# Rich Text Editor

A writing surface with a toolbar and Markdown shortcuts. The form receives HTML.

```twig {"preview":true}
<twig:RichTextEditor name="body" value="<h2>Release notes</h2><p>Invoices now include the <strong>tax ID</strong>.</p><ul><li>Faster exports</li><li>New reminders</li></ul>" class="max-w-xl" />
```

## Installation

::: installation

## Usage

```twig
<twig:RichTextEditor name="content" value="{{ post.content }}" />
```

## Security

The component cleans the HTML in the browser, which does not protect your application. Before you display what users send, sanitize it on the server, for example with [symfony/html-sanitizer](https://symfony.com/doc/current/html_sanitizer.html).

## API Reference

::: api-reference
