<?php

namespace App\Markdown;

use League\CommonMark\Extension\CommonMark\Node\Block\FencedCode;
use League\CommonMark\Node\Node;
use League\CommonMark\Renderer\ChildNodeRendererInterface;
use League\CommonMark\Renderer\NodeRendererInterface;
use Symfony\UX\Toolkit\Markdown\CodeOptions;
use Twig\Environment;

final class FencedCodeRenderer implements NodeRendererInterface
{
    public function __construct(
        private readonly Environment $twig,
    ) {
    }

    public function render(Node $node, ChildNodeRendererInterface $childRenderer): string
    {
        if (!$node instanceof FencedCode) {
            throw new \InvalidArgumentException('Block must be an instance of '.FencedCode::class);
        }

        $infoWords = $node->getInfoWords();
        $options = (isset($infoWords[1]) ? CodeOptions::fromInfoJson($infoWords[1]) : null) ?? new CodeOptions();

        return $this->twig->render('toolkit/_code_block.html.twig', [
            'code' => rtrim($node->getLiteral()),
            'language' => $infoWords[0] ?? 'txt',
            'filename' => $options->filename,
        ]);
    }
}
