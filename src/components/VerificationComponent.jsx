import{Component,createElement}from"react";
import ReactInputVerificationCode from"react-input-verification-code";
export class VerificationComponent extends Component{
	constructor(props){
		super(props);
		this.state={
			value:this.props.value
		};
		/*
			const ref = useBlurOnFulfill({cellCount: CELL_COUNT});
	const CELL_COUNT = 5;
	const[value,setValue]=useState("");
	const ref=useBlurOnFulfill({value,cellCount:CELL_COUNT});
	const[props,getCellOnLayoutHandler]=useClearByFocusCell({value,setValue,});
		*/

	}
	componentDidMount(){
	}
	componentDidUpdate(prvprops,prvstate){
		//console.error("componentDidUpdate(prvprops,prvstate):beg");
		if(
			//prvprops.value&&
			//this.props.value&&
			prvprops.value!=this.props.value
		){
			//console.error("componentDidUpdate(prvprops,prvstate):0");
			this.setState({value:this.props.value});
		}else{
			//console.error("componentDidUpdate(prvprops,prvstate):1");
		}
		//console.error("componentDidUpdate(prvprops,prvstate):end");
	}
	componentWillUnmount(){
	}
	onChangeText(value){
		//console.error("onChangeText");
		//console.error("value");
		//console.error(value);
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
		/*
		return(
			<div
				className="widget-hello-world"
			>
					Test
			</div>
		)
		*/
		return(
			!isNaN(this.props.length)&&this.props.length>0?
			(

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
					passwordMask={"•"}k
				/>
			):(
				this.errorMessage("Some error")
			)
		);

	}
}
