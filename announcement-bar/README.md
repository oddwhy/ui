# Announcement Bar

Messages at the top of a page that rotate, can count down and can be dismissed.

```twig {"preview":true}
<twig:AnnouncementBar id="preview-announcement" class="rounded-control border" messages="{{ [
    {message: 'Invoices can now include a tax ID.', action: {label: 'Read more', href: '#'}},
    {message: 'The yearly offer ends in', countdownTo: '2027-01-01T00:00:00'},
] }}" />
```

## Installation

::: installation

## Usage

```twig
<twig:AnnouncementBar id="winter-sale" messages="{{ announcements }}" />
```

## API Reference

::: api-reference
