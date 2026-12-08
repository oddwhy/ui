<?php

namespace App\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Validator\Constraints\Length;
use Symfony\Component\Validator\Constraints\NotBlank;

final class PromptType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('prompt', TextareaType::class, [
            'label' => false,
            'attr' => ['rows' => 1, 'placeholder' => 'Ask anything…', 'aria-label' => 'Message'],
            'constraints' => [new NotBlank(), new Length(max: 4000)],
        ]);
    }
}
