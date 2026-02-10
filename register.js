const contactForm = document.getElementById("contactForm");
const fullName = document.getElementById("fullName");
const phone = document.getElementById("phone");
const message = document.getElementById("message");
const email = document.getElementById("email");
const course = document.getElementById("course");
const submitBtn = document.getElementById("submitBtn");

// patterns
const namePattern = /^[A-Za-z\s]+$/;
const numberPattern = /^[0-9]+$/;


// ===== NAME =====
fullName.addEventListener("input", function () {
    let v = fullName.value;

    if (!namePattern.test(v)) {
        fullName.style.border = "3px solid red";
    } else if (v.length >= 3) {
        fullName.style.border = "3px solid green";
    } else {
        fullName.style.border = "3px solid orange";
    }
});


// ===== PHONE =====
phone.addEventListener("input", function () {
    let v = phone.value;

    if (!numberPattern.test(v)) {
        phone.style.border = "3px solid red";
    } else if (v.length >= 7) {
        phone.style.border = "3px solid green";
    } else {
        phone.style.border = "3px solid orange";
    }
});


// ===== EMAIL =====
email.addEventListener("input", function () {
    if (email.value.includes("@")) {
        email.style.border = "3px solid green";
    } else {
        email.style.border = "3px solid red";
    }
});


// ===== COURSE =====
course.addEventListener("change", function () {
    if (course.value === "") {
        course.style.border = "3px solid red";
    } else {
        course.style.border = "3px solid green";
    }
});


// ===== SUBMIT =====
submitBtn.addEventListener("click", function (e) {
    e.preventDefault();

    let nameValue = fullName.value.trim();
    let emailValue = email.value.trim();
    let phoneValue = phone.value.trim();
    let messageValue = message.value.trim();
    let courseValue = course.value;

    // empty check
    if (!nameValue || !emailValue || !phoneValue || !messageValue || !courseValue) {
        alert("Please form buuxi dhammaan meelaha");
        return;
    }

    // name letters only
    if (!namePattern.test(nameValue)) {
        alert("Magaca waa xarfo kaliya — number lama ogola");
        fullName.focus();
        return;
    }

    // phone numbers only
    if (!numberPattern.test(phoneValue)) {
        alert("Phone waa numbers kaliya — xaraf lama ogola");
        phone.focus();
        return;
    }

    // success
    alert("Waad ku guuleysatay coursikan ✅");

    // optional reset
    contactForm.reset();
});
