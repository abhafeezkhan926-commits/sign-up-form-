const form = document.getElementById("signupForm");

const signupContainer =
	document.getElementById("signupContainer");

const dashboard = document.getElementById("dashboard");

let users = [];

const nameRegex = /^[A-Za-z\s]{3,}$/;

const phoneRegex = /^[0-9]{11}$/;

const ageRegex = /^(1[89]|[2-9][0-9])$/;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex = /^.{6,}$/;

form.addEventListener("submit", function (e) {
	e.preventDefault();

	let isValid = true;

	const fields = [
		{
			input: document.getElementById("firstName"),
			regex: nameRegex,
			message: "Enter valid first name",
		},

		{
			input: document.getElementById("lastName"),
			regex: nameRegex,
			message: "Enter valid last name",
		},

		{
			input: document.getElementById("phone"),
			regex: phoneRegex,
			message: "Phone must be 11 digits",
		},

		{
			input: document.getElementById("age"),
			regex: ageRegex,
			message: "Age must be 18+",
		},

		{
			input: document.getElementById("nationality"),
			regex: nameRegex,
			message: "Enter valid nationality",
		},

		{
			input: document.getElementById("email"),
			regex: emailRegex,
			message: "Enter valid email",
		},

		{
			input: document.getElementById("password"),
			regex: passwordRegex,
			message: "Minimum 6 characters required",
		},
	];

	fields.forEach((field) => {
		const value = field.input.value.trim();

		const errorText =
			field.input.parentElement.querySelector(".error-text");

		if (!field.regex.test(value)) {
			field.input.classList.add("error");

			errorText.innerText = field.message;

			isValid = false;
		} else {
			field.input.classList.remove("error");

			errorText.innerText = "";
		}
	});

	/* Gender Validation */

	const gender = document.getElementById("gender");

	const genderError =
		gender.parentElement.querySelector(".error-text");

	if (gender.value === "") {
		gender.classList.add("error");

		genderError.innerText = "Please select gender";

		isValid = false;
	} else {
		gender.classList.remove("error");

		genderError.innerText = "";
	}

	/* Address Validation */

	const address = document.getElementById("address");

	const addressError =
		address.parentElement.querySelector(".error-text");

	if (address.value.trim() === "") {
		address.classList.add("error");

		addressError.innerText = "Address is required";

		isValid = false;
	} else {
		address.classList.remove("error");

		addressError.innerText = "";
	}

	/* If Form Valid */

	if (isValid) {
		const userData = {
			firstName: document.getElementById("firstName").value,

			lastName: document.getElementById("lastName").value,

			phone: document.getElementById("phone").value,

			age: document.getElementById("age").value,

			nationality:
				document.getElementById("nationality").value,

			gender: document.getElementById("gender").value,

			email: document.getElementById("email").value,

			password: document.getElementById("password").value,

			address: document.getElementById("address").value,
		};

		/* Push Data In Array */

		users.push(userData);

		console.log(users);

		/* Reset Form */

		form.reset();

		/* Remove Red Borders */

		document
			.querySelectorAll("input, select, textarea")
			.forEach((field) => {
				field.classList.remove("error");
			});

		/* Remove Error Text */

		document
			.querySelectorAll(".error-text")
			.forEach((text) => {
				text.innerText = "";
			});

		/* Dashboard Show */

		signupContainer.classList.add("hidden");

		dashboard.classList.remove("hidden");
	}
});