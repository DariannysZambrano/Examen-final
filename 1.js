// 1.Necesitamos encontrar todos los estudiantes de Mosquera que estudien en la Universidad Nacional.

const universitiesBD = require("./universities_db.json")
const studentsBD = require("./students_db.json")


function findStudent(){

    let idUniversities = ""
    universitiesBD.forEach(university => {
        if (university.universityName === "Universidad Nacional") {
            idUniversities = university.code
        }
    });

    let fullName = []
    studentsBD.forEach(student => {
        if(student.universityCode === idUniversities && student.originCity === "Mosquera"){
            fullName.push(student.firstName + " " + student.lastName)
        }
    });

    return fullName
}

console.log(findStudent());