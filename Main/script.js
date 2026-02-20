const addressBar = document.getElementById("addressBar");

/* This is the REAL address of the current page */
let currentAddress = "https://www.websearch.com";

/* When user clicks the address bar */
addressBar.addEventListener("focus", () => {
  addressBar.select();
});

/* When user presses Enter in the address bar */
addressBar.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();

    const enteredAddress = addressBar.value.trim();

    // For now, we won't actually navigate
    // We'll just pretend something happened
    currentAddress = enteredAddress || currentAddress;

    addressBar.blur();
  }
});

/* When user clicks away WITHOUT pressing Enter */
addressBar.addEventListener("blur", () => {
  // Snap back to the real address
  addressBar.value = currentAddress;
});
