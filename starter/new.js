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
const allSections = document.querySelectorAll(".section")
const footer = document.querySelector(".footer");
const message = document.createElement("div");



message.classList.add("cookie-message")
let content = "We use cookies to improve functionality and analytics"
message.innerHTML = `${content}.<button class="btn btn--close--cookie">Got it!</button>`;
footer.after(message);


document.querySelector(".btn--close--cookie").addEventListener("click", ()=>{
    message.remove();
});

btnScrollTo.addEventListener("click", function(e){
    firstSection.scrollIntoView({ behavior: "smooth"});
});

const openModal = function(e){
    e.preventDefault();
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
}

const closeModal = function(e){
    e.preventDefault();
    modal.classList.add("hidden");
    overlay.classList.add("hidden")
}

overlay.addEventListener("click", closeModal)

btnsOpenModal.forEach((btn) =>{
    btn.addEventListener("click", openModal)
});

btnCloseModal.addEventListener("click", closeModal)
document.addEventListener("keydown", (e) =>{
    if(e.key === "Escape" && !modal.classList.contains("hidden")){
      closeModal();
    }
});


///////////////////////PAGE NAVIGATION--event delegation/////////////////////////

//####BEST SOLUTION
document.querySelector(".nav__links").addEventListener("click", function(e){
    e.preventDefault();
    if(e.target.classList.contains("nav__link")){
        const anchor = document.querySelector(e.target.getAttribute("href"));
        anchor.scrollIntoView({behavior:"smooth"});
    };
});

//####SOLUTION#1
// document.querySelectorAll(".nav__link").forEach((el)=>{
//     el.addEventListener("click", function(e){
//         e.preventDefault();
//         const anchor = document.querySelector(this.getAttribute("href"))
//         anchor.scrollIntoView({behavior:"smooth"});
//     });
// });

///////////////////////////////TABBED COMPONENT/////////////////////////////////

tabContainer.addEventListener("click", function(e){
    e.preventDefault();

    const clicked = e.target.closest(".operations__tab");

    if(!clicked) return;

    tabs.forEach((tab) =>{
        tab.classList.remove("operations__tab--active");
    });

    clicked.classList.add("operations__content--active");

    tabscontent.forEach((content) =>{
        content.classList.remove("operations__content--active")
    });

    document.
    querySelector(`.operations__content--${clicked.dataset.tab}`).
    classList.add("operations__content--active");

});

//////////////HOW TO PASS ARGUMENTS TO EVENT HANDLERS///////////////////////

const handleHover = function(e){
    if(e.target.classList.contains("nav__link")){
        const link = e.target;
        const siblings = link.closest(".nav").querySelectorAll(".nav__link");
        const logo = link.closest(".nav").querySelector("img");
        siblings.forEach(el => {
            if(el !== link){
                el.style.opacity  = this;
            }
        });
        logo.style.opacity = this;
    }
}


nav.addEventListener("mouseover", handleHover.bind(0.5))
nav.addEventListener("mouseout", handleHover.bind(1));


////////////STICKY NAVIGATION//////////////////////////
// const initialCoords = firstSection.getBoundingClientRect();
// window.addEventListener("scroll", function(e){
//     if(window.scrollY > initialCoords.top){
//         nav.classList.add("sticky");
//     }else{
//         nav.classList.remove("sticky");
//     }
// });

///////INTERSECTION OBSERVER API//////////////////////////////

// const obsCallback = function(entries, observer){
//     entries.forEach(entry =>{
//         console.log(entry);
//     })
// }

// const obsOptions = {
//     root:null,
//     threshold: [0, 0.2]
// }

// const observer = new IntersectionObserver(obsCallback, obsOptions)
// observer.observe(firstSection);

const header = document.querySelector(".header");
const navHeight = nav.getBoundingClientRect().height;

const stickyNav = function(entries){
    const [entry] = entries;
    if(!entry.isIntersecting){
        nav.classList.add("sticky");
    }else{
        nav.classList.remove("sticky");
    }
}

const headerOption = {
    root:null,
    threshold:0,
    rootMargin: `-${navHeight}px`,
}
const headerObserver = new IntersectionObserver(stickyNav, headerOption)
headerObserver.observe(header)


/////////////////////////////REVEAL sections ON SCROLLING///////////////////


const revealSection = function(entries, observer){
    //the will prevent the bug on reloading the
    //  page so the section will still remain visible
    entries.forEach(entry =>{
        if(!entry.isIntersecting) return; 
        entry.target.classList.remove("section--hidden");
        observer.unobserve(entry.target);
    });
}

const revealOption = {
    root:null,
    threshold:0.15,
}

const sectionObsever = new IntersectionObserver(revealSection, revealOption)

allSections.forEach(function(section){
    section.classList.add("section--hidden");
    sectionObsever.observe(section);
})

//////////////////////////LAZY LOADING IMAGES//////////////////////////////
const imgTargets = document.querySelectorAll("img[data-src]");

const loadImage = function(entries, observer){
    const [entry] = entries;

    if(!entry.isIntersecting) return;
    entry.target.src = entry.target.dataset.src;
    entry.target.addEventListener("load", function(e){
        entry.target.classList.remove("lazy-img");
    });
    observer.unobserve(entry.target);
}

