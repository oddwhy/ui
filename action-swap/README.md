# Action Swap

A button that moves through states, such as Follow, Following and Muted, morphing its label.

```twig {"preview":true}
<twig:ActionSwap states="{{ [
    {id: 'follow', label: 'Follow', icon: 'lucide:plus', tone: 'accent'},
    {id: 'following', label: 'Following', icon: 'lucide:check', tone: 'success'},
    {id: 'muted', label: 'Muted', icon: 'lucide:bell-off', tone: 'quiet'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:ActionSwap states="{{ states }}" value="{{ project.followState }}" data-action="action-swap:change->follow#save" />
```

## API Reference

::: api-reference
