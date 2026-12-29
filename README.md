<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
    <img src="assets/hero.png" height="340px">
  </picture>
</p>

<h1 align="center">Turbo Morph</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/turbo-morph">
    <img alt="NPM Version" src="https://img.shields.io/npm/v/turbo-morph?logo=npm&color=38C160">
  </a>

  <a href="https://www.npmjs.com/package/turbo-morph">
    <img alt="NPM Downloads" src="https://img.shields.io/npm/dm/turbo-morph?logo=npm&color=38C160">
  </a>
  <a href="https://bundlephobia.com/package/turbo-morph">
    <img alt="NPM Bundle Size" src="https://img.shields.io/bundlephobia/minzip/turbo-morph?label=bundle%20size&logo=npm">
  </a>
</p>

## Getting Started

`turbo-morph` is a [morphdom](https://github.com/patrick-steele-idem/morphdom) integration for [Turbo Streams](https://turbo.hotwired.dev/reference/streams). It provides a new Turbo Stream `morph` action.

**Note:** Requires Turbo **8.0+**


```bash
yarn add turbo-morph
```

```diff
// application.js
import * as Turbo from '@hotwired/turbo'

+import TurboMorph from 'turbo-morph'
+TurboMorph.initialize(Turbo.StreamActions)
```

> [!NOTE]
> **TypeScript users:** `turbo-morph`'s type declarations reference types from `@hotwired/turbo`, which since Turbo 8 ships its types via the community-maintained [`@types/hotwired__turbo`](https://www.npmjs.com/package/@types/hotwired__turbo) package. It isn't a runtime dependency of `turbo-morph`, so if you consume the types you'll want to install it yourself:
>
> ```bash
> yarn add --dev @types/hotwired__turbo
> ```

## Example

```html
<turbo-stream action="morph" targets="body">
  <template>
    <body data-updated="true">
      <h1>This is the new body</h1>
    </body>
  </template>
</turbo-stream>
```

### `children-only` option

[`morphdom` exposes a `childrenOnly` option](https://github.com/patrick-steele-idem/morphdom#morphdomfromnode-tonode-options--node) that can be passed to a morph call.

With Turbo Streams you can apply this option by adding the `[children-only]` attribute to your `<turbo-stream>` element.

```html
<turbo-stream action="morph" targets="body" children-only>
  ...
</turbo-stream>
```

## Usage with Rails

If your application uses `@hotwired/turbo-rails`, you can import `Turbo` from there. You don't need to add `@hotwired/turbo` separately.

```js
// application.js
import { Turbo } from '@hotwired/turbo-rails'

import TurboMorph from 'turbo-morph'
TurboMorph.initialize(Turbo.StreamActions)
```

The [`turbo_power-rails`](https://github.com/marcoroth/turbo_power-rails) gem ships a Rails helper for using `turbo_stream.morph` in your application. Check out the Getting Started section over there.


## Acknowledgments

tubro-morph is [MIT-licensed](LICENSE) open-source software from [Marco Roth](https://github.com/marcoroth).

Turbo is [MIT-licensed](https://github.com/hotwired/turbo/blob/main/MIT-LICENSE) open-source software from [Basecamp](https://basecamp.com/).

morphdom is [MIT-licensed](https://github.com/patrick-steele-idem/morphdom/blob/master/LICENSE) open-source software from [Patrick Steele-Idem](https://github.com/patrick-steele-idem)
