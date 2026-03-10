


const fname = "Sonu Kumar";
let length = fname.length;
console.log(length);
let reverseString ="";

for(let i = length-1; i>=0 ; i--){

    //let char = fname.charAt(i);
    reverseString = reverseString+ fname[i];
    
}
console.log(reverseString);

//






























const reverse = fname.split('').reverse().join('');
console.log("reverse = "+ reverse);

// split and revese firstName only

const split = fname.split(" ");
console.log(split)
const initialFName = split[0];
console.log(initialFName)
const reveseIntialFirstName = initialFName.split('').reverse().join('');
console.log(reveseIntialFirstName +  " "+split[1]);

//split and reverse firstName only (modified method)

const name = "Sonu Kumar Gupta";
const words = name.split( " ");
const firstNameReversed = words[0].split('').reverse().join('');
words[0] = firstNameReversed;
console.log(words.join(" "));


//"  Sonu Kumar  "

let FullName = "  Sonu Kumar  ";

const parts= FullName.split(/(\s+)/);

for(let i = 0 ; i < parts.length; i++){
    if(!parts[i].includes(" ")){
        parts[i] = parts[i].split('').reverse().join('');
    }
}
console.log(parts.join(''));
