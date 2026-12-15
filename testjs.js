let name = "aomsin"; // string
let plus = "hello"
let age = 23; // int
let st = true; // boolean

const pi = 3.1415; // สำหรับไม่มีการเปลี่ยนแปลงค่า

/*
let สำหรับตัวแปรที่เปลี่ยนค่าได้
const สำหรับตัวแปรที่ไม่ต้องการให้ค่าเปลี่ยน
*/

console.log("name:", name);
console.log("age: ",age);
console.log("super_name: ", plus + name); // การต่อ string

let A = 10;
let B = 21;
//let sum = A > B; // sum จะมีค่าเป็น true หรือ false
if(A > B){
    console.log("x is equal to y");

}else{
    console.log("x is less than y");
}

let score = 85;

if(score >=90){
    console.log("Grade A");
}else if(score >= 80){
    console.log("Grade B");
}else if(score >= 70){
    console.log("Grade C");
}else if(score >= 60){
    console.log("Grade D");
}else{
    console.log("Grade F");
}