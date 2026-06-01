import { LightningElement, api, wire } from 'lwc';
import pubsub from 'c/pubSub';
import { CurrentPageReference} from 'lightning/navigation';
import showToast from 'c/toastMessage';
import getUserDetails from '@salesforce/apex/OrderHandler.getUserDetails';
import updateUserDetails from '@salesforce/apex/OrderHandler.updateUserDetails';

// const names = ['John','Jack','Paul','Mary','Jane'];
// const colors = ['Red','Green','Blue','Yellow','Black'];
// const salary = 24898.4785;
// var name1 = 'scott';
// var sport = 'cricket';
// var salary1 = 25000.4785;
// let player = 'virat kohli';
// let ott;
// let salary2 = 35999.4785;


export default class SecondLwc extends LightningElement {

    wiredUserData;
    @wire(getUserDetails)
    wiredUser({ error, data }) {
        this.wiredUserData = data;
        if (data) {
            this.firstName = data.FirstName;
            this.lastName = data.LastName;
            this.email = data.Email;
            this.phone = data.Phone;
            console.log('First Name => ',this.firstName);
            console.log('Last Name => ',this.lastName);
            console.log('Email => ',this.email);
            console.log('Phone => ',this.phone);
        }
        if (error) {
            console.log('Error => ',JSON.stringify(error));
            console.log('Error <=>', error.body.message, 'error');
        }
    }

    handleUpdate(){
        updateUserDetails({
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            phone: this.phone
        }).then(result => {
            console.log('Result => ',result);
            this.firstName = result.FirstName;
            this.lastName = result.LastName;
            this.email = result.Email;
            this.phone = result.Phone;
            showToast.showToastSuccess(this, 'Success', 'User Details Updated Successfully');
        }).catch(error => {
            console.log('Error => ',error);
            showToast.showToastError(this, 'Error', 'User Details Update Failed');
        });
    }

    showEditFirstName = false;
    firstName;
    handleChangeFirstName(event){
        this.firstName = event.target.value;
        console.log('First Name => '+this.firstName);
    }
    handleEditFirstName(){
        this.showEditFirstName = true;
    }
    handleSaveFirstName(){
        this.showEditFirstName = false;
        if(!this.firstName){
            showToast.showToastError(this, 'Error', 'Cannot Save Empty First Name');
            return;
        }
        this.handleUpdate();
    }

    showEditLastName = false;
    lastName;
    handleChangeLastName(event){
        this.lastName = event.target.value;
        console.log('Last Name => '+this.lastName);
    }
    handleEditLastName(){
        this.showEditLastName = true;
    }
    handleSaveLastName(){
        this.showEditLastName = false;
        if(!this.lastName){
            showToast.showToastError(this, 'Error', 'Cannot Save Empty Last Name');
            return;
        }
        this.handleUpdate();
    }

    showEditEmail = false;
    email;
    handleChangeEmail(event){
        this.email = event.target.value;
        console.log('Email => '+this.email);
    }
    handleEditEmail(){
        this.showEditEmail = true;
    }
    handleSaveEmail(){
        this.showEditEmail = false;
        if(!this.email){
            showToast.showToastError(this, 'Error', 'Cannot Save Empty Email Address');
            return;
        }
        this.handleUpdate();
    }

    showEditPhone = false;
    phone;
    handleChangePhone(event){
        this.phone = event.target.value;
        console.log('Phone => '+this.phone);
    }
    handleEditPhone(){
        this.showEditPhone = true;
    }
    handleSavePhone(){
        this.showEditPhone = false;
        if(!this.phone){
            showToast.showToastError(this, 'Error', 'Cannot Save Empty Phone Number');
            return;
        }
        this.handleUpdate();
    }

    // @wire(CurrentPageReference) pageRefer;
    // // name;
    // // pi;
    // // budget;
    // // salary;
    // // isActive;
    // // date2 = '20-12-2020';
    // // time = '10:30';
    // // fruits = ['Apple','Banana','Orange','Mango','Pineapple'];
    // // numbers = [1,2,3,4,5,6,7,8,9];
    // parfirstName;
    // parlastName;
    // @api messageinparent1;
    // @api messageinparent2;

    // childrenFlag = true;
    // child2Parentflag = false;
    // p2pFlag = false;

    // handleChangeFirstName(event){
    //     this.parfirstName = event.target.value;
    // }

    // connectedCallBack(){
    //     console.log('Inside connectedCallBack');
    //     pubsub.registerListener('fullNameFromDemoLwc', this.handleFullNameEvent, this );
    // }
    // handleFullNameEvent(e){
    //     console.log('Inside handleFullNameEvent');
    //     this.parfirstName = e;
    // }
    // //  pubSubComp.register('emailToEmployee', this.handleEmailEvent.bind(this));

