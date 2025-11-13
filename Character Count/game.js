// Get elements
const textbox = document.getElementById("textbox");
const totalPara = document.getElementById("total");
const remainingPara = document.getElementById("remaining");

// Maximum length from HTML
const maxLength = textbox.getAttribute("maxlength");

// Add event listener for real-time typing
textbox.addEventListener("input", () => {
    let enteredLength = textbox.value.length;
    let remainingLength = maxLength - enteredLength;

    // Update UI
    totalPara.textContent = `Total Characters: ${enteredLength}`;
    remainingPara.textContent = `Remaining Characters: ${remainingLength}`;
});