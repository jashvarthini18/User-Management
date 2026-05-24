import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({

selector:'app-home',
templateUrl:'./home.component.html'

})

export class HomeComponent
implements OnInit{

records:any=[];

user:any;

loading=true;

constructor(
private userService:UserService
){}

ngOnInit(){

this.user=JSON.parse(
localStorage.getItem('user')||''
)

this.userService
.getRecords()
.subscribe((res:any)=>{

this.records=res;

this.loading=false;

})

}

}