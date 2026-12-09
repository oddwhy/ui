# Lightbox

Shows an image in large over the page. The links with `data-lightbox` open it, and the links of the same `data-lightbox-group` go one after the other with the arrows.

```twig {"preview":true}
<twig:Lightbox />
<ul class="flex gap-2" data-lightbox-group>
    <li><a href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='1200' height='800' fill='%23095eff'/%3E%3Ccircle cx='600' cy='400' r='200' fill='%23fbbf24'/%3E%3C/svg%3E" data-lightbox="Blue"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='1200' height='800' fill='%23095eff'/%3E%3Ccircle cx='600' cy='400' r='200' fill='%23fbbf24'/%3E%3C/svg%3E" alt="Blue" class="h-24 rounded-xl"></a></li>
    <li><a href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='1200' height='800' fill='%23d4d4d8'/%3E%3Ccircle cx='600' cy='400' r='200' fill='%23a1a1aa'/%3E%3C/svg%3E" data-lightbox="Grey"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='1200' height='800' fill='%23d4d4d8'/%3E%3Ccircle cx='600' cy='400' r='200' fill='%23a1a1aa'/%3E%3C/svg%3E" alt="Grey" class="h-24 rounded-xl"></a></li>
</ul>
```

## Installation

::: installation

## Usage

Put one viewer in the page, then add `data-lightbox` to the links of the images. Its value is the caption: without one, the `alt` of the image is the caption.

```twig
<twig:Lightbox />
<a href="{{ asset('photos/river.jpg') }}" data-lightbox="A river"><img src="{{ asset('photos/river-small.jpg') }}" alt="A river"></a>
```

A click with a modifier key, such as Ctrl or Cmd, keeps its usual meaning and opens the image in a new tab.

## API Reference

::: api-reference
