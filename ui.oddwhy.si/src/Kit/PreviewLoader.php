<?php

namespace App\Kit;

use League\CommonMark\Environment\Environment;
use League\CommonMark\Extension\CommonMark\CommonMarkCoreExtension;
use League\CommonMark\Extension\CommonMark\Node\Block\FencedCode;
use League\CommonMark\Parser\MarkdownParser;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Twig\Error\LoaderError;
use Twig\Loader\LoaderInterface;
use Twig\Source;

/**
 * "@KitPreview/<recipe>" is a Twig template with one "preview_N" block for each
 * example of the README flagged with {"preview":true}.
 */
final class PreviewLoader implements LoaderInterface
{
    public function __construct(
        #[Autowire('%kernel.project_dir%/..')]
        private readonly string $kitDir,
    ) {
    }

    public function getSourceContext(string $name): Source
    {
        $path = $this->findReadme($name);

        $environment = new Environment();
        $environment->addExtension(new CommonMarkCoreExtension());

        $source = '';
        $number = 0;
        foreach (new MarkdownParser($environment)->parse(file_get_contents($path))->iterator() as $node) {
            if ($node instanceof FencedCode && preg_match('/^\S+\s+(\{.*\})$/s', $node->getInfo() ?? '', $matches) && true === (json_decode($matches[1], true)['preview'] ?? null)) {
                $source .= \sprintf("{%% block preview_%d %%}%s{%% endblock %%}\n", ++$number, $node->getLiteral());
            }
        }

        return new Source($source, $name, $path);
    }

    public function getCacheKey(string $name): string
    {
        return $name;
    }

    public function isFresh(string $name, int $time): bool
    {
        return filemtime($this->findReadme($name)) < $time;
    }

    public function exists(string $name): bool
    {
        return null !== $this->readmePath($name);
    }

    private function findReadme(string $name): string
    {
        return $this->readmePath($name) ?? throw new LoaderError(\sprintf('No recipe README for "%s".', $name));
    }

    private function readmePath(string $name): ?string
    {
        if (!preg_match('#^@KitPreview/([\w-]+)$#', $name, $matches)) {
            return null;
        }

        $path = \sprintf('%s/%s/README.md', $this->kitDir, $matches[1]);

        return is_file($path) ? $path : null;
    }
}
