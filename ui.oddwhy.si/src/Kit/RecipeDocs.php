<?php

namespace App\Kit;

use App\Markdown\ConverterFactory;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\UX\Toolkit\Doc\RecipeDocRenderer;
use Symfony\UX\Toolkit\Doc\RenderedRecipeDoc;
use Symfony\UX\Toolkit\Markdown\CodeOptions;
use Symfony\UX\Toolkit\Markdown\PreviewUrlGenerator;
use Symfony\UX\Toolkit\Recipe\Recipe;
use Twig\Environment;

/**
 * Renders the README of a recipe, with the Markdown extensions of the Toolkit.
 */
final class RecipeDocs
{
    public function __construct(
        private readonly Environment $twig,
        private readonly KitProvider $kitProvider,
        private readonly ConverterFactory $converterFactory,
        private readonly UrlGeneratorInterface $urlGenerator,
    ) {
    }

    public function renderHtml(Recipe $recipe): RenderedRecipeDoc
    {
        // The Nth preview of a README is served by the component page itself, with "?preview=N".
        $previewUrls = new class($this->urlGenerator, $recipe->name) implements PreviewUrlGenerator {
            private int $count = 0;

            public function __construct(
                private readonly UrlGeneratorInterface $urlGenerator,
                private readonly string $recipeName,
            ) {
            }

            public function generate(string $code, CodeOptions $options): string
            {
                return $this->urlGenerator->generate('app_preview', [
                    'recipeName' => $this->recipeName,
                    'number' => ++$this->count,
                ]);
            }
        };

        return new RecipeDocRenderer($this->twig)->renderAsHtml(
            $this->kitProvider->getKit(),
            $recipe,
            $previewUrls,
            ($this->converterFactory)()->getEnvironment(),
        );
    }

    public function renderMarkdown(Recipe $recipe): string
    {
        return new RecipeDocRenderer($this->twig)->renderAsMarkdown($this->kitProvider->getKit(), $recipe);
    }

    /**
     * @return list<array{level: int, title: string, id: string, icon?: string}>
     */
    public function tableOfContents(RenderedRecipeDoc $doc): array
    {
        return array_map(static function (array $item): array {
            if (str_contains($item['title'], 'data-controller=')) {
                $item['title'] = preg_replace('/data-controller=(?:&quot;|")(.*?)(?:&quot;|")/', '$1', $item['title']);
                $item['icon'] = 'stimulus';
            } elseif (str_contains($item['title'], '&lt;twig:')) {
                $item['title'] = preg_replace('/&lt;twig:(.*?)&gt;/', '$1', $item['title']);
                $item['icon'] = 'twig-components';
            }

            return $item;
        }, $doc->tableOfContents);
    }
}
