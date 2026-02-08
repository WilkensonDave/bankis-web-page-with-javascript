'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo =  document.querySelector(".btn--scroll-to");
const firstSection = document.querySelector("#section--1");
const nav = document.querySelector(".nav");
const tabs = document.querySelectorAll(".operations__tab");
const tabContainer = document.querySelector(".operations__tab-container");
const tabscontent = document.querySelectorAll(".operations__content");

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach((btn) =>{
  btn.addEventListener("click", openModal);
  btnCloseModal.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);
  
  document.addEventListener("keydown", (e) =>{
    if(e.key === "Escape" && !modal.classList.contains("hidden")){
      closeModal();
    }
  });
});


btnScrollTo.addEventListener("click", ()=>{
  firstSection.scrollIntoView({behavior:"smooth"})
});

document.querySelector(".nav__links").addEventListener("click", (e)=>{
  e.preventDefault();
  if(e.target.classList.contains("nav__link")){
    const id = e.target.getAttribute("href");
    document.querySelector(id).scrollIntoView({behavior:"smooth"});
  }
});

//tabbed component
tabContainer.addEventListener("click", (e)=>{
  e.preventDefault();
  const clicked = e.target.closest(".operations__tab");
  //Guard clause
  if(!clicked) return;

  tabs.forEach((tab) =>{
    tab.classList.remove("operations__content--active");
  });

  clicked.classList.add("operations__content--active");

  //activate content are
  tabscontent.forEach((content) =>{
    content.classList.remove("operations__content--active");
  });

  document.
  querySelector(
  `.operations__content--${clicked.dataset.tab}`).
  classList.add('operations__content--active');
});

//The opposit of mouseenter is mouseleave
//The opposit of mouseover is mouseout
//MENU FADE ANIMATION

 const checkOpacity = function (e){
  console.log(this);
  if(e.target.classList.contains('nav__link')){
      const link = e.target;
      const siblings = link.closest(".nav")
      .querySelectorAll(".nav__link");
      const logo = link.closest('.nav').querySelector("img");

      siblings.forEach((el) =>{
        if(el !== link){
          el.style.opacity = this;
        }
      });
      
      logo.style.opacity = this;
    }
};

//passing "argument" into handler
nav.addEventListener("mouseover", checkOpacity.bind(0.5));
nav.addEventListener("mouseout", checkOpacity.bind(1));


const initialCoords = firstSection.getBoundingClientRect()
//sticky navigation
window.addEventListener("scroll", function(e){
  if(window.scrollY > initialCoords.top){
    nav.classList.add("sticky")
  }else{
    nav.classList.remove("sticky");
  }
});

//Sticky Navigation: The intersection observer API
//to use it, we need to start by creating a new observer
//this function takes 2 arguments
//the entries and the observer itself
//the enteries will be the threshold or an array of the theshold entries

//#############################################################
// const obsCallBack = function(entries, observer){
//   entries.forEach((entry) =>{
//     console.log(entry);
//   });
// }

//*****************NB************************ */
// //for the threshold we can pass multiple elements like an array of elements
//the threshol is the percentage of visibility of an element on the viewport
//So when that person is visible an action will be taking based on what we say
// on the function we define.


// const obsOptions = {
//   root: null,
//   threshold:[0, 0.2],
// }

// const observer = new IntersectionObserver(obsCallBack, obsOptions);

//##############################################################

//****************NB****************** */
//We can think of the threshold as the percentage we 
//want to have visible in our root, in our case it is
//the viewport 

const header = document.querySelector(".header");
const mymodel = document.querySelector(".modal");
const navHeader = nav.getBoundingClientRect().height;

const stickyNav = function(entries, observer){
  const [entry] = entries
  if(!entry.isIntersecting){
    nav.classList.add("sticky");
  }else{
    nav.classList.remove("sticky");
  }
}

const obsOptions = {
  root:null,
  threshold: 0,
  //this is a box of 90px that will be applied 
  //outside of our target element in our case it is the header
  //with that the function will be executed 
  //before the threshold
  rootMargin: `-${navHeader}px`,
}

const headerObserver = new IntersectionObserver(stickyNav, obsOptions);
headerObserver.observe(header);

//REVEAL ELEMENT ON SCROLLING with the instersectionObserver API
const allSection = document.querySelectorAll(".section");
const revealSection = function(entries, observer){
  const [entry] = entries;
  entries.forEach((entry) =>{
    if(entry.isIntersecting){
      entry.target.classList.remove('section--hidden');
    }
    else{
      entry.target.classList.add('section--hidden');
    }
    
  });
  // observer.unobserve(entry.target);
}

