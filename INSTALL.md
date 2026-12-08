# Getting started

Oddwhy UI is a set of components and blocks for Symfony: forms, navigation, overlays, charts, marketing sections and AI agent interfaces. The components are ported from [Cuelark UI](https://ui.cuelark.com) and [Arc](https://uiarc.dev) to Twig components, Stimulus controllers and Tailwind CSS 4.

The source of each component is copied into your application: the code is yours to read and change.

## Requirements

- PHP 8.4 or later and Symfony 7.4 or later
- Tailwind CSS 4, for example with [TailwindBundle](https://symfony.com/bundles/TailwindBundle/current/index.html)
- Stimulus, with [StimulusBundle](https://symfony.com/bundles/StimulusBundle/current/index.html) and AssetMapper

## Installation

1. Install the Toolkit:

```shell
composer require --dev symfony/ux-toolkit symfony/http-client
```

2. Install the theme:

```shell
php bin/console ux:install theme --kit=github.com/oddwhy/ui
```

3. Import the theme in `assets/styles/app.css`:

```css
@import "tailwindcss";
@import "./oddwhy-ui.css";
```

4. Install the components you need:

```shell
php bin/console ux:install reasoning --kit=github.com/oddwhy/ui
```

The command also copies the components that the recipe depends on, then lists the Composer packages to require. Require all of them. When Symfony Flex asks to run the recipe of `tales-from-a-dev/twig-tailwind-extra`, accept: it registers the bundle that provides the `tailwind_classes` filter.

## Dark mode

Add the `dark` class to the `<html>` element.
