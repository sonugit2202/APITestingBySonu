//Reverse a string
//Sonu Kumar
//ramuk unoS

const firstName = "Seema Hitanshu Patel";
let reveseString = "";

for(let i = (firstName.length)-1 ; i >=0 ; i--){
    
    reveseString = reveseString+ firstName[i];
    //console.log(reveseString);
}
console.log(reveseString);

//

//reverse function
let name1 = "Sonu Kumar Gupta";
 name1 = name1.split(" ");
 console.log(name1);

 const secondline = name1[1].split('').reverse().join("");
 console.log(secondline);

 name1[1]= secondline;
 console.log(name1.join(' '))




// name1 = name1.split( " ");

//  Name1[0]= Sonu


// const firstNameReversed = name1[1].split('').reverse().join('');
// name1[1] = firstNameReversed;







