import { Component, createElement } from "react";

import { HelloWorldSample } from "./components/HelloWorldSample";
import "./ui/Webverificationcode.css";

export default class Webverificationcode extends Component {
    render() {
        return <HelloWorldSample sampleText={this.props.sampleText} />;
    }
}
