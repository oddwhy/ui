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
    public function testHomeRedirectsToTheKit(): void
    {
        static::createClient()->request('GET', '/');

        self::assertResponseRedirects('/toolkit/kits/oddwhy');
    }

    public function testKitPages(): void
    {
        $client = static::createClient();

        foreach (['', '/components', '/blocks'] as $page) {
            $client->request('GET', '/toolkit/kits/oddwhy'.$page);
            self::assertResponseIsSuccessful($page);
        }

        $client->request('GET', '/toolkit/kits/unknown');
        self::assertResponseStatusCodeSame(404);
    }

    /**
     * Renders the page of every recipe and every one of its live previews.
     */
    #[DataProvider('provideRecipes')]
    public function testRecipePageAndPreviews(string $name, RecipeType $type, int $previews): void
    {
        $client = static::createClient();
        $segment = RecipeType::Block === $type ? 'blocks' : 'components';

        $crawler = $client->request('GET', \sprintf('/toolkit/kits/oddwhy/%s/%s', $segment, $name));
        self::assertResponseIsSuccessful();
        self::assertStringContainsString('--kit=github.com/gumbraise/ui', $crawler->text());
        self::assertCount($previews, $crawler->filter('.Toolkit_Preview'));

        for ($number = 1; $number <= $previews; ++$number) {
            $client->request('GET', \sprintf('/toolkit/preview/%s/%d', $name, $number));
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
