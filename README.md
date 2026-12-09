# Oddwhy UI

A [Symfony UX Toolkit](https://symfony.com/bundles/ux-toolkit/current/index.html) kit of components and blocks: forms, navigation, overlays, charts, marketing sections, and AI agent interfaces with a chat block built on a Live Component.

The components are Twig components, Stimulus controllers and Tailwind CSS 4. Icons are [Lucide](https://lucide.dev) through Symfony UX Icons.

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
```

The kit lives at the root of the repository because `ux:install --kit=github.com/...` reads `manifest.json` there.

## Documentation website

The website of [ui.oddwhy.si](https://ui.oddwhy.si) is part of the Oddwhy application, in the [oddwhy/oddwhy](https://github.com/oddwhy/oddwhy) repository. It installs this kit with composer, at a fixed commit, and renders every recipe page and every example in its tests.

To lint the kit as users download it, from a Symfony application that requires `symfony/ux-toolkit`:

```shell
git archive HEAD --prefix=ui/ | tar -x -C /tmp
```

```shell
php vendor/bin/ux-toolkit-kit-lint /tmp/ui
```

## Add a recipe

Create a directory with a `manifest.json` and a `README.md`. Examples flagged `{"preview":true}` in the README become live previews on the website. Start each Stimulus controller with `/* stimulusFetch: 'lazy' */`, so that a page downloads only the controllers it uses.

Then, in the oddwhy/oddwhy repository, give the recipe a category in `config/categories.yaml` and capture its screenshots with `bin/screenshots.mjs`.

## License

MIT. See [LICENSE](LICENSE).
