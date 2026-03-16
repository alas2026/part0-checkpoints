const students = require("./data");

// CREATE
function addStudent(student){
students.push(student);
}

// READ
function getStudents(){
return students;
}

// UPDATE
function updateStudent(id,newData){
const student = students.find(s=>s.id===id);
if(student){
Object.assign(student,newData);
}
}

// DELETE
function deleteStudent(id){
const index = students.findIndex(s=>s.id===id);
if(index !== -1){
students.splice(index,1);
}
}

// SEARCH
function findByName(name){
return students.filter(s=>s.name===name);
}

function findByGrade(grade){
return students.filter(s=>s.grade===grade);
}

module.exports = {
addStudent,
getStudents,
updateStudent,
deleteStudent,
findByName,
findByGrade
};