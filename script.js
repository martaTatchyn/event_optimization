const grandparentDiv = document.querySelector(".grandparent");
const parentDiv = document.querySelector(".parent");
const childDiv = document.querySelector(".child");

const logEvent = (event) => {
  console.log(`${event.currentTarget.id} - ${event.eventPhase}`);
};

//? Параметр true - додаємо для того щоб відслікувати фазу занурення

// grandparentDiv.addEventListener('click', logEvent, true)
// parentDiv.addEventListener('click', logEvent, true)
// childDiv.addEventListener('click', logEvent, true)

// script.js:6 grandparent - 1
// script.js:6 parent - 1
// script.js:6 child - 2

// Capturing phase (занурення) - подія починається на window і тоне (проходить через усі елементи-предки) до найглибшого цільового елемента, на якому відбулася дія, наприклад, клік.
// Target phase (таргетинг) - подія дійшла до цільового елемента. Цей етап містить тільки повідомлення елемента про те, що на ньому відбулася дія.
// Bubbling phase (спливання) - кінцева фаза, подія спливає від найглибшого, цільового елемента, через усі елементи-предки до window.

//?  Bubbling phase (спливання)
grandparentDiv.addEventListener("click", logEvent, false);
parentDiv.addEventListener("click", logEvent);
childDiv.addEventListener("click", logEvent);

const btnClick = document.querySelector(".click");

btnClick.addEventListener("click", () => {
  console.log("Click");
});

const outerDiv = document.querySelector("#outer");
const middleDiv = document.querySelector("#middle");
const innerDiv = document.querySelector("#inner");

const handleClick = (event) => {
  console.log(`Клік на батьківському елементі ${event.currentTarget.id}`);
  console.log(`Клік на елементі ${event.target.id}`);
  console.log("---");
};

outerDiv.addEventListener("click", handleClick);
middleDiv.addEventListener("click", handleClick);
innerDiv.addEventListener("click", handleClick);

const products = document.querySelectorAll(".product__item");

console.log(products);

//! Поганий підхід використання обробника подій, тому що на коден елемент навішується обробник події
products.forEach((el) => {
  el.addEventListener("click", () => {
    console.log(el.firstChild);
  });
});

//? Делегування подій

const list = document.querySelector(".product__list")

list.addEventListener('click', (e) => {
    const item = e.target.closest('li')
    if(e.target.classList.contains("addToCart")) {
        const productName = item.querySelector("h3").textContent
        console.log('Товар додано до корзини ', productName); 
    }

    // console.log(item.querySelector('button'));
    
    
})