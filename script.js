function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name.length < 3) {
        alert("Rider Name is required.");
        return false;
    }
    if (!email.includes("@")) {
        alert("Invalid Communication Frequency (Email).");
        return false;
    }
    alert("Inquiry Transmitted Successfully.");
    return true;
}