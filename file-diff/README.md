# File Diff

A change that an agent proposes to a file, with line numbers, folded unchanged lines and a review.

```twig {"preview":true}
<twig:FileDiff
    filename="src/Billing/Total.php"
    class="w-full max-w-xl"
    lines="{{ [
        {content: 'final class Total'},
        {content: '{'},
        {content: '    public function __construct(private TaxRate $rate)'},
        {content: '    {'},
        {content: '    }'},
        {content: ''},
        {content: '    // Amounts are in cents.'},
        {content: '    public function for(Invoice $invoice): int'},
        {content: '    {'},
        {type: 'remove', content: '        return $invoice->subtotal() * $this->rate->value;'},
        {type: 'add', content: '        $rate = $invoice->taxId() ? $this->rate->value : 1;'},
        {type: 'add', content: ''},
        {type: 'add', content: '        return (int) round($invoice->subtotal() * $rate);'},
        {content: '    }'},
        {content: '}'},
    ] }}"
/>
```

## Installation

::: installation

## Usage

```twig
<twig:FileDiff filename="{{ change.path }}" lines="{{ change.lines }}" action="{{ path('app_review', {id: change.id}) }}" csrfToken="{{ csrf_token('review') }}" />
```

## API Reference

::: api-reference
