const regform = document.querySelector('#registration');

const validateUsername = (e) => {
	const usernameInput = regform.elements.username;
	const usernameValue = usernameInput.value;
	const regex = /\W/gm;
	const usernameSpecialCharsArr = usernameValue.match(regex); // user#n ame$65161

	// Used set because I could not figure out any other way
	if (new Set(usernameValue).size < 2) {
		e.preventDefault();
		alert('Username Must Contain At Least 2 Unique Characters');
		usernameInput.focus();
	}

	if (usernameSpecialCharsArr.length >= 1) {
		e.preventDefault();
		alert('Username Cannot Contain Any Special Characters');
		usernameInput.focus();
	}

	// return null;
};

// const validateEmail = (e) => {
// 	const emailInput = regform.elements.email;
// 	const emailValue = emailInput.value;

// 	if (emailValue.includes('example.com')) {
// 		// e.preventDefault();
// 		alert('Email cannot include the domain example.com');
// 		emailInput.focus();
// 		// return false;
// 	}

// 	// return true;
// 	// console.log(emailInput);
// };

// console.log(regform.elements.email.value);

const registrationForm = (e) => {
	const username = validateUsername(e);
	// const email = validateEmail(e);
	// e.preventDefault();

	// if (!email) console.log('test');
	// return null;
};

regform.addEventListener('submit', registrationForm);