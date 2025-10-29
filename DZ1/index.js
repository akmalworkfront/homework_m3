const color = prompt('Введите цвет').toLowerCase().trim();

const colorArray = {
  "red": "red",
  "blue": "blue",
  "green": "green",
  "yellow": "yellow",
  "black": "black",
  "white": "white",
  "purple": "purple",
  "orange": "orange",
  "pink": "pink",
  "brown": "brown",

  "красный": "red",

  "синий": "blue",

  "зелёный": "green",
  "зеленый": "green",

  "жёлтый": "yellow",
  "желтый": "yellow",

  "чёрный": "black",
  "черный": "black",

  "белый": "white",

  "фиолетовый": "purple",

  "оранжевый": "orange",

  "розовый": "pink",

  "коричневый": "brown",
};
if (color === null) {
  alert('Ввод отменён пользователем.');
} else if (color.trim() === "") {
  alert('Вы не ввели цвет.');
} else if (colorArray[color]) {
  document.body.style.backgroundColor = colorArray[color];
  let createElement = document.createElement('h1');
  document.body.prepend(createElement);
  createElement.innerText = `Фон изменён на <${colorArray[color]}>`;
  createElement.style.color = "white";
} else {
  alert('Ошибка! Введите корректный цвет.');
}