# Notification Center

A bell with the unread count, and a panel to read and clear notifications.

```twig {"preview":true}
<div class="flex min-h-[30rem] justify-end p-6">
    <twig:NotificationCenter notifications="{{ [
        {id: '1', title: 'Invoice paid', body: 'Acme paid INV-0042.', time: '2 min ago', unread: true, icon: 'lucide:check'},
        {id: '2', title: 'New teammate', body: 'Noah joined the workspace.', time: '1 h ago', unread: true, icon: 'lucide:user-plus'},
        {id: '3', title: 'Export ready', time: 'Yesterday', icon: 'lucide:download'},
    ] }}" />
</div>
```

## Installation

::: installation

## Usage

```twig
<twig:NotificationCenter notifications="{{ notifications }}" data-action="notification-center:read->inbox#save" />
```

## API Reference

::: api-reference
