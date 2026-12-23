const copyButton = document.querySelector(".copy-button");
const rollNumber = document.querySelector("#roll-number");
const copyStatus = document.querySelector(".copy-status");

async function copyRollNumber() {
    const value = rollNumber.textContent.trim();

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
        } else {
            const temporaryInput = document.createElement("textarea");
            temporaryInput.value = value;
            temporaryInput.setAttribute("readonly", "");
            temporaryInput.style.position = "fixed";
            temporaryInput.style.opacity = "0";
            document.body.appendChild(temporaryInput);
            temporaryInput.select();
            const copied = document.execCommand("copy");
            temporaryInput.remove();

            if (!copied) {
                throw new Error("Copy command was not successful.");
            }
        }

        copyStatus.textContent = "Roll number copied to clipboard.";
    } catch (error) {
        copyStatus.textContent = "Could not copy automatically. Please select the roll number.";
        console.error("Unable to copy the student roll number.", error);
    }
}

copyButton.addEventListener("click", copyRollNumber);
