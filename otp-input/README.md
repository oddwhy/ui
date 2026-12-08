# OTP Input

A one time code in separate boxes: typing moves forward, pasting fills them all.

```twig {"preview":true}
<div class="grid min-h-64 place-items-center p-6">
    <form action="#" method="post">
        <twig:OtpInput label="Enter the code we sent you" />
    </form>
</div>
```

## Installation

::: installation

## Usage

```twig
<form method="post">
    <twig:OtpInput name="code" submitOnComplete />
</form>
```

## API Reference

::: api-reference
