console.log("Hello ,Apna College!");
console.log("This Side ,Dhirendra Jha");
console.log("How's your day goes.");
console.log("First Javascript File.");

// 1st Question >> Create a const object called "product" to store information.....
const product = {
    name: "Parker Jotter Standard CT Ball Pen (Black)",
    price: 270 ,
    rating: 4 ,
    offer: 5 ,
};
console.log(product);

// 2nd Question >> Create a const object called "profile" to store information.....
const profile = {
    name : "Dhirendra Jha" ,
    user_name : "@dhirendrajha" ,
    post : 195,
    followers : 110000000 ,
    following : 2 ,
    isFollow : true ,
    isMessage : true 
};
console.log(profile);
console.log(typeof profile);
console.log(typeof profile["user_name"]);
console.log(typeof profile["post"]);
console.log(typeof profile["isFollw"]);
// 3rd Question >> Write a code which can give grades to a student according to their scores: 

let marks = prompt("Enetr Your Marks(0-100):");

if(marks >= 90 && marks <= 100){
    console.log(marks,"Grade 'A'\nYou got very good marks.\nKeep it up.....");
}else if(marks >= 70 && marks <= 89){
    console.log(marks,"Grade 'B'\nYou got good marks.");
}else if(marks >= 60 && marks <= 69){
    console.log(marks,"Grade 'C'.\nDo Hard Work");
}else if(marks >= 50 && marks <= 59){
    console.log(marks,"Grade 'D'\nDo more and more Hard work.");
}else if(marks >= 40 && marks <= 49){
    console.log(marks,"Grade 'E'\nYou Have to do lots of work on ourself.");
}else if(marks >= 0 && marks <= 39){
    console.log(marks,"Grade 'F'\nFail\nBetter Luck Next Time............");
}else{
    console.log("Give Correct Input......")
}

console.log("According To your score , your marks was ",marks);