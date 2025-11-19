**Question**: What is the use of the keyof keyword in TypeScript? Provide an example.

**Answer**: Typescript এ keyof কিওয়ার্ড ব্যবহার করে কোনো object type এর সব key এর union type বের করা যায়। অর্থাৎ, keyof কিওয়ার্ড object এর property name গুলোকে type হিসেবে ব্যবহারের সুযোগ করে দেয়। নিচে উদাহরন দেওয়া হলো-

interface Book { title: string; author: string; pages: number; }
type BookKeys = keyof Book;
let key: BookKeys; 
key = "title";
key = "author"; 
const myBook: Book = { title: "1984", author: "George Orwell", pages: 328 }; 
const property: BookKeys = "pages"; 
console.log(myBook[property]);



**Question**: Provide an example of using union and intersection types in TypeScript.

**Answer**: Union type ব্যবহার করা হয় যখন একটি ভেরিয়েবল একাধিক type হতে পারে। নিচে উদাহরন দেওয়া হলো-

let id: string | number;

id = 101;
id = "A101";

অন্যদিকে, Intersection type ব্যবহার করা হয় যখন একটি ভেরিয়েবলে একাধিক type-এর properties একসাথে রাখার প্রয়োজন হয়। নিচে উদাহরন দেওয়া হলো-

interface Person { name: string; age: number; }

interface Employee { employeeId: number; role: string; }

type EmployeeProfile = Person & Employee;

const emp: EmployeeProfile = {
    name: "Shamin",
    age: 25,
    employeeId: 101,
    role: "Developer"
};

console.log(emp.name);      
console.log(emp.employeeId); 

