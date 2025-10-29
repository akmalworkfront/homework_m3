let input = document.querySelector('#input');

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

input.addEventListener('input', () => {
  let color = input.value.toLowerCase().trim();
  if (colorArray[color]) {
    document.body.style.backgroundColor = colorArray[color];
    input.style.color = colorArray[color]
  } else {
    document.body.style.backgroundColor = '#fff';
    input.style.color = '#000'
  }
});
