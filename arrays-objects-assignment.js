// Academy: TechyJaunt Academy (Frontend Development)
// Week 7: Arrays and Objects Assignment
// Student: Osarietinmen Odobo
// Instructor: Stanley Okeke

// ===============================================
// QUESTION 1: Create Student Objects
// ===============================================
// Create an array of 7 students. Each student has:
// id (number), name (string), age (number), grades (array of numbers).

const students = [
    { id: 1, name: "Cole Palmer", age: 20, grades: [85, 92, 78] },
    { id: 2, name: "Liam Delap", age: 22, grades: [70, 65, 80] },
    { id: 3, name: "Willian Estevao", age: 18, grades: [95, 88, 91] },
    { id: 4, name: "Tosin Adarabioyo", age: 28, grades: [50, 55, 60] }, // Average < 60 to test filtering from question 3
    { id: 5, name: "Moises Caicedo", age: 23, grades: [82, 79, 85] },
    { id: 6, name: "Nicolas Jackson", age: 24, grades: [] }, // No grades case to test average calculation in question 2
    { id: 7, name: "Joao Pedro", age: 23, grades: [89, 94, 90] },
];

console.log("Students:", students);

// ===============================================
// QUESTION 2: Calculate Averages
// ===============================================
// Function to calculate average of grades.
// - If grades array is empty, return 0.
// - Round result to 2 decimal places.

function calculateAverage(grades) {
    if (grades.length === 0) return 0; // Handle no grades scenerio
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    const avg = sum / grades.length;
    return Number(avg.toFixed(2)); // round to 2 decimal places
}

// Use map() to add an 'average' property to each student
const studentsWithAverage = students.map((student) => ({
    ...student,
    average: calculateAverage(student.grades),
}));

console.log("Students with averages:", studentsWithAverage);

// ===============================================
// QUESTION 3: Filter Passing Students
// ===============================================
// Function to return only students with average >= 60
// Uses filter() method

function getPassingStudents(students) {
    return students.filter((student) => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);
console.log("Passing students:", passing);

// ===============================================
// QUESTION 4: Calculate Class Average
// ===============================================
// Function to calculate average of ALL student averages
// Uses reduce() method
// Rounds to 2 decimal places

function calculateClassAverage(students) {
    const total = students.reduce((acc, student) => acc + student.average, 0);
    const classAvg = total / students.length;
    return Number(classAvg.toFixed(2));
}

const classAvg = calculateClassAverage(studentsWithAverage);
console.log("Class average:", classAvg);

// ===============================================
// QUESTION 5: Find Student by ID
// ===============================================
// Function to find student by id
// Uses find() method
// Returns null if not found

function findStudentById(students, id) {
    const student = students.find((student) => student.id === id);
    return student || null;
}

const studentFound = findStudentById(studentsWithAverage, 3);
console.log("Student with ID 3:", studentFound);

const studentNotFound = findStudentById(studentsWithAverage, 10);
console.log("Student with ID 10:", studentNotFound); // should return null