    // // handleFirstScreen(){
    // //     this.childrenFlag = false;
    // //     this.child2Parentflag = true;
    // // }
    // // handleSecondScreen(){
    // //     this.childrenFlag = true;
    // //     this.child2Parentflag = false;
    // // }
    // handleClickPreviousButton(){
    //     const read = this.template.querySelectorAll(".inputs");
    //     read.forEach ( e => {
    //         if(e.name == 'firstN'){
    //             this.parfirstName = e.value;
    //         }
    //         if(e.name == 'lastN'){
    //             this.parlastName = e.value;
    //         }
    //     })
    //     console.log('First Name : ',this.parfirstName);
    //     console.log('Last Name : ',this.parlastName);

    //     // this.childrenFlag = false;
    //     // this.child2Parentflag = true;
    // }
    // handleClickAdd(){
    //     this.childrenFlag = true;
    //     this.child2Parentflag = false;
    //     this.p2pFlag = true;
    // }
    // handleClickDelete(){
    //     this.childrenFlag = true;
    //     this.child2Parentflag = false;
    //     this.p2pFlag = false;
    // }
    // handleClick(){
    //     this.childrenFlag = false;
    //     this.child2Parentflag = true;
    //     this.dispatchEvent(new CustomEvent ('commfromc2p',
    // {
    // detail: {
    //     messageOne : 'Hi, Im from Hyderabad',
    //         }
    // }
    //     ))
    // }


    // connectedCallback(){
        
    //     console.log('Im King Ragnar in Connected Callback');
    //     console.log('Name : '+this.name);
    //     console.log('Pi : '+this.pi);
    //     console.log('budget : '+this.budget);
    //     console.log('salary : '+this.salary);
    //     console.log('isActive : '+this.isActive);
    //     console.log('date2 : '+this.date2);
    //     console.log('time : '+this.time);
    //     console.log('fruits : '+this.fruits);
    //     console.log('numbers : '+this.numbers);
    //     console.log('Consttttttttttttttttttt');
    //     console.log('names : '+names);
    //     console.log('colors : '+colors);
    //     console.log('salary : '+salary);
    //     console.log('Varrrrrrrrrrrrrrrrrrrrr');
    //     console.log('names1 : '+name1);
    //     console.log('sports : '+sport);
    //     console.log('salary1 : '+salary1);
    //     console.log('Lettttttttttttttttttttt');
    //     console.log('players : '+player);
    //     console.log('ott : '+ott);
    //     console.log('salary2 : '+salary2);
    //     this.practiceExampleOne();
    //     this.practiceExampleTwo();

    // }
    // constructor(){
    //     super();
    //     console.log('Im King Ragnar in contructor');
    //     console.log('Consttttttttttttttttttt');
    //     console.log('names : '+names);
    //     console.log('colors : '+colors);
    //     console.log('salary : '+salary);
    //     console.log('Varrrrrrrrrrrrrrrrrrrrr');
    //     console.log('names1 : '+name1);
    //     console.log('sports : '+sport);
    //     console.log('salary1 : '+salary1);
    //     console.log('Lettttttttttttttttttttt');
    //     console.log('players : '+player);
    //     console.log('ott : '+ott);
    //     console.log('salary2 : '+salary2);
    // }
    // renderedCallback(){
    //     console.log('Im King Ragnar in renderedCallback');
    //     console.log('Consttttttttttttttttttt');
    //     console.log('names : '+names);
    //     console.log('colors : '+colors);
    //     console.log('salary : '+salary);
    //     console.log('Varrrrrrrrrrrrrrrrrrrrr');
    //     console.log('names1 : '+name1);
    //     console.log('sports : '+sport);
    //     console.log('salary1 : '+salary1);
    //     console.log('Lettttttttttttttttttttt');
    //     console.log('players : '+player);
    //     console.log('ott : '+ott);
    //     console.log('salary2 : '+salary2);
    // }

    // practiceExampleOne(){
    //     console.log('Practice Example One');
    //     const name = 'Boori';
    //     const pi = 3.14;
    //     const budget = 195799;
    //     var salary = 115499.142586;
    //     var isActive = false;
    //     let date2 = '02-03-2025';
    //     let time = '02:30 PM';
    //     if(pi == 3.14){
    //         console.log('Name : '+name);
    //         console.log('Pi : '+pi);
    //         console.log('budget : '+budget);
    //         console.log('salary : '+salary);
    //         console.log('isActive : '+isActive);
    //         console.log('date2 : '+date2);
    //         console.log('time : '+time);

    //     }

       
    // }

    // practiceExampleTwo(){
    //     console.log('Practice Example Two');
    //     var salary = 24999.99;
    //     var isActive;
    //     let date2;
    //     var phone;
    //     let time;
    //     if (phone == null){
    //         if(time == null){
    //             //const company = 'Amazon';
    //             //console.log('Inside If Block Company : '+company);
    //             let time = '10:30';
    //             console.log('Inside If Block Time : '+time);
    //             var phone = '123-456-7890';
    //             console.log('Inside If Block Phone : '+phone);
    //         }
           
    //     }
    //     console.log('Outside If Block Time : '+time);
    //     console.log('Outside if Block Phone : '+phone);
    //     console.log('Salary : '+salary);
    //     console.log('Const Salary : '+this.salary);
    //     console.log('isActive : '+isActive);
    //     console.log('date2 : '+date2);
    //     console.log('time : '+time);
    // }
    
    
}