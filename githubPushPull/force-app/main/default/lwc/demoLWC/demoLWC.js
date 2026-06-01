import { LightningElement, api,wire} from 'lwc';
import pubsub from 'c/pubSub';
import { CurrentPageReference} from 'lightning/navigation'; 

export default class DemoLWC extends LightningElement {
    
    @wire(CurrentPageReference) pageRefer;

    parentFlag = true;
    childFlag = false;
    @api message = 'Hello Mars, Im Superman From Krypton';
    firstName;
    lastName;

    child2par;
    handleChildData(evt){
        this.child2par = evt.detail.messageOne;
    }
    // handleFirstScreen(){
    //     this.parentFlag = true;
    //     this.childFlag = false;
    // }
    // handleSecondScreen(){
    //     this.parentFlag = false;
    //     this.childFlag = true;
    // }
     
    handleChangeFirstName(event){
        this.firstName = event.target.value;
    }
    readInputs(){
        const read = this.template.querySelectorAll(".inputs");
        read.forEach ( e => {
            if(e.name == 'firstN'){
                this.firstName = e.value;
            }
            if(e.name == 'lastN'){
                this.lastName = e.value;
            }
        })
        console.log('First Name : ',this.firstName);
        console.log('Last Name : ',this.lastName);
    }

    handleClickForwardButton(event){
        // this.readInputs();
        console.log('inside ^To Child^ Button');

        
        // let firstName = { "firstName": this.parfirstName, "lastName": this.parlastName};
        pubsub.fireEvent(this.pageRefer, 'fullNameFromDemoLwc', this.parfirstName); 
        

        // this.parentFlag = false;
        // this.childFlag = true;
        
    }

    //message = 'Hello, Im Optimus Prime';

    
    
    
    
    
    
    // constructor() {
    //     super();
    //     console.log('Inside Constructor ');
    // }
    // message = 'Hello, Im Optimus Prime';
    // connectedCallback() {
    //     console.log('Inside Connected Callback ');
    //     this.message = 'Component is connected to DOM';
    // }

    // render() {
    //     console.log('Inside Render method ');
    //     return super.render();
    // }

    // renderedCallback() {
    //     console.log('Inside Rendered Callback ');
    // }

    // disconnectedCallback() {
    //     console.log(' Inside Disconnected Callback ');
    // }

    // errorCallback() {
    //     console.log(' Inside Error Callback ');
    // }
}