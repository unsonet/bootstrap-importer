# bootstrap-importer

Utility library that provides a shared Bootstrap instance and exposes it through `globalThis.bootstrap`.

The library prevents multiple Bootstrap instances from being created when different packages import Bootstrap independently. If a global Bootstrap instance already exists, missing exports are merged into it.

## Installation

```bash
npm install bootstrap bootstrap-importer
```

## Usage

Import once during application startup:

```ts
import '@unsonet/bootstrap-importer';
```

Or import the shared instance directly:

```ts
import { bootstrap } from '@unsonet/bootstrap-importer';

const modal = new bootstrap.Modal('#myModal');
```

Default import:

```ts
import bootstrap from '@unsonet/bootstrap-importer';

const tooltip = new bootstrap.Tooltip(element);
```

## Global variable

After importing the package:

```ts
globalThis.bootstrap
```

will contain the shared Bootstrap instance.

Example:

```ts
import '@unsonet/bootstrap-importer';

console.log(globalThis.bootstrap);
```

## Why use this package?

In large applications, monorepos, browser extensions, or microfrontend architectures, multiple packages may import Bootstrap separately. This can lead to:

- duplicated Bootstrap code
- multiple component constructors
- plugin registration inconsistencies

`bootstrap-importer` ensures that all modules use the same Bootstrap instance.

## Features

- Exposes Bootstrap through `globalThis.bootstrap`
- Reuses an existing global Bootstrap instance
- Merges missing exports into existing instances
- Loads Bootstrap bundle (including Popper)
- Works in browser environments and modern bundlers

## Exports

Named export:

```ts
import { bootstrap } from '@unsonet/bootstrap-importer';
```

Default export:

```ts
import bootstrap from '@unsonet/bootstrap-importer';
```

Both return the same shared Bootstrap instance.