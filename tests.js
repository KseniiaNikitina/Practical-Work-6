function validateInput(value) {
    return typeof value === "string" && value.trim().length > 0;
}

function runUnitTests() {
    console.assert(
        validateInput("Hello world") === true,
        "Помилка: коректний текст повинен прийматися"
    );

    console.assert(
        validateInput("") === false,
        "Помилка: порожній рядок повинен відхилятися"
    );

    console.assert(
        validateInput("   ") === false,
        "Помилка: рядок із пробілів повинен відхилятися"
    );

    console.assert(
        validateInput(123) === false,
        "Помилка: число не повинно прийматися"
    );

    console.assert(
        validateInput("A".repeat(300)) === true,
        "Помилка: довгий непорожній рядок повинен прийматися"
    );

    console.log("Unit tests completed!");
}

runUnitTests();
