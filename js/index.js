function toggleMenu() {
	const navLinks = document.querySelector(".nav-links");
	navLinks.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", (event) => {
	const form = document.getElementById("form");
	form.addEventListener("submit", function (event) {
		event.preventDefault();

		const name = document.getElementById("name").value;
		const password = document.getElementById("password").value;
		const confirmPassword =
			document.getElementById("confirm_password").value;

		if (name.length < 3) {
			alert("Username must be at least 3 characters long.");
			return;
		}

		if (password.length < 6) {
			alert("Password must be at least 6 characters long.");
			return;
		}

		if (password !== confirmPassword) {
			alert("Passwords do not match.");
			return;
		}

		let hasLowerCase = false;
		let hasUpperCase = false;
		let hasDigit = false;

		for (let char of password) {
			if (char >= "a" && char <= "z") {
				hasLowerCase = true;
			} else if (char >= "A" && char <= "Z") {
				hasUpperCase = true;
			} else if (char >= "0" && char <= "9") {
				hasDigit = true;
			}
		}

		if (!hasLowerCase) {
			alert("Password must contain at least one lowercase letter.");
			return;
		}

		if (!hasUpperCase) {
			alert("Password must contain at least one uppercase letter.");
			return;
		}

		if (!hasDigit) {
			alert("Password must contain at least one digit.");
			return;
		}

		alert("Form submitted successfully!");
		window.location.href = "/index.html";
	});
});
