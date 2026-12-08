# Stepper

The steps of a process, with the finished, current and failed ones.

```twig {"preview":true}
<div class="grid w-full max-w-xl gap-10">
    <twig:Stepper current="{{ 1 }}" steps="{{ [{label: 'Account', description: 'Your details'}, {label: 'Plan', description: 'Pick one'}, {label: 'Payment'}] }}" />
    <twig:Stepper orientation="vertical" current="{{ 2 }}" steps="{{ [{label: 'Upload'}, {label: 'Check', error: '2 rows are invalid'}, {label: 'Import'}] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:Stepper steps="{{ checkout.steps }}" current="{{ checkout.index }}" />
```

## API Reference

::: api-reference
