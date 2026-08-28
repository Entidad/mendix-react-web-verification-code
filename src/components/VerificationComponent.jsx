import{Component}from"react";
import ReactInputVerificationCode from"react-input-verification-code";
import{StyleSheetManager}from"styled-components";
import isPropValid from"@emotion/is-prop-valid";

// styled-components 6 removed the automatic filtering of unknown props on host elements.
// react-input-verification-code was written against v5 and feeds custom props --
// itemsCount, activeIndex, dataCy -- into styled.div/styled.input, so under v6 they reach
// the DOM and React logs an unknown-attribute error for each.
// Validated against the known HTML attribute set rather than a hand-maintained list, so a
// prop added by a future version of the library is filtered too. Only host elements are
// filtered; composite components still receive every prop.
function shouldForwardProp(prop,elementToBeCreated){
	return typeof elementToBeCreated==="string"?isPropValid(prop):true;
}
export class VerificationComponent extends Component{
	constructor(props){
		super(props);
		this.state={
			value:this.props.value
		};
	}
	componentDidMount(){
	}
	componentDidUpdate(prvprops){
		if(prvprops.value!=this.props.value){
			this.setState({value:this.props.value});
		}
	}
	componentWillUnmount(){
	}
	onChangeText(value){
		this.setState({value:value},()=>{
			if(value.length<this.props.length){
				this.props.onChangeAction(value);
			}else{
				this.props.onEndAction(value);
			}
		});
	}
	errorMessage(message){
		return(
			<div className="alert alert-danger">
				{message}
			</div>
		);
	}
	render(){
		return(
			!isNaN(this.props.length)&&this.props.length>0?
			(

				<StyleSheetManager shouldForwardProp={shouldForwardProp}>
				<ReactInputVerificationCode
					autoFocus={true}
					length={this.props.length}
					onChange={(value)=>{
						this.onChangeText(value);
					}}
					onCompleted={(value)=>{
					}}
					placeholder={""}
					value={this.state.value}
					type={"text"}
					passwordMask={"•"}
				/>
				</StyleSheetManager>
			):(
				this.errorMessage("Some error")
			)
		);

	}
}
