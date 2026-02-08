//REVIEW bind method

const lufthansa = {
    airline:'lufthansa',
    iataCode: 'LH',
    bookings: [],
    book(flightNum, name){
        console.log(`${name} booked a seat on ${this
        .airline} flight ${this.iataCode} ${flightNum}`);
        this.bookings.push({flight:`${this.airline}${flightNum}`, name})
    }
};

const flightData = [582, "George Town"];
console.log(lufthansa);

const eurowings = {
    airline:'Eurowings',
    iataCode:'EW',
    bookings: [],
}

const swiss = {
    airline:"Splendjet Air Lines",
    iataCode:"SP-air",
    bookings: [],
}

lufthansa.book(456, "Wilkenson Dave");
lufthansa.book(234, "Sarah Dave");

// const euro = lufthansa.bind(eurowings);
// euro.bind(567, "son")

// const book = lufthansa.book;
// book(678, "Bob Dave")

// const bookEl = lufthansa.book.apply(eurowings);
// bookEl;


//call method
const book = lufthansa.book;
book.call(eurowings, 23, "Dave CR7");
console.log(eurowings);
book.call(lufthansa, 784, "Ramos");

//apply method

const Data = [562, "Marcelo Aviero"]
const Data1 = [782, "Sarah Boby"]
book.apply(eurowings, Data);
book.apply(swiss, Data1);

//instead of using the apply method we can simply use the call method
book.call(lufthansa, ...Data1);

//bind method

const bookEw = book.bind(eurowings);
const bookLf = book.bind(lufthansa);
bookEw(342, "Vinicius Bob");
bookLf(897, "Sonson Dave Bob");

const bookEw23 = book.bind(eurowings, 23);
bookEw23("Courtois");
bookEw23("Mbappe");


//WITH EVENT LISTENERS

lufthansa.planes = 300;
lufthansa.buyPlane = function(){
    console.log(this);
    this.planes++;
    console.log(this.planes);
}

document.querySelector(".btn--scroll-to")
.addEventListener("click", lufthansa.buyPlane.bind(lufthansa));


//partial application

const addTax = (rate, value) =>{
    return value + value * rate;
}

//the first value of the bind method is the this keyword
//if it does not used, we can add null in its place.
const addVAT = addTax.bind(null, 0.2);
console.log(addTax(0.1, 200));

// addVAT = value => value + value * 0.23
console.log(addVAT(1300));

function addTaxVal(percentage){
    return function(val){
        return val + val * percentage;
    }
};

const final = addTaxVal(0.2);
console.log(final(1300)); 

//****************************************************************************** */
const nav = document.querySelector(".nav");
const allLinks = document.querySelectorAll(".nav__link");
const btnScroll = document.querySelector(".btn--scroll-to");
const section1 = document.querySelector("#section--1");
const navLinks = document.querySelector(".nav__links");

const navOverFunction = function(e){
    if(e.target.classList.contains("nav__link")){
        const link = e.target;
        allLinks.forEach((el) =>{
            if(el!== link){
                el.style.opacity = this
            }else{
                el.style.opacity = this;
            }
        });
        const image = link.closest(".header").querySelector("img");
        image.style.opacity = this;
    }
}

nav.addEventListener("mouseover", navOverFunction.bind(0.5));
nav.addEventListener("mouseout", navOverFunction.bind(1));

btnScroll.addEventListener("click", (e)=>{
    e.preventDefault();
    section1.scrollIntoView({behavior:"smooth"});
});



navLinks.addEventListener("click", (e)=>{
    e.preventDefault();
    if(e.target.classList.contains("nav__link")){
        const id = e.target.getAttribute("href");
        document.querySelector(id).scrollIntoView({behavior:"smooth"});
    }
});


const operationTabs = document.querySelectorAll(".operations__tab");
const operationContents = document.querySelectorAll(".operations__content");
const operationContainer = document.querySelector(".operations__tab-container");


operationContainer.addEventListener("click", (e) =>{
    e.preventDefault();
    if(e.target.classList.contains("operations__tab")){
        const btnEl = e.target.closest(".operations__tab");
        const data = btnEl.dataset.tab;
        
        operationTabs.forEach((tab)=>{
            tab.classList.remove("operations__content--active");
        });

        operationContents.forEach((content) =>{
            content.classList.remove("operations__content--active");
        });

        document.querySelector(`.operations__content--${data}`).classList
        .add("operations__content--active");
    }
});


const header = document.querySelector(".header");
const navCoords = nav.getBoundingClientRect().height;

const ObserverFunction = function(entries, observer){
    const [entry] = entries;
    if(!entry.isIntersecting){
        nav.classList.add("sticky");
    }else{
        nav.classList.remove("sticky");
    }
}

const observerObject = {
    root:null,
    threshold:0,
    rootMargin: `-${navCoords}px`,
}
const navObserver = new IntersectionObserver(ObserverFunction, observerObject);
navObserver.observe(header);

const allSections = document.querySelectorAll(".section");

const sectionObserverFunction = function(entries, observer){
    const [entry] = entries;
    entries.forEach((entry) =>{
        if(entry.isIntersecting){
            entry.target.classList.remove("section--hidden");
        }else{
            entry.target.classList.add("section--hidden");
        }
    });

    // observer.unobserve(entry.target);
}

const sectionObsObject = {
    root:null,
    threshold: 0.2,
}

const newSectionObserver = new
 IntersectionObserver(sectionObserverFunction, sectionObsObject
);

// newSectionObserver.observe()
allSections.forEach((section)=>{
    newSectionObserver.observe(section);
    section.classList.add("section--hidden");
});

//building a slider component

const sliderContainer = document.querySelector(".slider");
const allSlides = document.querySelectorAll(".slide");
const btnLeft = document.querySelector(".slider__btn--left");
const btnRight = document.querySelector(".slider__btn--right");
const dotsContainer = document.querySelector(".dots");
let currSlide = 0
const maxSlide = allSlides.length;


const createDotsElement = function(){
    allSlides.forEach((_, i) =>{
        dotsContainer.insertAdjacentHTML("beforeend", 
        `<button class="dots__dot" data-slide=${i}></button>`);
    });
}

const activateDotsElement = function(slide){
    dotsContainer.querySelectorAll(".dots__dot").forEach((dot) =>{
        dot.classList.remove("dots__dot--active");
    });

    document.querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add("dots__dot--active");
}

const slideItem = function(slide){
    allSlides.forEach((element, i) =>{
        element.style.transform = `translateX(${100 * (i - slide)}%)`;
    });
}

const sliding = function(){
    const slideNext = function(){
        if(currSlide === maxSlide -1 ){
            currSlide = 0;
        }else{
            currSlide++;
        }
        slideItem(currSlide);
        activateDotsElement(currSlide);
    }

    const prevSlide = function(){
        if(currSlide === 0){
            currSlide = maxSlide -1;
        }else{
            currSlide--;
        }
        slideItem(currSlide);
        activateDotsElement(currSlide);
    }

    btnLeft.addEventListener("click", slideNext);
    btnRight.addEventListener("click", prevSlide);
}

sliding();

const initializeElement = function(){
    createDotsElement();
    slideItem(0);
}

initializeElement()

