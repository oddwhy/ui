<?php

namespace App\Twig\Components;

use App\Agent\ChatAgentInterface;
use App\Form\PromptType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormInterface;
use Symfony\UX\LiveComponent\Attribute\AsLiveComponent;
use Symfony\UX\LiveComponent\Attribute\LiveAction;
use Symfony\UX\LiveComponent\Attribute\LiveArg;
use Symfony\UX\LiveComponent\Attribute\LiveProp;
use Symfony\UX\LiveComponent\ComponentToolsTrait;
use Symfony\UX\LiveComponent\ComponentWithFormTrait;
use Symfony\UX\LiveComponent\DefaultActionTrait;

#[AsLiveComponent]
final class AgentChat extends AbstractController
{
    use ComponentToolsTrait;
    use ComponentWithFormTrait;
    use DefaultActionTrait;

    /**
     * The history travels with the component, signed so the browser cannot change it.
     * Store it in your database for long or private conversations.
     *
     * @var list<array<string, mixed>>
     */
    #[LiveProp]
    public array $messages = [];

    public function __construct(
        private readonly ChatAgentInterface $agent,
    ) {
    }

    #[LiveAction]
    public function send(): void
    {
        $this->submitForm();

        $this->answer($this->getForm()->get('prompt')->getData());
        $this->resetForm();
        // A re-render keeps the value of the focused field, so the browser empties it.
        $this->dispatchBrowserEvent('agent-chat:sent');
    }

    #[LiveAction]
    public function ask(#[LiveArg] string $prompt): void
    {
        $this->answer($prompt);
    }

    #[LiveAction]
    public function clear(): void
    {
        $this->messages = [];
        $this->resetForm();
    }

    protected function instantiateForm(): FormInterface
    {
        return $this->createForm(PromptType::class);
    }

    private function answer(string $prompt): void
    {
        $prompt = mb_substr(trim($prompt), 0, 4000);
        if ('' === $prompt) {
            return;
        }

        $reply = $this->agent->reply($prompt, array_map(
            static fn (array $message): array => ['role' => $message['role'], 'text' => $message['text']],
            $this->messages,
        ));

        $this->messages[] = ['role' => 'user', 'text' => $prompt];
        $this->messages[] = ['role' => 'assistant'] + $reply;
    }
}
