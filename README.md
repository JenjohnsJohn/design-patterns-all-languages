# design-patterns-all-languages

Compare the Adapter pattern in Python and JavaScript.

## Run and test

Use a clean checkout. CI runs the same commands.

```sh
python test_adapter.py
node adapter.js
```

## Example

A legacy source reports integer milliseconds. The new interface expects seconds. Changing a shared source would break callers that still expect milliseconds. Wrap it, migrate readers one at a time and retire the wrapper once all sources share a unit. Run `python test_adapter.py` and `node adapter.js` to compare 1250 ms with 1.25 s.

## Limitations

Preview covers Python and JavaScript. Floating point seconds are intended for display, with nonnegative numeric inputs.

[Contribute](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT](LICENSE)
