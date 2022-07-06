
## WebVerificationCode
Mendix React Web Verification Code Widget

## Features
Fill verification code widget in some verification process

## Usage
Download widget, place in dataview, set up relevant attributes.

### Attributes

* `length` (mandatory): Number of verification digits to display
* `value` (mandatory): Current value filled in by user

### Events

* `onChangeAction` (optional): Triggered on user input
* `onEndAction` (optional): Triggered on final user input

### Sample Styling

```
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

## Caveats
For now, until the relevant library used is forked, perform the following modifications in order to facilitate non-numeric input:

```
./node_modules/react-input-verification-code/dist/index.modern.js and
./node_modules/react-input-verification-code/dist/index.js:

...
//if (Number.isNaN(+key)) return;
...
```

## Demo project
./test

## Issues, suggestions and feature requests
[GitHub](https://github.com/Entidad/mendix-react-web-verification-code/issues)

## Development and contribution

1. Install NPM package dependencies by using: `npm install`. If you use NPM v7.x.x, which can be checked by executing `npm -v`, execute: `npm install --legacy-peer-deps`.
2. `npm i react-input-verification-code`
3. Run `npm start` to watch for code changes. On every change:
    - the widget will be bundled;
    - the bundle will be included in a `dist` folder in the root directory of the project;
    - the bundle will be included in the `deployment` and `widgets` folder of the Mendix test project.

Contributions welcome

## References

* [https://github.com/ugogo/react-input-verification-code](https://github.com/ugogo/react-input-verification-code)
* [https://docs.mendix.com/howto/extensibility/create-a-pluggable-widget-two/](https://docs.mendix.com/howto/extensibility/create-a-pluggable-widget-two/)
* [https://docs.mendix.com/howto7/widget-development/use-xml-widget/](https://docs.mendix.com/howto7/widget-development/use-xml-widget/)
* [https://docs.mendix.com/apidocs-mxsdk/apidocs/pluggable-widgets-property-types/#editability](https://docs.mendix.com/apidocs-mxsdk/apidocs/pluggable-widgets-property-types/#editability)
* [https://docs.mendix.com/refguide/web-styling-refguide/](https://docs.mendix.com/refguide/web-styling-refguide/)
