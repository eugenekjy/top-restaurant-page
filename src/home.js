import restaurantImage1 from "./images/restaurant2.webp"
import restaurantImage2 from "./images/restaurant3.webp"

export function loadHome(content, headerText) {
    content.className = "home-content";
    headerText.textContent = '';
    headerText.textContent = 'Home';

    aboutUs(content,headerText);
    ourStory(content,headerText);
}

function aboutUs(content, headerText) {
    const aboutUsContainer = document.createElement("div");
    const aboutUsDescriptionContainer = document.createElement("div");
    const aboutUsHeading = document.createElement("div");
    const aboutUsContent = document.createElement("div");   
    const para1 = document.createElement("p");
    const para2 = document.createElement("p");

    const aboutUsImageContainer = document.createElement("div");
    const image1 = document.createElement("img");

    aboutUsContainer.classList.add("about-us-container");
    aboutUsDescriptionContainer.className = "about-us-description-container";
    aboutUsHeading.className = "about-us-heading";
    aboutUsContent.className = "about-us-content";
    aboutUsImageContainer.className = "about-us-image-container";
    image1.className = "images";

    content.appendChild(aboutUsContainer);
    aboutUsContainer.appendChild(aboutUsDescriptionContainer);
    aboutUsContainer.appendChild(aboutUsImageContainer);

    aboutUsHeading.textContent = "About Us";
    aboutUsDescriptionContainer.appendChild(aboutUsHeading);
    aboutUsDescriptionContainer.appendChild(aboutUsContent);
    para1.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quos minus dolor corporis quaerat nostrum aspernaturautem, obcaecati nesciunt veritatis, eaque dolorem nam velitnulla cum consectetur dicta, optio incidunt. Lorem, ipsum dolorsit amet consectetur adipisicing elit. Quisquam culpa recusandae provident incidunt harum necessitatibus!";
    aboutUsContent.appendChild(para1); 

    para2.textContent = "Consectetur adipisicing elit. Optio to imus quos minus dolor corporis quaerat nostrum aspernaturautem, obcaecati nesciunt veritatis, eaque dolorem nam velitnulla cum consectetur dicta, optio incidunt. Lorem, ipsum dolorsit amet consectetur adipisicing elit. Quisquam culpa recusandae provident incidunt harum necessitatibus!";
    aboutUsContent.appendChild(para2);

    aboutUsImageContainer.appendChild(image1);
    image1.src = restaurantImage1;
}

function ourStory(content, headerText) {
    const aboutUsContainer = document.createElement("div");
    const aboutUsDescriptionContainer = document.createElement("div");
    const aboutUsHeading = document.createElement("div");
    const aboutUsContent = document.createElement("div");   
    const para1 = document.createElement("p");
    const para2 = document.createElement("p");

    const aboutUsImageContainer = document.createElement("div");
    const image1 = document.createElement("img");

    aboutUsContainer.classList.add("about-us-container");
    aboutUsDescriptionContainer.className = "about-us-description-container";
    aboutUsHeading.className = "about-us-heading";
    aboutUsContent.className = "about-us-content";
    aboutUsImageContainer.className = "about-us-image-container";
    image1.className = "images";

    content.appendChild(aboutUsContainer);
    aboutUsContainer.appendChild(aboutUsImageContainer);
    aboutUsContainer.appendChild(aboutUsDescriptionContainer);
    

    aboutUsHeading.textContent = "Our Story";
    aboutUsDescriptionContainer.appendChild(aboutUsHeading);
    aboutUsDescriptionContainer.appendChild(aboutUsContent);
    para1.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quos minus dolor corporis quaerat nostrum aspernaturautem, obcaecati nesciunt veritatis, eaque dolorem nam velitnulla cum consectetur dicta, optio incidunt. Lorem, ipsum dolorsit amet consectetur adipisicing elit. Quisquam culpa recusandae provident incidunt harum necessitatibus!";
    aboutUsContent.appendChild(para1); 

    para2.textContent = "Consectetur adipisicing elit. Optio to imus quos minus dolor corporis quaerat nostrum aspernaturautem, obcaecati nesciunt veritatis, eaque dolorem nam velitnulla cum consectetur dicta, optio incidunt. Lorem, ipsum dolorsit amet consectetur adipisicing elit. Quisquam culpa recusandae provident incidunt harum necessitatibus!";
    aboutUsContent.appendChild(para2);

    aboutUsImageContainer.appendChild(image1);
    image1.src = restaurantImage2;
}

