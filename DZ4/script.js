const array = [1, 2, 3, 4, 5]

array.unshift('Начало') // Добавил элемент в начало
array.push('Конец') // Добавил элемент в конец

array.pop() // Удалил элемент в конце
array.shift() // Удалил элемент в начале

console.log(array.includes(5)) // Проверил на наличие элмента со значением 5, получаем булиан true/false
console.log(array.join()) // привел массив к строке 


const celebrities = [
  { name: "Для проверки", age: 6 },
  { name: "Ада Лавлейс", age: 36 },
  { name: "Алан Тьюринг", age: 41 },
  { name: "Джон фон Нейман", age: 53 },
  { name: "Грейс Хоппер", age: 85 },
  { name: "Джон Бэкус", age: 82 },
  { name: "Деннис Ритчи", age: 70 },
  { name: "Дональд Кнут", age: 87 },
  { name: "Эдсгер Дейкстра", age: 72 },
  { name: "Кен Томпсон", age: 82 },
  { name: "Маргарет Гамильтон", age: 89 },
];

const celebritiesName = celebrities.map((element) => element.name) // создал пременную и присвоил ей значение в виде массива со всеми именами 
console.log(celebritiesName) // вывел содержимое пременной с массивом

const celebritiesAge = celebrities.filter((element) => element.age > 24) // создал переменную и присвоил ей отфильтрованные элменты по возрасту больше 24 

console.log(celebritiesAge) // вывел содержимое пременной с массивом

const oldestCelebritie = celebrities.reduce((a, b) => { // Создал переменную присвоив ей значение в виде метода reduce с проверкой на самого "зрелого"
  if (a.age > b.age) {
    return a
  } else {
    return b
  }
});

console.log(`
  Самый(-ая) зрелый(-ая) из списка: ${oldestCelebritie.name}: ${oldestCelebritie.age} лет
`) // вывел значение/объект(самый зрелый)  


const hasMinors = celebrities.some(elem => elem.age < 18);
console.log('Есть несовершеннолетние?', hasMinors);

// Фльтрация на 2 группы Совершеннолетние и Несовершеннолетние
const adults = celebrities.filter((element) => element.age >= 18) 
const minors = celebrities.filter((element) => element.age < 18)

console.log('Совершеннолетние:', adults.length, adults);
console.log('Несовершеннолетние:', minors.length, minors);