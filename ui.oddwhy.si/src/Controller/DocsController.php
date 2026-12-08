<?php

namespace App\Controller;

use App\Kit\KitProvider;
use App\Kit\RecipeDocs;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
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
        #[Autowire('%app.kit_id%')]
        private readonly string $kitId,
    ) {
    }

    #[Route('/', name: 'app_homepage')]
    #[Route('/toolkit')]
    #[Route('/toolkit/kits')]
    public function home(): Response
    {
        return $this->redirectToRoute('app_kit', ['kitId' => $this->kitId]);
    }

    #[Route('/toolkit/kits/{kitId}', name: 'app_kit')]
    public function kit(string $kitId): Response
    {
        return $this->renderKitPage($kitId, 'toolkit/kit.html.twig');
    }

    #[Route('/toolkit/kits/{kitId}/components', name: 'app_components')]
    public function components(string $kitId): Response
    {
        return $this->renderKitPage($kitId, 'toolkit/components.html.twig');
    }

    #[Route('/toolkit/kits/{kitId}/components/{componentName}.md', name: 'app_component_markdown', requirements: ['componentName' => Requirement::ASCII_SLUG], priority: 1)]
    public function componentMarkdown(string $kitId, string $componentName): Response
    {
        return new Response(
            $this->recipeDocs->renderMarkdown($this->findRecipe($kitId, $componentName, RecipeType::Component)),
            headers: ['Content-Type' => 'text/markdown; charset=UTF-8'],
        );
    }

    #[Route('/toolkit/kits/{kitId}/components/{componentName}', name: 'app_component', requirements: ['componentName' => Requirement::ASCII_SLUG])]
    public function component(string $kitId, string $componentName): Response
    {
        $component = $this->findRecipe($kitId, $componentName, RecipeType::Component);
        $doc = $this->recipeDocs->renderHtml($component);

        return $this->renderKitPage($kitId, 'toolkit/component.html.twig', [
            'component' => $component,
            'html' => $doc->html,
            'toc_items' => $this->recipeDocs->tableOfContents($doc),
        ]);
    }

    #[Route('/toolkit/kits/{kitId}/blocks', name: 'app_blocks')]
    public function blocks(string $kitId): Response
    {
        return $this->renderKitPage($kitId, 'toolkit/blocks.html.twig');
    }

    #[Route('/toolkit/kits/{kitId}/blocks/{blockName}', name: 'app_block', requirements: ['blockName' => Requirement::ASCII_SLUG])]
    public function block(string $kitId, string $blockName): Response
    {
        $block = $this->findRecipe($kitId, $blockName, RecipeType::Block);
        $doc = $this->recipeDocs->renderHtml($block);

        return $this->renderKitPage($kitId, 'toolkit/block.html.twig', [
            'block' => $block,
            'html' => $doc->html,
            'toc_items' => $this->recipeDocs->tableOfContents($doc),
        ]);
    }

    /**
     * Content of the preview iframes.
     */
    #[Route('/toolkit/preview/{recipeName}/{number}', name: 'app_preview', requirements: ['recipeName' => Requirement::ASCII_SLUG, 'number' => Requirement::POSITIVE_INT])]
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

    private function findRecipe(string $kitId, string $name, RecipeType $type): Recipe
    {
        $this->checkKit($kitId);

        return $this->kitProvider->findRecipe($name, $type)
            ?? throw $this->createNotFoundException(\sprintf('Recipe "%s" not found.', $name));
    }

    private function checkKit(string $kitId): void
    {
        if ($this->kitId !== $kitId) {
            throw $this->createNotFoundException(\sprintf('Kit "%s" not found.', $kitId));
        }
    }

    /**
     * @param array<string, mixed> $context
     */
    private function renderKitPage(string $kitId, string $template, array $context = []): Response
    {
        $this->checkKit($kitId);

        return $this->render($template, $context + [
            'kit' => $this->kitProvider->getKit(),
            'components' => $this->kitProvider->getComponents(),
            'blocks' => $this->kitProvider->getBlocks(),
        ]);
    }
}
