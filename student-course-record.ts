// Task 1
let studentName: string = "Ebubedike";
let studentAge: number = 17;
let hasPaid: boolean = true;

 //type student = {Name: string, Age: Number, hasPaid: Boolean}; 

// Task 2
let studentId: number | string;

// Task 3 Array

const courses: string[] = ["English", "Mathematics", "Physics"];


// Task 4
const longinDetails: [string, number] = ["Ebubedike", 160];

// Task 5
interface Student  {
 id: string | number
 name: string
 age: number
 isActive: boolean
 track: string
 courses: string[]
 score: number | string
 guardianPhone?: string 

}

// Task 6

const studentOne: Student = {
   id: 1,
 name: "Ebubedike",
 age: 17,
 isActive: true,
 track: "good",
 courses: ["English", "Mathematics", "Physics"],
 score: 80,
 guardianPhone: "08061304508"
}
// Task 7

const getStudentSummary = (student: Student): string  =>   {
    return `${student.name} is ${student.age}, has ${student.track} record in ${student.courses.length} with a score of ${student.score}.`
}

// Task 8 Function With Optional Parameter
const formatStudentName = (name: string, title?: string): string => {
    if (title) {
       return '$(title} ${name}';
    }
    return name;
    
}
console.log(formatStudentName("Ebubedike"));

// Task 9 Function With Default Parameter
const enrollMessage = (name: string, course: string, status: string = "enrolled"): string  => {
  return `${name} is ${status} in ${course}`;
}

console.log(enrollMessage("Ebubedike", "Mathematics"));




// Task 10
const printInput = (input: unknown): void => {
  if (typeof input === "string") {
    console.log(input.toUpperCase());
  } else if (typeof input === "number") {
    console.log(input * 2);
  } else {
    console.log("Invalid input");
  }
}

// Task 11
let rawResponse: any;

rawResponse = "Hello world";
console.log(rawResponse);

rawResponse = 42;
console.log(rawResponse);

rawResponse = { name: "Ebubedike" };
console.log(rawResponse);

// Task 12
console.log(getStudentSummary(studentOne));
console.log(formatStudentName("Ebubedike"));
console.log(formatStudentName("Ebubedike", "Mr"));
console.log(enrollMessage("Ebubedike", "Mathematics"));
printInput("hello");
printInput(10);
printInput(true);
