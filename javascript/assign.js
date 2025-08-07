/*
const country="India";
console.log(country);

const continent="Asia";
console.log(continent);

var population="1,463.9 millions";
console.log(population);



const isIsland="false";
console.log(isIsland,typeof false);
var language;
console.log(typeof language);

var language="Hindi";
console.log(language,typeof language);
*/

const array = [100,200,300,400];
for(i=0;i<array.length;i++){
    console.log(i);
}

for(let i in array) {
    console.log(i)
}
for(let i of array) {
    console.log(i);
}