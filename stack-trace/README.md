# Stack Trace

An error and its stack, readable: your frames first, library frames folded, and the raw text one click away.

```twig {"preview":true}
<twig:StackTrace class="w-full max-w-xl" trace="{{ "TypeError: App\\Billing\\Total::for(): Argument #1 must be of type Invoice, null given\n#0 /app/src/Controller/InvoiceController.php(42): App\\Billing\\Total->for(NULL)\n#1 /app/vendor/symfony/http-kernel/HttpKernel.php(183): App\\Controller\\InvoiceController->show()\n#2 /app/vendor/symfony/http-kernel/Kernel.php(193): Symfony\\Component\\HttpKernel\\HttpKernel->handle()\n#3 /app/public/index.php(11): require_once()" }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:StackTrace trace="{{ error.message ~ "\n" ~ error.traceAsString }}" />
```

## API Reference

::: api-reference
