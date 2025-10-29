const students = [
  {
    id: 1,
    name: "Tom",
    age: 18,
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
  },
  {
    id: 2,
    name: "Anna",
    age: 20,
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
  },
  {
    id: 3,
    name: "Bob",
    age: 19,
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
  },
  {
    id: 4,
    name: "Lisa",
    age: 22,
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
  },
  {
    id: 5,
    name: "John",
    age: 21,
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
  },
  {
    id: 6,
    name: "Mila",
    age: 23,
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
  },
  {
    id: 7,
    name: "Alex",
    age: 19,
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
  },
  {
    id: 8,
    name: "Kate",
    age: 20,
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
  },
  {
    id: 9,
    name: "Nick",
    age: 18,
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
  },
  {
    id: 10,
    name: "Sara",
    age: 21,
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
  }
];

const studentList = document.querySelector('.student-list');

studentList.innerHTML = students.map(student => `
  <div class="student-card student">
    <div class="student__status ${student.isGraduated
    ? 'student__status--isGraduated'
    : 'student__status--notGraduated'}"></div>
    <div class="student__name">${student.name}</div>
    <div class="student__age">Возраст: ${student.age}</div>
    <div class="student__city">Город: ${student.city}</div>
    <div class="student__grades">Оценки: ${student.grades.join(', ')}</div>
    <div class="student__hobbies">
      <span>Хобби:</span>
      <ul>
        ${student.hobbies.length
    ? student.hobbies.map(hobby => `<li>${hobby}</li>`).join('')
    : '<li>Нет хобби</li>'}
      </ul>
    </div>
  </div>
`).join('');


console.log(students.map((item) => item.name))

const youngStudents = students.filter(student => student.age < 19).map(student => ({ name: student.name, age: student.age }));
console.log(youngStudents);


const studentsGrades = students.map(({ id, name, ...rest }) => {
  const valueGrades = rest.grades.reduce((prev, curr) => prev + curr, 0) / rest.grades.length;
  return {
    id,
    name,
    grade: valueGrades.toFixed(2),
  };
});

console.log(studentsGrades);

const oldestStudent = students.reduce((prev, curr) => {
  if (prev.age > curr.age) {
    return prev; 
  } else {
    return curr;
  }
});


const youngerStudent = students.reduce((prev, curr) => {
  if (prev.age < curr.age) {
    return prev;
  } else {
    return curr;
  }
});

console.log("Самый старший:", oldestStudent.name, oldestStudent.age);
console.log("Самый младший:", youngerStudent.name, youngerStudent.age);
console.log("Разница в возрасте:", oldestStudent.age - youngerStudent.age);
const graduatedStudents = students.filter(item => item.isGraduated === true)

console.log("Количество выпускников:", graduatedStudents.length)


const bestStudent = students.reduce((prev, curr) => {
  const prevValue = prev.grades.reduce((a, b) => a + b) / prev.grades.length;
  const currValue = curr.grades.reduce((a, b) => a + b) / curr.grades.length;

  if (currValue > prevValue) {
    return curr;
  } else {
    return prev;
  }
});


console.log("Лучший студент:", bestStudent.name);

if (bestStudent.hobbies.length > 0) {
  console.log("Его/ЕЕ хобби:", bestStudent.hobbies);
} else {
  console.log(`У студента ${bestStudent.name} нет хобби`);
}


console.log(students.reverse())



const input = document.querySelector('.student-search input');
const button = document.querySelector('.student-search button');

button.addEventListener('click', () => {
  const value = input.value.trim().toLowerCase(); 
  const index = students.findIndex(student => student.name.toLowerCase() === value);

  if (index !== -1) {
    alert(`Индекс найденного студента: ${index}`);
  } else {
    alert("Пользователь не найден");
  }
});

class Student {
  constructor(id, name, age, city, grades, hobbies, isGraduated) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.city = city;
    this.grades = grades;
    this.hobbies = hobbies;
    this.isGraduated = isGraduated;
  }

  getAverageGrade() {
    return (
      this.grades.reduce((prev, curr) => prev + curr, 0) / this.grades.length
    ).toFixed(2);
  }

  getStatusClass() {
    return this.isGraduated
      ? "student__status--isGraduated"
      : "";
  }
}