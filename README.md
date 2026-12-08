# Oddwhy UI

A [Symfony UX Toolkit](https://symfony.com/bundles/ux-toolkit/current/index.html) kit of components and blocks: forms, navigation, overlays, charts, marketing sections, and AI agent interfaces with a chat block built on a Live Component.

The components are ported from [Cuelark UI](https://github.com/cuelark/ui) and [Arc](https://github.com/kuratlielia/uiarc) to Twig components, Stimulus controllers and Tailwind CSS 4. Icons are [Lucide](https://lucide.dev) through Symfony UX Icons.

## Install a component

In your Symfony application:

```shell
composer require --dev symfony/ux-toolkit symfony/http-client
```

```shell
php bin/console ux:install reasoning --kit=github.com/oddwhy/ui
```

Read [INSTALL.md](INSTALL.md) to set up the theme.

## Repository layout

```text
manifest.json      the kit
<recipe>/          one directory for each recipe: manifest.json, README.md, templates, assets, src
ui.oddwhy.si/      the documentation website, left out of the archive that ux:install downloads
```

The kit lives at the root of the repository because `ux:install --kit=github.com/...` reads `manifest.json` there.

## Run the documentation website

It needs PHP 8.4 or later with the `zip` extension.

```shell
cd ui.oddwhy.si
```

```shell
composer install
```

```shell
symfony serve
```

Then open <http://127.0.0.1:8000>. `symfony serve` also rebuilds the CSS on change; without its workers, run `composer run tailwind`.

## Test

```shell
php bin/phpunit
```

Run it from `ui.oddwhy.si/`. The tests render every recipe page and every example, and run the chat block.

To lint the kit as users download it:

```shell
git archive HEAD --prefix=ui/ | tar -x -C /tmp
```

```shell
php ui.oddwhy.si/vendor/bin/ux-toolkit-kit-lint /tmp/ui
```

## Add a recipe

Create a directory with a `manifest.json` and a `README.md`. Examples flagged `{"preview":true}` in the README become live previews on the website. Start each Stimulus controller with `/* stimulusFetch: 'lazy' */`, so that a page downloads only the controllers it uses.

Then give the recipe a category in `ui.oddwhy.si/config/categories.yaml`, and capture its screenshots while the website is running (it needs Node 22 or later, and Chrome or Edge):

```shell
node ui.oddwhy.si/bin/screenshots.mjs my-recipe
```

## License

MIT. See [LICENSE](LICENSE).
