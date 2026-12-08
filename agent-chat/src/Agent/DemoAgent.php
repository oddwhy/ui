<?php

namespace App\Agent;

/**
 * A scripted answer so the chat works right after installation. Replace it with a real agent.
 */
final class DemoAgent implements ChatAgentInterface
{
    public function reply(string $prompt, array $history): array
    {
        return [
            'reasoning' => 'There is no model behind this demo, so I describe what was received.',
            'seconds' => 1,
            'tools' => [[
                'name' => 'count_words',
                'input' => ['text' => $prompt],
                'output' => ['words' => str_word_count($prompt)],
                'duration' => 0.1,
            ]],
            'text' => \sprintf('You asked: "%s". Implement App\Agent\ChatAgentInterface to answer with your own model.', $prompt),
        ];
    }
}
