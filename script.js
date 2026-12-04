
const books = [
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        genre: "Fantasy"
    },
    {
        title: "Dracula",
        author: "Bram Stoker",
        genre: "Horror"
    },
    {
        title: "Frankenstein",
        author: "Mary Shelley",
        genre: "Gothic fiction"
    },
    {
        title: "The Picture of Dorian Gray",
        author: "Oscar Wilde",
        genre: "Classic"
    }
];

let currentBooks = [...books];

const states = document.querySelectorAll("[data-state]");
const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("search");
function validateInput(value) {
    return typeof value === "string" && value.trim().length > 0;
}
function validateInput(value) {
    return typeof value === "string" && value.trim().length > 0;
}

function renderState(stateName) {
    states.forEach(state => {
        state.classList.toggle(
            "is-hidden",
            state.dataset.state !== stateName
        );
    });
}

function renderBooks(list) {
    bookList.replaceChildren();

    list.forEach(book => {
        const card = document.createElement("article");
        card.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Автор: " + book.author;

        const genre = document.createElement("p");
        genre.textContent = "Жанр: " + book.genre;

        card.append(title, author, genre);
        bookList.appendChild(card);
    });

    renderState(list.length > 0 ? "content" : "empty");
}

function loadBooks() {
    renderState("loading");

    window.setTimeout(() => {
        currentBooks = [...books];
        searchInput.value = "";
        renderBooks(currentBooks);
    }, 1800);
}

// Перемикання станів
document.querySelectorAll("[data-show]").forEach(button => {
    button.addEventListener("click", () => {
        renderState(button.dataset.show);
    });
});

// Пошук книг
searchInput.addEventListener("input", () => {
    const query = validateInput(searchInput.value)
    ? searchInput.value.trim().toLowerCase()
    : "";

    const filteredBooks = currentBooks.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.genre.toLowerCase().includes(query)
    );

    renderBooks(filteredBooks);
});

// Оновлення
document.getElementById("refreshBtn")
    .addEventListener("click", loadBooks);

// Повторна спроба
document.getElementById("retryBtn")
    .addEventListener("click", loadBooks);

// Скидання пошуку
document.getElementById("resetBtn")
    .addEventListener("click", () => {
        searchInput.value = "";
        renderBooks(currentBooks);
    });

// Видалення всіх книг
document.getElementById("deleteBtn")
    .addEventListener("click", () => {
        currentBooks = [];
        searchInput.value = "";
        renderBooks(currentBooks);
    });

// Початкове завантаження
renderBooks(currentBooks);
