<?php

namespace App\Kit;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Filesystem\Path;
use Symfony\UX\Toolkit\Kit\Kit;
use Symfony\UX\Toolkit\Kit\KitFactory;
use Symfony\UX\Toolkit\Recipe\Recipe;
use Symfony\UX\Toolkit\Recipe\RecipeType;

/**
 * Loads the kit from the root of the repository.
 */
final class KitProvider
{
    private ?Kit $kit = null;

    public function __construct(
        #[Autowire(service: '.ux_toolkit.kit.kit_factory')]
        private readonly KitFactory $kitFactory,
        #[Autowire('%kernel.project_dir%/..')]
        private readonly string $kitDir,
    ) {
    }

    public function getKit(): Kit
    {
        return $this->kit ??= $this->kitFactory->createKitFromAbsolutePath(Path::canonicalize($this->kitDir));
    }

    /**
     * @return list<Recipe> sorted by name
     */
    public function getComponents(): array
    {
        return $this->getRecipes(RecipeType::Component);
    }

    /**
     * @return list<Recipe> sorted by name
     */
    public function getBlocks(): array
    {
        return $this->getRecipes(RecipeType::Block);
    }

    public function findRecipe(string $name, RecipeType $type): ?Recipe
    {
        return array_find($this->getRecipes($type), static fn (Recipe $recipe): bool => $recipe->name === $name);
    }

    /**
     * @return list<Recipe>
     */
    private function getRecipes(RecipeType $type): array
    {
        $recipes = array_values($this->getKit()->getRecipes($type));
        usort($recipes, static fn (Recipe $a, Recipe $b): int => strcmp($a->name, $b->name));

        return $recipes;
    }
}
