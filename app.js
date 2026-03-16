const crud = require("./crud");

console.log("All Students");
console.table(crud.getStudents());

crud.addStudent({
id:11,
name:"Sainey",
age:20,
grade:"A",
attendance:93
});

console.log("After Adding Student");
console.table(crud.getStudents());

crud.updateStudent(2,{grade:"A"});

console.log("After Update");
console.table(crud.getStudents());

crud.deleteStudent(7);

console.log("After Delete");
console.table(crud.getStudents());

console.log("Search Grade A");
console.table(crud.findByGrade("A"));