
let firstName = document.getElementById('first-name')
let lastName = document.getElementById('last-name')
let email = document.getElementById('email')
let message = document.getElementById('message')

let firstNameError = document.querySelector('#first-name-error')
let lastNameError = document.querySelector('#last-name-error')
let emailError1 = document.querySelector('#email-error1')
let emailError2 = document.querySelector('#email-error2')
let queryError = document.querySelector('#query-error')
let messageError = document.querySelector('#message-error')
let consentError = document.querySelector('#consent-error')

let successMessage = document.querySelector('.sucess-message')


function checkInputs() {
  let firstNameValid = true
  let lastNameValid = true
  let emailValid = true
  let queryTypeValid = true
  let messageValid = true
  let consentValid = true
  
  if (!firstName.value) {
    firstNameValid = false
    console.log('first name is empty')
    firstNameError.textContent="This field is required"
  } else {
    firstNameError.textContent = ""
  }

  if (!lastName.value) {
    lastNameValid = false
    console.log('last name is empty')
    lastNameError.textContent="This field is required"
  } else {
    lastNameError.textContent=""
  }
  
  if (!email.value) {
    emailValid = false
    console.log('email is empty')
    emailError2.textContent = "This field is required"
  } else if (!email.value.match(/^[A-Za-z\._\-0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)) {
    emailValid = false
    emailError1.textContent = "Please enter a valid email address"
    emailError2.textContent = ""
  } else {
    emailError1.textContent = ""
    emailError2.textContent = ""

  }
  
  let queryType = document.querySelectorAll('input[name="radio"]')
  let isQueryTypeChecked = Array.from(queryType).some(radio => radio.checked)
  if (!isQueryTypeChecked) {
    queryTypeValid = false
    queryError.textContent = "Please select a query type"
  } else {
    queryError.textContent = ""
  }

  if (!message.value) {
    messageValid = false
    console.log('Message is not valid')
    messageError.textContent="This field is required"
  } else {
    messageError.textContent=""
  }

  let consent = document.querySelector('input[id="consent"]')
  if (!consent.checked) {
    consentValid = false
    console.log('No consent yet')
    consentError.textContent = "To submit this form, please consent to being contacted"
  } else {
    consentError.textContent = ""

  }

  if (firstNameValid && lastNameValid && emailValid && queryTypeValid && messageValid && consentValid) {
    console.log("Finally Not empty")
    lastNameError.textContent = ""
    emailError1.textContent = ""
    emailError2.textContent = ""
    queryError.textContent = ""
    messageError.textContent = ""
    consentError.textContent = ""

    let successDiv = document.querySelector('.success-message');
    successDiv.classList.add('show');
    document.querySelector('form').style.display = 'none';

    let h2 = document.querySelector('h2')
    h2.classList.add('turn-to-link')
  }
}