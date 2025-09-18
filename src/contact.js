import "./css/contact.css"

export default function loadContact(content, headerText) {
  headerText.textContent = "Contact Us"
  content.className = "contact-content"
  buildForm(content);
}

const buildForm = function(content) {
  const contactDetailContainer = document.createElement("div");
  contactDetailContainer.className = "contact-detail-container";
  content.appendChild(contactDetailContainer);

  const contactDetailHeading = document.createElement("div");
  contactDetailHeading.className = "contact-detail-heading";
  contactDetailHeading.textContent = "Your details";
  content.appendChild(contactDetailHeading);
    //form
  const contactDetailSubHeading = document.createElement("div");
    contactDetailSubHeading.className = "contact-detial-subheading";
    contactDetailSubHeading.textContent = "Let us know how to get back to you";
    content.appendChild(contactDetailSubHeading);

  const formMain = document.createElement("form");
    formMain.className = "form-main";
    content.appendChild(formMain);
  
    const formContainer = document.createElement("div");
    formContainer.className = "form-container";
    formMain.appendChild(formContainer);
    //Name
    const nameContainerForm = document.createElement("div");
    nameContainerForm.className = "title-container-form";
    nameContainerForm.classList.add("input-container-form");
    formContainer.appendChild(nameContainerForm);

     const inputLabelFormName = document.createElement("label");
    inputLabelFormName.textContent = "Name";
    inputLabelFormName.for = "title";
    inputLabelFormName.className = "input-label-form";
    nameContainerForm.appendChild(inputLabelFormName);

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "title";
    nameInput.name = "title"; 
    nameInput.required = true;
    nameInput.className = "input-field-form";
    nameInput.classList.add("input-field-text-form");
    nameContainerForm.appendChild(nameInput);
     //Email-address
    const emailContainerForm = document.createElement("div");
    emailContainerForm.className = "email-container-form";
    emailContainerForm.classList.add("input-container-form");
    formContainer.appendChild(emailContainerForm);

    const inputLabelFormEmail = document.createElement("label");
    inputLabelFormEmail.textContent = "Email";
    inputLabelFormEmail.for = "email";
    inputLabelFormEmail.className = "input-label-form";
    emailContainerForm.appendChild(inputLabelFormEmail);

    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.id = "email";
    emailInput.name = "email";
    emailInput.required = true; 
    emailInput.className = "input-field-form";
    emailInput.classList.add("input-field-text-form");
    emailContainerForm.appendChild(emailInput);

    // subject
  const subjectContainerForm = document.createElement("div");
    subjectContainerForm.className = "subject-container-form";
    subjectContainerForm.classList.add("input-container-form");
    formContainer.appendChild(subjectContainerForm);

    const inputLabelFormSubject = document.createElement("label");
    inputLabelFormSubject.textContent = "Subject";
    inputLabelFormSubject.for = "subject";
    inputLabelFormSubject.className = "input-label-form";
    subjectContainerForm.appendChild(inputLabelFormSubject);

    const subjectInput = document.createElement("input");
    subjectInput.type = "text";
    subjectInput.id = "subject";
    subjectInput.name = "subject"; 
    subjectInput.className = "input-field-form";
    subjectInput.classList.add("input-field-text-form");
    subjectContainerForm.appendChild(subjectInput);

    //comment

    const commentContainerForm = document.createElement("div");
    commentContainerForm.className = "comment-container-form";
    commentContainerForm.classList.add("input-container-form");
    formContainer.appendChild(commentContainerForm);

    const inputLabelFormComment = document.createElement("label");
    inputLabelFormComment.textContent = "Comment";
    inputLabelFormComment.for = "comment";
    inputLabelFormComment.className = "input-label-form";
    commentContainerForm.appendChild(inputLabelFormComment);

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.id = "comment";
    commentInput.name = "comment"; 
    commentInput.className = "comment-field-form";
    commentInput.classList.add("input-field-form");
    commentContainerForm.appendChild(commentInput);

    //Submit button 

    const submitBtn = document.createElement("input");
    submitBtn.type = "submit";
    submitBtn.className = "submit-btn-form";
    submitBtn.value = "Submit";
    formMain.appendChild(submitBtn);
}