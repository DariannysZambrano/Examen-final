// Necesitamos crear una funcion que nos permita identificar si un estudiante aprobo una materia,
//  para esto la funcion debe recibir el nombre completo del estudiante y el nombre de la materia como parametros,
//   debe retornar "true" si aprobo la materia o "false" si la reprobo. 
// Nota: Cada estudiante tiene varias calificaciones en cada materia,
//    para determinar si paso la materia, el promedio de las calificaciones debe ser superior a 3.

const studentsBD = require("./students_db.json")
const gradesBD = require("./grades_db.json")


function studentReport(studentName, subject){


    let studentId = ""
    studentsBD.forEach(student => {
        fullName = student.firstName + " " + student.lastName
        if (fullName === studentName) {
            studentId = student.userId
        }
    });

     let suma = 0;
     let count = 0;
     gradesBD.forEach(grade => {
        if (studentId === grade.userId && grade.subject === subject) {
            suma = suma + grade.grade
            count = count + 1          
        }
    })
       let promedio = suma / count  
    
    let resultado = false
    if (promedio >= 3.0) {
        resultado = true
    }

     return resultado

}

console.log(studentReport("Helena Correa", "Logística"))
