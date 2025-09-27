// Voting Eligibility Checker 



  function voting ()

 
{
      let name=prompt("Enter Your Name : ");
      age = prompt ("Enter Your Age : ");
      
      console.log("Your Name :",name);
      console.log("Your Age : ",age);


      if(age>=18){
                  alert("Hello, " + name + " You are eligible to vote .");
                  console.log("Hello, " + name + " You are eligible to vote ."); 
                 
                }
        
    else {
        
    
         alert("Sorry , "+ name +" You are not eligible to vote .");
         console.log("Sorry , "+ name +" You are not eligible to vote .");
    }


}


voting();


// repeating the function


let repeat=confirm("Do you want to check again ? ");

if(repeat==true)
       voting();
else 
    alert("Goodbye!"); 

