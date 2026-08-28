## Webverificationcode

Web widget for entering a one-time verification code, wrapping
[react-input-verification-code](https://github.com/ugogo/react-input-verification-code).

It renders one box per digit, moves focus automatically as the user types, and writes the
combined code back to a string attribute. Separate actions fire while the code is being
entered and when the last digit completes it, so verification can run without a submit
button.

## Features

- One input box per digit, with automatic focus advance and backspace handling
- Digit count driven by an attribute, so it can vary per record
- Separate **On change** and **On end** actions
- Attribute written before either action runs
- Styling driven by CSS custom properties

## Requirements

Studio Pro **11.12** or higher.

Version `2.0.0` is built against Mendix Pluggable Widgets Tools 11.12 (React 19). The widget
id is unchanged from `1.x`, so it is a drop-in replacement — no page changes are needed. Stay
on `0.x` for Studio Pro 9 or 10.

## Usage

Download one of the
[releases](https://github.com/Entidad/mendix-react-web-verification-code/releases) or build
from source as follows

```
git clone https://github.com/Entidad/mendix-react-web-verification-code.git
cd ./mendix-react-web-verification-code
npm install
npm run build
```

Deploy `entidad.io.Webverificationcode.mpk` to `$PROJ/widgets`, then run
`Synchronize App Directory` in Studio Pro (`F4`, or `Menu / App / Synchronize App Directory`).

The widget needs an entity context, so place it inside a **Data view** or a **List view** row.

- Your entity needs a **String** attribute for the code and an **Integer** attribute for the
  number of digits.
- Set the length attribute before the widget renders — an empty or zero length renders
  nothing at all.

### Properties

| Property | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | String attribute | yes | Receives the code as it is typed. |
| `length` | Integer attribute | yes | Number of digit boxes. |
| `onChangeAction` | Action | no | Runs on each digit *before* the last one. |
| `onEndAction` | Action | no | Runs when the last digit completes the code. |

The widget declares the standard **Editability** property, and picks up **Name**,
**Class**, **Style** and **Tab index** from the Common tab. It does **not** declare
**Visibility** — wrap it in a container if you need to show or hide it conditionally.

### Behaviour

**`onChangeAction` and `onEndAction` are mutually exclusive per keystroke.** With a `length`
of 5, entering five digits fires `onChangeAction` four times and `onEndAction` once —
`onChangeAction` does **not** fire on the digit that completes the code. Put the verification
call on `onEndAction`.

**The attribute is written before either action runs**, so a microflow triggered by either
event reads the code just entered rather than the previous one. The write is skipped if the
attribute is read-only.

**An empty or non-positive `length` renders nothing.** The widget returns `null` rather than
an empty box row, so a data view that has not yet loaded its length attribute shows no
partial UI.

**Only digits can be entered.** See Known limitations.

### Styling

The underlying library is styled through CSS custom properties. Set a class on the widget and
target it from your theme:

```css
.custom-styles {
  --ReactInputVerificationCode-itemWidth: 2.5rem;
  --ReactInputVerificationCode-itemHeight: 3.5rem;
}

.custom-styles .ReactInputVerificationCode__item {
  position: relative;
  color: #262626;
  font-weight: 500;
}

.custom-styles .ReactInputVerificationCode__item,
.custom-styles .ReactInputVerificationCode__item.is-active {
  box-shadow: none;
}

.custom-styles .ReactInputVerificationCode__item:after {
  content: "";
  display: block;
  position: absolute;
  left: 0;
  bottom: 0;
  right: 0;
  height: 2px;
  background-color: #ebebeb;
  transition: background-color 0.2s ease-out;
}

.custom-styles .ReactInputVerificationCode__item.is-active:after {
  background-color: #046cde;
}
```

## Known limitations

**The code can only contain digits.** `react-input-verification-code` rejects any key that is
not numeric and validates pasted input against `^[0-9]{length}$`:

```js
if (Number.isNaN(+key)) return;
var isCodeRegex = new RegExp("^[0-9]{" + length + "}$");
```

The widget already passes `type="text"`, but that does not lift the restriction — the guard is
in the library's key handler. Allowing alphanumeric codes means removing those two checks,
which requires either forking the library or applying a patch with
[patch-package](https://www.npmjs.com/package/patch-package).

Editing `node_modules` by hand does **not** survive `npm install`, so it is not a workable fix
on its own — a hand edit will silently disappear on the next clean install and the restriction
will come back.

## Issues, suggestions and feature requests

[GitHub](https://github.com/Entidad/mendix-react-web-verification-code/issues)

## Development and contribution

Requires Node **22.x** — Mendix Pluggable Widgets Tools 11.12 enforces `>=22.18.0 <23`, and
will refuse to build on Node 24 even though Studio Pro itself ships it.

1. `npm install`
2. `npm run build` to build once, or `npm start` to watch for changes. On every change:
    - the widget is bundled;
    - the bundle is written to `dist/` in the root of the project;
    - the bundle is copied into the `deployment` and `widgets` folders of the Mendix test
      project at `config.projectPath` in `package.json`. That path is currently `./test/`,
      which is **not** in this repository — point it at a local app, or copy the `.mpk` by
      hand.

### styled-components prop filtering

`react-input-verification-code` was written for styled-components 5, which filtered unknown
props out of the DOM automatically. Version 6 — required for React 19 — removed that, so the
library's custom props (`itemsCount`, `activeIndex`, `dataCy`) reach the DOM and React logs an
unknown-attribute error for each.

`VerificationComponent` therefore wraps the input in a `StyleSheetManager` that validates
props with `@emotion/is-prop-valid`, filtering host elements only. **Do not remove that
wrapper** while the library remains on its v5-era styling, and prefer leaving the check
generic rather than replacing it with a list of known prop names — the list grows silently
with each library release.

Contributions welcome.

## References

* [react-input-verification-code](https://github.com/ugogo/react-input-verification-code)
* [Pluggable widget property types](https://docs.mendix.com/apidocs-mxsdk/apidocs/pluggable-widgets-property-types/)
* [Mendix web styling reference](https://docs.mendix.com/refguide/web-styling-refguide/)