const imageOption = {
    root:null,
    threshold:0,
    rootMargin: '220px'
}

const imgObserver = new IntersectionObserver(loadImage, imageOption)

imgTargets.forEach((img) =>{
    imgObserver.observe(img);
})

/////////////////////SLIDER COMPONENT//////////////////////////////////////

const sliderFunctionality = function(){

const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slider");
const sliderRight = document.querySelector(".slider__btn--right");
const sliderLeft = document.querySelector(".slider__btn--left");

let currSlide = 0;
const maxSlide = slides.length;
let dotContainer = document.querySelector(".dots")


const activateDot = function(slide){
    document.querySelectorAll(".dots__dot").forEach((dot)=>{
        dot.classList.remove("dots__dot--active");
    });
    document.querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add("dots__dot--active")
}

const createDots = function(){
    slides.forEach(function(_, i){
        dotContainer.insertAdjacentHTML('beforeend', 
        `<button class="dots__dot" data-slide="${i}"></button>`);
    });
};


dotContainer.addEventListener("click", function(e){
    if(e.target.classList.contains("dots__dot")){
        const currSlide = Number(e.target.dataset.slide);
        goToSlide(currSlide);
        activateDot(currSlide)
    }
});

const goToSlide = function(slide){
    slides.forEach((s, i) => s.style.transform = `translateX(${100 * (i - slide)}%)`);
}

const init = function(){
    goToSlide(0);
    createDots();
    activateDot(0)
}

init();

const nextSlide = function(){
    
    if(currSlide === maxSlide - 1){
        currSlide = 0;
    }else{
        currSlide++;
    }
    goToSlide(currSlide);
    activateDot(currSlide)
}

const prevSlide = function(){
    if(currSlide === 0){
        currSlide = maxSlide -1;

    }else{
        currSlide--;
    }
    goToSlide(currSlide);
    activateDot(currSlide)
}

sliderRight.addEventListener("click", nextSlide);
sliderLeft.addEventListener("click", prevSlide);


document.addEventListener("keydown", function(e){
    if(e.key === 'ArrowLeft') prevSlide();
    if(e.key === "ArrowRight") nextSlide();
});

}
sliderFunctionality();

document.addEventListener("DOMContentLoaded", function(e){
    console.log("Dom tree built!");
});

window.addEventListener("load", function(e){
    console.log("page fully loaded.");
});




// window.addEventListener("beforeunload", function(e){
//     e.preventDefault()
//     console.log(e);
//     e.returnValue = '';
// })

/////////////////////////////////DOM TRAVERSING////////////////////////////

// const h1 = document.querySelector("h1");

//going downwards: child
// console.log(h1.querySelectorAll(".highlight"));
// console.log(h1.children);
// console.log(h1.firstElementChild);
// h1.firstElementChild.style.color = "red";
// h1.lastElementChild.style.color = "yellow";

// going upwards: parents
// console.log(h1.parentNode);
// console.log(h1.parentElement);
// h1.closest('.header').style.background = 'var(--gradient-secondary)';

//going sideways:siblings
// console.log(h1.previousElementSibling);
// h1.nextElementSibling.style.background = 'var(--color-primary)';
// console.log(h1.previousSibling);
// console.log(h1.parentElement.children);
// [...h1.parentElement.children].forEach((el)=>{
//     if(el !== h1){
//         el.addEventListener("click", (e)=>{
//             console.log("Bonjou tout moun.");
//         });
//     }
// })
/////////////////////////////PRACTICE CODE//////////////////////////
// const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
// const randomColor = () =>`rgb(${randomInt(0, 255)}, ${randomInt(0, 255)},${randomInt(0, 255)})`

// document.querySelector(".nav__link").addEventListener("click", function(e){
//     this.style.backgroundColor = randomColor();
//     console.log("Link", e.target, e.currentTarget);
//     // e.stopPropagation();
// });

// document.querySelector(".nav__links").addEventListener("click", function(e){
//     this.style.backgroundColor = randomColor();
//     console.log("Container", e.target, e.currentTarget);
    
//     // stop propagation
//     // e.stopPropagation();
// });

// document.querySelector(".nav").addEventListener("click", function(e){
//     this.style.backgroundColor = randomColor();
//     console.log("Nav", e.target.currentTarget);
// }, true);

// btnScrollTo.addEventListener("click", function(e){
// const s1coords = firstSection.getBoundingClientRect();
    // window.scrollTo({left: s1coords.left + window.scrollX, 
    //     top:s1coords.top + window.scrollY, behavior:"smooth"});

//     const s1coords = firstSection.getBoundingClientRect();
//     console.log(s1coords);
//     console.log(e.target.getBoundingClientRect());
//     console.log('current scroll(xy)', window.scrollX, window.scrollY);
//     console.log('height/width viewport', document.documentElement.clientHeight,
//         document.documentElement.clientWidth
//     );
// });

// const h1 = document.querySelector("h1");

// h1.addEventListener("mouseenter", (e)=>{
//     alert("Event has appened on the heading");
// });

// const alertH1 = function (e){
//     alert("Event has appened on the heading!!");
// };

// h1.addEventListener("mouseenter", alertH1);

// setTimeout(() =>{
//     h1.removeEventListener("mouseenter", alertH1);
// }, 3000);








  



