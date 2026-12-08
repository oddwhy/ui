# File Dropzone

Drop files or pick them. The list shows each file with its size, and refuses the ones that are too large.

```twig {"preview":true}
<twig:FileDropzone name="invoices" accept=".pdf,.csv" maxSize="{{ 5242880 }}" description="PDF or CSV, up to 5 MB each" class="max-w-md" />
```

## Installation

::: installation

## Usage

```twig
<form method="post" enctype="multipart/form-data">
    <twig:FileDropzone name="attachments" />
</form>
```

## API Reference

::: api-reference
