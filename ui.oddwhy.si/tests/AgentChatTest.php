<?php

namespace App\Tests;

use App\Twig\Components\AgentChat;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\UX\LiveComponent\Test\InteractsWithLiveComponents;

final class AgentChatTest extends KernelTestCase
{
    use InteractsWithLiveComponents;

    public function testSendingAPromptAddsTheQuestionAndTheAnswer(): void
    {
        $chat = $this->createLiveComponent(AgentChat::class);

        $chat->submitForm(['prompt' => ['prompt' => 'Hello agent']], 'send');

        $messages = $chat->component()->messages;
        self::assertSame(['user', 'assistant'], array_column($messages, 'role'));
        self::assertSame('Hello agent', $messages[0]['text']);
        self::assertStringContainsString('count_words', (string) $chat->render());
    }

    public function testSuggestionsAndClear(): void
    {
        $chat = $this->createLiveComponent(AgentChat::class);

        $chat->call('ask', ['prompt' => 'Write a test']);
        self::assertCount(2, $chat->component()->messages);

        $chat->call('clear');
        self::assertSame([], $chat->component()->messages);
    }

    public function testABlankPromptIsRejected(): void
    {
        $chat = $this->createLiveComponent(AgentChat::class);

        $chat->call('ask', ['prompt' => '   ']);

        self::assertSame([], $chat->component()->messages);
    }
}
