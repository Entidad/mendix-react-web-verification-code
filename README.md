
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
export const VerificationComponentRed={
        container:{},
        root:{flex:1,padding:20},
        codeFieldRoot:{marginTop:20},
        cell:{
                width:40,
                height:40,
                lineHeight:38,
                fontSize:24,
                borderWidth:2,
                borderColor:"#FF8888",
                backgroundColor:"#880000",
                color:"#FF8888",
                textAlign:"center",
        },
        focusCell:{
                borderColor:"#000",
        },
};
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
