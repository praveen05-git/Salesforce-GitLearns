import { LightningElement } from 'lwc';

export default class GitOneCOmp extends LightningElement {

    name;

    handleChange(e){
        this.name = e.target.value;
        console.log('Name : ', this.name);
    }

    handleClick(e){
        console.log('Submitted Name:', this.name);
    }
}