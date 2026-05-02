# nan-banana

Organic banana, locally sourced from `NaN`.

```js
const banana = require("nan-banana");

banana();
// "banana"
```

## Why

Because JavaScript can do this:

```js
("b" + "a" + + "a" + "a").toLowerCase();
// "banana"
```

`+"a"` is `NaN`.

`"ba" + NaN + "a"` is `"baNaNa"`.

`.toLowerCase()` completes the harvest.

The expression belongs to JavaScript folklore and was crystallized for many
developers by Gary Bernhardt's
[WAT talk](https://www.destroyallsoftware.com/talks/wat).

## Install

```sh
npm install nan-banana
```

## Usage

CommonJS:

```js
const banana = require("nan-banana");

console.log(banana()); // "banana"
```

ES modules:

```js
import banana from "nan-banana";

console.log(banana()); // "banana"
```

TypeScript:

```ts
import banana = require("nan-banana");

const fruit: "banana" = banana();
```

With `esModuleInterop` or `allowSyntheticDefaultImports`:

```ts
import banana from "nan-banana";

const fruit: "banana" = banana();
```

## API

### `banana()`

Returns the string literal `"banana"`.

No options. No configuration. No ripeness control.

## Properties

- 100% organic JavaScript banana.
- Locally sourced from `NaN`.
- Zero dependencies.
- Zero calories.
- Zero purpose.
- Contains potassium in spirit only.

## Production

Not for production banana generation.

For production bananas, go to Woolworths.

## License

MIT.
