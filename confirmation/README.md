# Confirmation

An agent that asks for permission before it acts. The exact action is shown verbatim, risky actions must be held, and the decision becomes a one line receipt.

```twig {"preview":true}
<div class="grid w-full max-w-md gap-4">
    <twig:Confirmation title="Send the invoice by email?" description="It goes to billing@acme.test." />
    <twig:Confirmation risk="high" title="Run this command?" description="It deletes the build directory." command="rm -rf var/build" />
    <twig:Confirmation title="Install dependencies?" command="composer install" decision="approved" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Confirmation
    title="Run this command?"
    command="{{ call.command }}"
    action="{{ path('app_approve', {id: call.id}) }}"
    csrfToken="{{ csrf_token('approve') }}"
/>
```

## API Reference

::: api-reference
