import{Component}from"react";
import{VerificationComponent}from"./components/VerificationComponent";
import"./ui/Webverificationcode.css";
export default class Webverificationcode extends Component{
	constructor(props){
		super(props);
	}
	// Guarded action execution, shared by both events.
	executeAction(action){
		if(!action)return;
		if(
			action.canExecute&&
			action.isAuthorized&&
			!(action.isExecuting&&action.disabledDuringExecution)
		){
			action.execute();
		}
	}
	// The attribute is written before the action runs, so a microflow triggered by
	// either event reads the current code rather than the previous one.
	writeValue(value){
		if(this.props.value&&this.props.value.status=="available"&&!this.props.value.readOnly){
			this.props.value.setValue(value);
		}
	}
	onChangeAction(value){
		this.writeValue(value);
		this.executeAction(this.props.onChangeAction);
	}
	onEndAction(value){
		this.writeValue(value);
		this.executeAction(this.props.onEndAction);
	}
	render(){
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
