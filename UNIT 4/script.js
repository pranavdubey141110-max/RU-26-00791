const form = document.querySelector("#calculator-form");
const firstInput = document.querySelector("#num1");
const secondInput = document.querySelector("#num2");
const resultOutput = document.querySelector("#result");
const statusMessage = document.querySelector("#calculator-status");
const clearButton = document.querySelector("#clearBtn");

const operations = {
    add: (first, second) => first + second,
    subtract: (first, second) => first - second,
    multiply: (first, second) => first * second,
    divide: (first, second) => first / second
};

function showError(message) {
    resultOutput.textContent = "—";
    statusMessage.textContent = message;
    statusMessage.dataset.state = "error";
    firstInput.setAttribute("aria-invalid", String(firstInput.value.trim() === ""));
    secondInput.setAttribute("aria-invalid", String(secondInput.value.trim() === ""));
}

function formatResult(value) {
    if (Number.isInteger(value)) {
        return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
    }

    return Number(value.toPrecision(12)).toLocaleString("en-US", {
        maximumSignificantDigits: 12
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstValue = firstInput.value.trim();
    const secondValue = secondInput.value.trim();
    const operation = event.submitter ? event.submitter.value : "add";

    if (firstValue === "" || secondValue === "") {
        showError("Enter both numbers to calculate.");
        return;
    }

    const firstNumber = Number(firstValue);
    const secondNumber = Number(secondValue);

    if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
        showError("Enter valid numbers to continue.");
        return;
    }

    if (operation === "divide" && secondNumber === 0) {
        showError("Cannot divide by zero.");
        return;
    }

    const result = operations[operation](firstNumber, secondNumber);

    if (!Number.isFinite(result)) {
        showError("The result is outside the supported numeric range.");
        return;
    }

    resultOutput.textContent = formatResult(result);
    statusMessage.textContent = "Calculation complete.";
    statusMessage.dataset.state = "success";
    firstInput.setAttribute("aria-invalid", "false");
    secondInput.setAttribute("aria-invalid", "false");
});

function clearCalculator() {
    form.reset();
    resultOutput.textContent = "—";
    statusMessage.textContent = "Enter two numbers and choose an operation.";
    statusMessage.removeAttribute("data-state");
    firstInput.setAttribute("aria-invalid", "false");
    secondInput.setAttribute("aria-invalid", "false");
    firstInput.focus();
}

clearButton.addEventListener("click", clearCalculator);

form.addEventListener("input", () => {
    statusMessage.textContent = "Choose an operation to calculate.";
    statusMessage.removeAttribute("data-state");
    resultOutput.textContent = "—";
    firstInput.setAttribute("aria-invalid", "false");
    secondInput.setAttribute("aria-invalid", "false");
});
