# Code Block

Code in the reply of an agent: file name, line numbers, highlighted lines, soft wrap and copy. No syntax highlighter is bundled.

```twig {"preview":true}
<twig:CodeBlock
    filename="src/Billing/Total.php"
    language="php"
    highlight="{{ [3] }}"
    code="{{ "public function total(Invoice $invoice): Money\n{\n    $tax = $invoice->hasTaxId() ? $this->tax($invoice) : Money::zero();\n\n    return $invoice->subtotal()->add($tax);\n}" }}"
    class="w-full max-w-xl"
/>
```

## Installation

::: installation

## Usage

```twig
<twig:CodeBlock code="{{ file.contents }}" filename="{{ file.path }}" highlight="{{ [12, 13] }}" />
```

## API Reference

::: api-reference
