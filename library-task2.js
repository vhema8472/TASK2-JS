//get values

let username =  prompt("Enter your username : ","library");
let password = prompt ("Enter your password : ","book123");

console.log("Username : ",username);
console.log("Password : ",password);

// conditions


if(username === "library" && password === "book123")
{  
    let book = confirm("Do you want to borrow a book ? ")
    if(book)
    {
       let booking = prompt("Book category :\n 1 = Fiction ;\n 2= Science  ;\n3 =  History  ;\n book number : ");
       
       
       switch(booking)
            { 
                case "1" :

                        alert("You selected Fiction .");
                        console.log("You selected Fiction .");
                        break;
                case "2" :

                        alert("You selected Science .");
                        console.log("You selected Science .");
                        break;

                case "3" :

                        alert("You selected History .");
                        console.log("You selected History .");
                        break;
                
                default :

                        alert("Invalid category ");
                        console.log("Invalid category ");
                        break;

            }

    }

    else{
        alert("Maybe next time ! Goodbye !");
        console.log("Maybe next time ! Goodbye !");
    }
}
else{

    alert("Invalid login ! ");
    console.log("Invalid login !")

}

