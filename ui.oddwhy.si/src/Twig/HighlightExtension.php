<?php

namespace App\Twig;

use Tempest\Highlight\Highlighter;
use Twig\Attribute\AsTwigFilter;

final class HighlightExtension
{
    #[AsTwigFilter('highlight', isSafe: ['html'])]
    public function highlight(string $code, string $language): string
    {
        $language = match ($language) {
            'shell', 'bash' => 'txt',
            'js' => 'javascript',
            default => $language,
        };

        return new Highlighter()->parse($code, $language);
    }
}