const sectionObj = {
  root:null,
  threshold:0.2,
  
}
const sectionObserver = new IntersectionObserver(revealSection, sectionObj)
allSection.forEach((section) =>{
  sectionObserver.observe(section);
  section.classList.add("section--hidden");
}); 

//LAZY LoaDING IMAGES
const imgTargets = document.querySelectorAll("img[data-src]");

const loadImage = function(entries, observer){
  const [entry] = entries;
  const image = entry.target;
  if(!entry.isIntersecting) return;
  //replace the src attribute with data-src
  entry.target.src = entry.target.dataset.src;
  
  entry.target.addEventListener("load", function(){
    image.classList.remove("lazy-img");
  });
  observer.unobserve(entry.target);
}

const imageObject ={
  root:null,
  threshold:0,
  rootMargin: '200px',
}

const imgObserver = new IntersectionObserver(loadImage, imageObject);

imgTargets.forEach((img)=>{
  imgObserver.observe(img);
});


//BUILDING A SLIDER COMPONENT
const slidersFunc = function(){

let currSlide = 0;
const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slider");
const buttonLeft = document.querySelector(".slider__btn--left");
const buttonRight = document.querySelector(".slider__btn--right");
const dotContainer = document.querySelector(".dots");
const maxSlide = slides.length;
const createDots = function(){
  slides.forEach((_, i) =>{
    dotContainer.insertAdjacentHTML("beforeend",
     `<button class="dots__dot" data-slide="${i}"></button>`)
  });
}

const activateDots = function(slide){
  document.querySelectorAll(".dots__dot").forEach((dot)=>{
    dot.classList.remove("dots__dot--active");
  });

  document.querySelector(`.dots__dot[data-slide="${slide}"]`)
  .classList.add("dots__dot--active");
}

const goToSlide = function(slide){
  slides.forEach((el, i) => el.style.transform = `
  translateX(${100 * (i - slide)}%)`);
  
};

const nextSlide = function(){
  if(currSlide == maxSlide -1){
    currSlide = 0;
  }else{
    currSlide++;
  }
  goToSlide(currSlide);
  activateDots(currSlide);
}

const prevSlide = function(){
  if(currSlide === 0){
    currSlide = maxSlide -1;
  }else{
    currSlide--;
  }
  goToSlide(currSlide);
  activateDots(currSlide);
};

const init = function(){
  goToSlide(0);
  createDots();
  activateDots(0);
}
init();

buttonRight.addEventListener("click", nextSlide);
buttonLeft.addEventListener("click", prevSlide);

document.addEventListener("keydown", function(e){

  if(e.key === "ArrowLeft"){
    prevSlide();
  }
  e.key === "ArrowRight" && nextSlide();
});

dotContainer.addEventListener("click", function(e){
  if(e.target.classList.contains("dots__dot")){
    const curSlide = Number(e.target.dataset.slide);
    goToSlide(curSlide);
    activateDots(curSlide);
  }
});
};

slidersFunc();
// slider.style.overflow = 'visible';
// slider.style.transform = "scale(0.5) translateX(-800px)";

////////////////////##################PRACTICE PURPOSES#####3###////////////////////////////
btnScrollTo.addEventListener("click", function(e){
  //this part allows us to get the coordinate of the first section
  //we will need to scrool to
  // const s1coords = firstSection.getBoundingClientRect();
  // console.log(s1coords);
  // console.log('current scroll(X/y)', window.scrollX, window.scrollY);

  //this will show the height and the width of the part you can see on the screen
  // console.log('height/width viewport',
  //   document.documentElement.clientHeight, document.documentElement.clientWidth
  // );

  //scrolling
  // window.scrollTo(s1coords.left + window.scrollX, s1coords.top + window.scrollY);
  // window.scrollTo({
  //   left: s1coords.left + window.scrollX,
  //   top:s1coords.top + window.scrollY,
  //   behavior: 'smooth'
  // })

  // firstSection.scrollIntoView({behavior:"smooth"});
});
/////////////////////////////////////////

// const h1 = document.querySelector("h1");

// const alertH1 = function(e){
//   alert("Say hello to everythone here! Helloooooooooooooooo!");
//   //we can remove the vent from the h1 after the first execution
// }

