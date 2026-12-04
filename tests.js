function runUnitTests() {
    console.assert(
        validateInput("Hello world") === true,
        "Valid text test failed"
    );

    console.assert(
        validateInput("") === false,
        "Empty string test failed"
    );

    console.assert(
        validateInput("   ") === false,
        "Whitespace test failed"
    );

    console.assert(
        validateInput(123) === false,
        "Invalid type test failed"
    );

    console.assert(
        validateInput("A".repeat(300)) === true,
        "Long text test failed"
    );

    console.log("Unit tests completed!");
}

runUnitTests();
    console.log("Unit tests completed!");
}

runUnitTests();
