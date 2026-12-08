<?php

namespace App\Controller;

use App\Kit\KitProvider;
use App\Kit\RecipeDocs;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\UX\Toolkit\Recipe\Recipe;
use Symfony\UX\Toolkit\Recipe\RecipeType;
use Twig\Environment;

final class DocsController extends AbstractController
{
    public function __construct(
        private readonly KitProvider $kitProvider,
        private readonly RecipeDocs $recipeDocs,
    ) {
    }

    #[Route('/', name: 'app_homepage')]
    public function home(): Response
    {
        $components = $this->kitProvider->getComponents();
        $blocks = $this->kitProvider->getBlocks();
        // The website has controllers of its own: only the ones of the recipes count.
        $controllers = array_filter(
            glob($this->getParameter('kernel.project_dir').'/../*/assets/controllers/*_controller.js') ?: [],
            fn (string $file): bool => !str_starts_with($file, $this->getParameter('kernel.project_dir').'/../'.basename($this->getParameter('kernel.project_dir'))),
        );

        return $this->renderKitPage('landing.html.twig', ['stats' => [
            'components' => \count($components),
            'blocks' => \count($blocks),
            'previews' => array_sum(array_map(static fn (Recipe $recipe): int => \count($recipe->getExamples()), [...$components, ...$blocks])),
            'controllers' => \count($controllers),
        ]]);
    }

    #[Route('/getting-started', name: 'app_getting_started')]
    public function gettingStarted(): Response
    {
        return $this->renderKitPage('toolkit/kit.html.twig');
    }

    #[Route('/components', name: 'app_components')]
    public function components(): Response
    {
        return $this->renderKitPage('toolkit/components.html.twig', ['thumbnails' => $this->findThumbnails()]);
    }

    #[Route('/components/{componentName}.md', name: 'app_component_markdown', requirements: ['componentName' => Requirement::ASCII_SLUG], priority: 1)]
    public function componentMarkdown(string $componentName): Response
    {
        return new Response(
            $this->recipeDocs->renderMarkdown($this->findRecipe($componentName, RecipeType::Component)),
            headers: ['Content-Type' => 'text/markdown; charset=UTF-8'],
        );
    }

    #[Route('/components/{componentName}', name: 'app_component', requirements: ['componentName' => Requirement::ASCII_SLUG])]
    public function component(string $componentName): Response
    {
        $component = $this->findRecipe($componentName, RecipeType::Component);
        $doc = $this->recipeDocs->renderHtml($component);

        return $this->renderKitPage('toolkit/component.html.twig', [
            'component' => $component,
            'html' => $doc->html,
            'toc_items' => $this->recipeDocs->tableOfContents($doc),
        ]);
    }

    #[Route('/blocks', name: 'app_blocks')]
    public function blocks(): Response
    {
        return $this->renderKitPage('toolkit/blocks.html.twig', ['thumbnails' => $this->findThumbnails()]);
    }

    #[Route('/blocks/{blockName}', name: 'app_block', requirements: ['blockName' => Requirement::ASCII_SLUG])]
    public function block(string $blockName): Response
    {
        $block = $this->findRecipe($blockName, RecipeType::Block);
        $doc = $this->recipeDocs->renderHtml($block);

        return $this->renderKitPage('toolkit/block.html.twig', [
            'block' => $block,
            'html' => $doc->html,
            'toc_items' => $this->recipeDocs->tableOfContents($doc),
        ]);
    }

    /**
     * Content of the preview iframes.
     */
    #[Route('/preview/{recipeName}/{number}', name: 'app_preview', requirements: ['recipeName' => Requirement::ASCII_SLUG, 'number' => Requirement::POSITIVE_INT])]
    public function preview(string $recipeName, int $number, Environment $twig): Response
    {
        $recipe = $this->kitProvider->findRecipe($recipeName, RecipeType::Component)
            ?? $this->kitProvider->findRecipe($recipeName, RecipeType::Block);
        $template = '@KitPreview/'.$recipeName;
        $block = 'preview_'.$number;

        if (null === $recipe || !$twig->getLoader()->exists($template) || !$twig->load($template)->hasBlock($block)) {
            throw $this->createNotFoundException(\sprintf('Preview %d of "%s" not found.', $number, $recipeName));
        }

        $response = $this->render('toolkit/preview.html.twig', [
            'template' => $template,
            'block' => $block,
            'full_page' => RecipeType::Block === $recipe->manifest->type,
        ]);
        $response->headers->set('X-Robots-Tag', 'noindex, indexifembedded');

        return $response;
    }

    /**
     * @return list<string> the recipes that bin/screenshots.mjs has captured
     */
    private function findThumbnails(): array
    {
        return array_map(static fn (string $file): string => basename($file, '.webp'), glob($this->getParameter('kernel.project_dir').'/assets/thumbnails/*.webp') ?: []);
    }

    private function findRecipe(string $name, RecipeType $type): Recipe
    {
        return $this->kitProvider->findRecipe($name, $type)
            ?? throw $this->createNotFoundException(\sprintf('Recipe "%s" not found.', $name));
    }

    /**
     * @param array<string, mixed> $context
     */
    private function renderKitPage(string $template, array $context = []): Response
    {
        return $this->render($template, $context + [
            'kit' => $this->kitProvider->getKit(),
            'components' => $this->kitProvider->getComponents(),
            'blocks' => $this->kitProvider->getBlocks(),
            'component_categories' => $this->kitProvider->getCategories(RecipeType::Component),
            'block_categories' => $this->kitProvider->getCategories(RecipeType::Block),
        ]);
    }
}
