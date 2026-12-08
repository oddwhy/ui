<?php

namespace App\Tests;

use App\Kit\KitProvider;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Filesystem\Path;
use Symfony\UX\Toolkit\Kit\Kit;
use Symfony\UX\Toolkit\Kit\KitFactory;
use Symfony\UX\Toolkit\Recipe\RecipeType;

final class DocsTest extends WebTestCase
{
    public function testKitPages(): void
    {
        $client = static::createClient();

        foreach (['/', '/getting-started', '/components', '/blocks'] as $page) {
            $client->request('GET', $page);
            self::assertResponseIsSuccessful($page);
        }

        $client->request('GET', '/components/unknown');
        self::assertResponseStatusCodeSame(404);
    }

    /**
     * An eager controller is downloaded by every page, even by a page that does not use the controller.
     */
    public function testKitControllersAreLazy(): void
    {
        $files = glob(\dirname(__DIR__, 2).'/*/assets/controllers/*.js');
        $site = basename(\dirname(__DIR__));
        $eager = array_filter($files, static fn (string $file) => !str_contains($file, $site) && !str_contains((string) file_get_contents($file), "/* stimulusFetch: 'lazy' */"));

        self::assertNotEmpty($files);
        self::assertSame([], array_map(basename(...), array_values($eager)));
    }

    public function testEveryRecipeHasOneCategory(): void
    {
        static::bootKernel();
        $kit = static::getContainer()->get(KitProvider::class)->getKit();
        $categories = static::getContainer()->getParameter('app.categories');

        foreach (RecipeType::cases() as $type) {
            $listed = array_merge(...array_values($categories[$type->value] ?? [[]]));
            $recipes = array_map(static fn ($recipe) => $recipe->name, array_values($kit->getRecipes($type)));
            sort($listed);
            sort($recipes);

            self::assertSame($recipes, $listed, \sprintf('Categories of the %ss in config/categories.yaml.', $type->value));
        }
    }

    /**
     * Run "node bin/screenshots.mjs" when this test fails.
     */
    #[DataProvider('provideRecipes')]
    public function testRecipeHasThumbnail(string $name, RecipeType $type, int $previews): void
    {
        if (0 === $previews) {
            $this->expectNotToPerformAssertions();

            return;
        }

        self::assertFileExists(\sprintf('%s/assets/thumbnails/%s.webp', \dirname(__DIR__), $name));
    }

    /**
     * Renders the page of every recipe and every one of its live previews.
     */
    #[DataProvider('provideRecipes')]
    public function testRecipePageAndPreviews(string $name, RecipeType $type, int $previews): void
    {
        $client = static::createClient();
        $segment = RecipeType::Block === $type ? 'blocks' : 'components';

        $crawler = $client->request('GET', \sprintf('/%s/%s', $segment, $name));
        self::assertResponseIsSuccessful();
        self::assertStringContainsString('--kit=github.com/oddwhy/ui', $crawler->text());
        self::assertCount($previews, $crawler->filter('.Toolkit_Preview'));

        for ($number = 1; $number <= $previews; ++$number) {
            $client->request('GET', \sprintf('/preview/%s/%d', $name, $number));
            self::assertResponseIsSuccessful(\sprintf('Preview %d of "%s"', $number, $name));
        }
    }

    public static function provideRecipes(): iterable
    {
        static::bootKernel();
        $kit = static::getContainer()->get(KitProvider::class)->getKit();

        foreach ($kit->getRecipes() as $recipe) {
            yield $recipe->name => [$recipe->name, $recipe->manifest->type, \count($recipe->getExamples())];
        }

        static::ensureKernelShutdown();
    }
}
