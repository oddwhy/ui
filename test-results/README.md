# Test Results

The tests an agent ran: a summary bar, suites that open on failures, and the failing assertion under its test.

```twig {"preview":true}
<twig:TestResults class="w-full max-w-lg" suites="{{ [
    {name: 'TotalTest', tests: [
        {name: 'adds tax with a tax ID', status: 'pass', duration: 12},
        {name: 'skips tax without a tax ID', status: 'fail', duration: 8, error: 'Failed asserting that 1200 is identical to 1000.'},
    ]},
    {name: 'InvoiceTest', tests: [
        {name: 'renders the PDF', status: 'pass', duration: 64},
        {name: 'sends the email', status: 'skip'},
    ]},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:TestResults suites="{{ report.suites }}" />
```

## API Reference

::: api-reference