// h1.addEventListener("mouseenter", alertH1);
// setTimeout(() =>  h1.removeEventListener("mouseenter", alertH1), 5000);

//this is another way to add event listeners to an element.
//with the help of on event element however, the addEventListener is better
//because it allows us to add multiple event listeners to the same event.
//****************************************************************** */
// h1.onmouseenter = function(e){
//   alert("Super you are reading the heading.");
// };

//generate a random interger between two values
// const randomInt = (min, max) =>    
//   Math.floor(Math.random() * (max - min + 1) + min);

// const randomColor = () => `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)},
// ${randomInt(0, 255)})`;


/////////////////////#############propagation##################/////////////////////////////
// document.querySelector(".nav__link").addEventListener("click", function(e){
//   this.style.backgroundColor = randomColor();
//   console.log("link", e.target, e.currentTarget);
//   //stop propagation
//   // e.stopPropagation();
// });

// document.querySelector(".nav__links").addEventListener("click", function(e){
//   this.style.backgroundColor = randomColor()
//   console.log("link", e.target, e.currentTarget);
// });

// document.querySelector(".nav").addEventListener("click", function(e){
//   this.style.backgroundColor = randomColor()
//   console.log("nav", e.target, e.currentTarget);
// });

// document.querySelector(".header").addEventListener("click", function(e){
//   this.style.backgroundColor = randomColor()
//   console.log("header", e.target, e.currentTarget);
// });


////////////////#############page navigation############///////////////////////////////
// document.querySelectorAll(".nav__link").forEach((link) =>{
//   link.addEventListener("click", function(e){
//     e.preventDefault();
//     //if we do this.href we will get the absolute url
//     //but the one below will just give us the href
//     const idEl = this.getAttribute('href');
//     console.log(idEl);
//     document.querySelector(idEl).scrollIntoView({behavior:'smooth'});
//   });
// });


////###############event delegation////////////////////////////
//1. Add event listener to common parent element
//2. Determine what element originated the event

// document.querySelector(".nav__links").addEventListener("click", function(e){
//   e.preventDefault();
//   //Matching strategy
//   if(e.target.classList.contains("nav__link")){
//     const idEl = e.target.getAttribute('href');
//     document.querySelector(idEl).scrollIntoView({behavior:'smooth'});
//   }
// });


//################DOM traversing
const h1El = document.querySelector("h1");

//###############going downwards: select child of the h1 element
console.log(h1El.querySelectorAll(".highlight"));

//################this will give us a node list
// console.log(h1El.childNodes);

//#############this will give us an htmlcollection
// console.log(h1El.children);

// h1El.lastElementChild.style.backgroundColor = 'orange';
// h1El.firstElementChild.style.color = "white";


//############going upwards: select parent of that h1 element

// console.log(h1El.parentNode);
// console.log(h1El.parentElement);

//###########Most of the time we actually need a parent element, which is not
// ##########a direct parent. Otherwise, we might need to find a parent element
// ##########no matter how far away it is in the DOM TREE
//##########FOR THAT WE HAVE THE CLOSEST METHOD TO HELP US WITH THAT.
// h1El.closest(".header").style.background = 'var(--gradient-secondary)';

//####################NB:
//#############CLOSEST is the opposit of querySelector
//###########closest finds the parent element no matter how
//#######far up it is in the DOM tree

//However, querySelector finds the children element
// no matter how deep it is in the DOM tree.


//##############GOING SIDEWAYS: select Siblings of an element
//We can only access direct siblings of an element,
// in order word, the previous and the next one.

// console.log(h1El.previousElementSibling);
// console.log(h1El.nextElementSibling);
// console.log(h1El.previousSibling);
// console.log(h1El.nextSibling);
// console.log(h1El.parentElement.children);

//an HTMLCOLLECTION is not an array
//BUT WE CAN SPEAK IT TO AN ARRAY
// [...h1El.parentElement.children].forEach(function(el){
//   if(el !== h1El){
//     el.style.transform = "scale(0.5)";
//   }
// });


///LIFE CYCLE DOM EVENTS

document.addEventListener("DOMContentLoaded", function(e){
  console.log("DOM tree created", e);
});

window.addEventListener("load", function(e){
  console.log("The page has been fully loaded!", e);
});

//###############Windows event when you try to close the page

// window.addEventListener("beforeunload", function(e){
//   e.preventDefault();
//   console.log(e);
//   e.returnValue = '';
// });














