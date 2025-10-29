const element = document.querySelector('.element');

element.addEventListener('mousemove', (event) => {
  const positionX = event.offsetX; 
  const positionY = event.offsetY;  
  element.innerText = `X:${positionX} Y:${positionY} `
});