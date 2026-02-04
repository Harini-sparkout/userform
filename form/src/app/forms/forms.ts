import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-Forms',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule, CommonModule],
  templateUrl: './forms.html'
})
export class Forms {
     submitted = false;
      successMessage = '';
     errorMessage='';
     userDetails = new FormGroup({
      name: new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(10)]),
      age: new FormControl('',[Validators.required,Validators.min(18),Validators.max(60)]),
      gender: new FormControl('',[Validators.required])

     });
     constructor(private http: HttpClient){}
     submit(){
      this.submitted = true;
      this.successMessage='';
      this.errorMessage='';
       if(this.userDetails.valid){
        this.http.post('http://localhost:3001/api/users',this.userDetails.value)
        .subscribe({
          next:(res: any)=> {
            console.log('response from backend:', res);
            this.successMessage = res.message;
            this.userDetails.reset();
            this.submitted= false;
          },
          error: err =>{
            console.error('error saving data',err);
            this.errorMessage =' somethig went wrong please try again';
          }
        });
       }
         else{
          this.userDetails.markAllAsTouched();
       }
     }
}
