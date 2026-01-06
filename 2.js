// Nos reportaron sobre un fraude de estudiantes que estan matriculados
//  (su status debe ser "Matriculado") en carreras que no son ofrecidas en la universidad  a la que pertenecen,
//  Necesitamos generar una lista con los siguientes datos por cada uno de los estudiantes que estan cometiendo el fraude.

// { fullName: "", userId: "", universityName: "", }

const universitiesBD = require("./universities_db.json")
const studentsBD = require("./students_db.json")


function estudiantesMatriculados (){

    let report = {}
    let studentCodeUni = ""
    let carrera = ""
    let studentName = ""
    let idUser = ""
    let uniName = ""

    studentsBD.forEach(student => {
        studentCodeUni = student.universityCode
        carrera = student.career
        studentName = student.firstName + " " + student.lastName
        idUser = student.userId

        universitiesBD.forEach(university => {
            if (studentCodeUni === university.code) {
                university.offeredCareers.forEach(offerCarrer => {
                    uniName = offerCarrer.universityName
                    if (offerCarrer.includes(carrera) && student.status === "Matriculado") {
                        report = { 
                            fullName: studentName, 
                            userId: idUser, 
                            universityName: uniName }
                    }
                });
                
            }
        });
    });

    return report
}

console.log(estudiantesMatriculados ())




