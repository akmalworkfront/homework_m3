const increment = document.querySelector('#increment');
const decrement = document.querySelector('#decrement');
const result = document.querySelector('#result');
let count = 0


if (result.innerText == 0) {
  decrement.disabled = true
}


increment.addEventListener('click', (event) => {
  count = count + 1
  result.innerText = count
  result.style.color = 'green'
  if (result.innerText != 0) {
    decrement.disabled = false
  }
});

decrement.addEventListener('click', (event) => {
  count = count - 1
  result.innerText = count
  result.style.color = 'red'
  if (result.innerText == 0) {
    decrement.disabled = true
  }
});


