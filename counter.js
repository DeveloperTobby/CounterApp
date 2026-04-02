// console.log('Hello World');

const countElement = document.getElementById('count');
const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');

let count = 0;

incrementButton.addEventListener('click', () => {
    count++;
    countElement.textContent = count;
})

decrementButton.addEventListener('click', () => {
    if(count > 0) {
        count--;
    }
    countElement.textContent = count;
})


