import{Component,createElement}from"react";
//import{HelloWorldSample}from"./components/HelloWorldSample";
import{VerificationComponent}from"./components/VerificationComponent";
import"./ui/Webverificationcode.css";
export default class Webverificationcode extends Component{
	constructor(props){
		super(props);
	}
	onChangeAction(value){
		if(this.props.value&&this.props.value.status=="available")this.props.value.setValue(value);
		if(
			this.props.onChangeAction
		){
			if(
				this.props.onChangeAction.canExecute&&
				this.props.onChangeAction.isAuthorized&&
				!(
					this.props.onChangeAction.isExecuting&&
					this.props.onChangeAction.disabledDuringExecution
				)
			){
				this.props.onChangeAction.execute();
			}
		}
	}
	onEndAction(value){
		if(this.props.value&&this.props.value.status=="available")this.props.value.setValue(value);
		if(
			this.props.onEndAction
		){
			if(
				this.props.onEndAction.canExecute&&
				this.props.onEndAction.isAuthorized&&
				!(
					this.props.onEndAction.isExecuting&&
					this.props.onEndAction.disabledDuringExecution
				)
			){
				this.props.onEndAction.execute();
			}
		}
	}
	render(){
		const style=this.props.style;
		const value=this.props.value.value||"";
		const length=this.props.length.value?this.props.length.value.toNumber():0;
		return(
			length>0?
			(
				<div className={this.props.class}>
					<VerificationComponent
						value={value}
						length={length}
						style={this.props.style}
						onChangeAction={(value)=>{this.onChangeAction(value);}}
						onEndAction={(value)=>{this.onEndAction(value);}}
					/>
				</div>
			):(
				null
			)
		);

	}
}
