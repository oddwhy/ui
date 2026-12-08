<?php

namespace App\Agent;

/**
 * What answers in the chat. Implement it with your model, for example with symfony/ai-agent.
 */
interface ChatAgentInterface
{
    /**
     * @param list<array{role: 'user'|'assistant', text: string}> $history the previous messages, oldest first
     *
     * @return array{
     *     text: string,
     *     reasoning?: string,
     *     seconds?: int,
     *     tools?: list<array{name: string, input?: mixed, output?: mixed, duration?: float}>,
     * }
     */
    public function reply(string $prompt, array $history): array;
}
