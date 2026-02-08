"use strict"
console.log(document.documentElement);
const footer = document.querySelector(".footer");
const header = document.querySelector(".header");
const allSections = document.querySelectorAll(".section");
const operationsContainer = document.querySelector(".operations__tab-container");
const allButtons = document.querySelectorAll(".operations__tab");
const allContents = document.querySelectorAll(".operations__content");
const nav = document.querySelector(".nav");


//creating and inserting elements

const message = document.createElement("div");
message.classList.add("cookie-message");
// message.textContent = `We use cookies to improve functionality
// and anaylytics`;

message.innerHTML = `We use cookies to improve functionality
and anaylytics. <button class="btn btn--close--cookie">
Got it!</button>`;

footer.after(message);

document.querySelector(".btn--close--cookie")
.addEventListener("click", ()=>{
    // message.remove();
    message.parentElement.removeChild(message);
});

//styles
message.style.backgroundColor = "#444";
message.style.color = "orange";

console.log(getComputedStyle(message).color);
console.log(getComputedStyle(message).height);
message.style.height = 
Number.parseFloat(getComputedStyle(message).height, 10) + 30 + "px";

// document.documentElement.style.setProperty("--color-primary", 'orangered');

//ATTRIBUTE
const logo = document.querySelector(".nav__logo");
console.log(logo.alt);
console.log(logo.src);
console.log(logo.getAttribute('src'));

//set attribute
logo.alt="Beautiful logo for dave";

// this will not work because
//  it is a NON-STANDARD javascript attribute 
//the DOM did not expect the img to have that attribute
console.log(logo.designer);

//We can proceed like that to get this kind of non-standard attribute
console.log(logo.getAttribute('designer'));

//we can also set attribute to an html element
logo.setAttribute("company", "splendjet");

const linkEl = document.querySelector(".twitter-link");
console.log(linkEl.href);
console.log(linkEl.className);

const btnshow = document.querySelector(".btn--show-modal");
console.log(btnshow.href);
console.log(btnshow.getAttribute("href"));

//Data attribute
console.log(logo.dataset.versionNumber);

//Classes 
// logo.classList.add()
// logo.classList.remove();
// logo.classList.toggle();
// logo.classList.contains();

//Don't use that way below, this will overid all the classes we have 
// on that element
logo.className = "dave";

const scrollBtn = document.querySelector(".btn--scroll-to");
const section1 = document.querySelector("#section--1");

scrollBtn.addEventListener("click", function(e){
    section1.scrollIntoView({behavior:"smooth"});
    // const coords = section1.getBoundingClientRect();
    // console.log(coords);
    // window.scrollTo(coords.left + window.scrollX, coords.top + window.scrollY);
    // console.log(window.scrollX, window.scrollY);
    // console.log(document.documentElement.clientHeight, document.documentElement.clientWidth);
});


//FIRST WAY YOU CAN ADD EVENT LISTENER TO SOME ELEMENTS BUT NOT THE BEST ONE
// document.querySelectorAll(".nav__link").forEach((link) =>{
//     link.addEventListener("click", function(e){
//         e.preventDefault()
//         const id = this.getAttribute("href");
//         document.querySelector(id).scrollIntoView({behavior:'smooth'});
//     })
// });

///BETTER WAY TO ADD EVENT LISTENER TO SOME ELEMENTS 
//USE EVENT DELEGATION
//for the event delegation, you need to add an event to the parent
//element and the element that has been targeted.



document.querySelector(".nav__links").addEventListener("click", function(e){
    e.preventDefault();
    if(e.target.classList.contains("nav__link")){
        const id = e.target.getAttribute("href");
        document.querySelector(id).scrollIntoView({behavior:"smooth"});
    }
});


operationsContainer.addEventListener("click", (e)=>{
    e.preventDefault();
    const btn = e.target.closest(".operations__tab");

    if(!btn) return;
    
    allButtons.forEach((button) =>{
        button.classList.remove("operations__tab--active");
    });
    
    btn.classList.add("operations__tab--active");

    allContents.forEach((content) =>{
        content.classList.remove("operations__content--active");
    });

    document.querySelector(`.operations__content--${btn.dataset.tab}`)
    .classList.add("operations__content--active");
});


function addOpacity(e){
    if(e.target.classList.contains("nav__link")){
        const link = e.target;
        link.closest(".nav").querySelectorAll(".nav__link")
        .forEach((el) =>{
            if(el!==link){
                el.style.opacity = this;
            }
        });
        link.closest(".nav").querySelector("img").style.opacity = this;
    }
};

nav.addEventListener("mouseover", addOpacity.bind(0.5));
nav.addEventListener("mouseout", addOpacity.bind(1));

const viewportCoords = section1.getBoundingClientRect();
const headerCoords = nav.getBoundingClientRect().height;
//STICKY header
// window.addEventListener("scroll", function(e){
//     if(window.scrollY > viewportCoords.top){
//         nav.classList.add("sticky");
//     }else{
//         nav.classList.remove("sticky");
//     }
// });

const stickyHeader = function(entries, observer){
    const [entry] = entries
    if(!entry.isIntersecting){
        nav.classList.add("sticky");
    }else{
        nav.classList.remove("sticky");
    }
}

const obsObject = {
    root:null,
    threshold: 0,
    rootMargin: `-${headerCoords}px`
}

const observerHeader = new IntersectionObserver(stickyHeader, obsObject);
observerHeader.observe(header);



//Sticky Navigation: The intersection observer API
//to use it, we need to start by creating a new observer

// const observer = new IntersectionObserver();
// observer.observe(section1)

// const h1Dom = document.querySelector("h1");
// h1Dom.closest("header").style.backgroundColor = "pink";
// console.log(h1Dom.children);
// console.log(h1Dom.childNodes);
// h1Dom.lastElementChild.style.color = "yellow"
// h1Dom.firstElementChild.style.color = "orange";

// console.log(h1Dom.parentElement);
// console.log(h1Dom.parentNode);

// console.log(h1Dom.previousElementSibling);
// console.log(h1Dom.nextElementSibling);
// console.log(h1Dom.previousSibling);
// console.log(h1Dom.nextSibling);
// console.log(h1Dom.parentElement.children);


// [...h1Dom.parentElement.children].forEach((el)=>{
//     if(el !== h1Dom){
//         el.style.transform = "scale(0.5)";
//         el.style.color = "red";
//         el.style.backgroundColor = "green"
//     }
// });








