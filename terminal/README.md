# Terminal

The output of a command run by an agent. Always a dark console, with prompts, successes and failures colored.

```twig {"preview":true}
<twig:Terminal title="bash" streaming class="w-full max-w-xl" lines="{{ ['$ php bin/phpunit', 'PHPUnit 13.5 by Sebastian Bergmann.', '', 'OK 41 tests', 'warning: 1 deprecation', '$ php bin/console cache:clear'] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:Terminal lines="{{ process.output|split("\n") }}" streaming="{{ process.running }}" />
```

## API Reference

::: api-reference
