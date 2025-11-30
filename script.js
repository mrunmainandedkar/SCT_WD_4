let fruits = [];

function addFruit() {
    let input = document.getElementById("fruitInput");
    let fruitName = input.value.trim();

    if (fruitName === "") {
        alert("Please enter a fruit name!");
        return;
    }

    fruits.push(fruitName);
    input.value = "";
    displayFruits();
}

function removeFruit() {
    let input = document.getElementById("fruitInput");
    let fruitName = input.value.trim();

    if (fruitName === "") {
        alert("Enter fruit name to remove!");
        return;
    }

    fruits = fruits.filter(fruit => fruit !== fruitName);
    input.value = "";
    displayFruits();
}

function clearList() {
    fruits = [];
    displayFruits();
}

function displayFruits() {
    let list = document.getElementById("fruitList");
    list.innerHTML = "";

    fruits.forEach(fruit => {
        let li = document.createElement("li");
        li.textContent = fruit;
        list.appendChild(li);
    });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}