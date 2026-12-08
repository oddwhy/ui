# Onboarding Checklist

The first steps of a new account, with their progress. It can be hidden and brought back.

```twig {"preview":true}
<twig:OnboardingChecklist title="Get started" completed="{{ ['account'] }}" class="max-w-md" steps="{{ [
    {id: 'account', title: 'Create your account'},
    {id: 'logo', title: 'Add your logo', description: 'It appears on your invoices.', actionLabel: 'Upload'},
    {id: 'invoice', title: 'Send a first invoice', actionLabel: 'Create'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:OnboardingChecklist title="Get started" steps="{{ onboarding.steps }}" completed="{{ onboarding.done }}" />
```

## API Reference

::: api-reference
