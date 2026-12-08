<?php

namespace App\Markdown;

use League\CommonMark\CommonMarkConverter;
use League\CommonMark\Extension\CommonMark\Node\Block\FencedCode;
use League\CommonMark\Extension\DefaultAttributes\DefaultAttributesExtension;
use League\CommonMark\Extension\HeadingPermalink\HeadingPermalinkExtension;
use League\CommonMark\Extension\Table\Table;
use League\CommonMark\Extension\Table\TableExtension;
use Symfony\UX\Toolkit\Markdown\Extension\Alert\AlertExtension;
use Symfony\UX\Toolkit\Markdown\Extension\Popover\PopoverExtension;
use Symfony\UX\Toolkit\Markdown\Extension\Tabs\TabsExtension;
use Twig\Environment;

final class ConverterFactory
{
    public function __construct(
        private readonly Environment $twig,
    ) {
    }

    public function __invoke(): CommonMarkConverter
    {
        $converter = new CommonMarkConverter([
            'default_attributes' => [
                Table::class => ['class' => 'Wysiwyg_Table'],
            ],
            'heading_permalink' => [
                'id_prefix' => 'content',
                'apply_id_to_heading' => true,
                'insert' => 'none',
            ],
        ]);

        $converter->getEnvironment()
            ->addExtension(new DefaultAttributesExtension())
            ->addExtension(new TableExtension())
            ->addExtension(new HeadingPermalinkExtension())
            ->addExtension(new TabsExtension($this->twig))
            ->addExtension(new AlertExtension($this->twig))
            ->addExtension(new PopoverExtension($this->twig))
            ->addRenderer(FencedCode::class, new FencedCodeRenderer($this->twig));

        return $converter;
    }
}
