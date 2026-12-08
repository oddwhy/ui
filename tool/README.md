# Tool

One tool call: its name, its live status and its duration. Expand it to read the parameters and the result. Errors open by themselves.

```twig {"preview":true}
<div class="grid w-full max-w-lg gap-2">
    <twig:Tool name="web_search" icon="lucide:globe" duration="{{ 1.2 }}" input="{{ {query: 'symfony ux toolkit'} }}" output="{{ {results: 8, top: 'symfony.com/bundles/ux-toolkit'} }}" />
    <twig:Tool name="sql.query" icon="lucide:database" status="running" input="{{ {sql: 'select count(*) from invoice'} }}" />
    <twig:Tool name="deploy" status="error" duration="{{ 4.8 }}" input="{{ {env: 'production'} }}" output="Error: asset compilation failed" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Tool name="{{ call.name }}" status="{{ call.status }}" input="{{ call.arguments }}" output="{{ call.result }}" />
```

## API Reference

::: api-reference
