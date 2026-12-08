# Input

A labelled text field with a description and an error. It works with a plain form or with a Symfony Form.

```twig {"preview":true}
<div class="grid w-full max-w-sm gap-5">
    <twig:Input label="Work email" name="email" type="email" placeholder="you@company.com" description="We send the invoices there." />
    <twig:Input label="Project name" name="project" value="Billing" error="A project already has this name." />
    <twig:Input label="Plan" name="plan" value="Enterprise" disabled />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Input label="Email" name="email" type="email" required />
```

## Symfony Forms

Give the component the variables of the field, then mark the field as rendered:

```twig
<twig:Input
    label="Email"
    id="{{ form.email.vars.id }}"
    name="{{ form.email.vars.full_name }}"
    value="{{ form.email.vars.value }}"
    error="{{ form.email.vars.errors|length ? form.email.vars.errors[0].message : null }}"
/>
{% do form.email.setRendered %}
```

## API Reference

::: api-reference
