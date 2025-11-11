// ESLint, Prettier, Dropdown and Carousel test

import "./styles.css";

// import { loadProjects, loadTasks } from './projects.js';

// Always load projects and tasks'
// loadProjects();
// loadTasks();

/***************************************************************************************
 Dropdown
 ***************************************************************************************/

const dropdownBtn = document.getElementById("btn");
const dropdownMenu = document.getElementById("dropdown");
const toggleArrow = document.getElementById("arrow");

// Toggle dropdown function
const toggleDropdown = function () {
  dropdownMenu.classList.toggle("show");
  toggleArrow.classList.toggle("arrow");
};

// Toggle dropdown open/close when dropdown button is clicked
dropdownBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  toggleDropdown();
});

// Close dropdown when dom element is clicked
document.documentElement.addEventListener("click", function () {
  if (dropdownMenu.classList.contains("show")) {
    toggleDropdown();
  }
});

/***************************************************************************************
 Carousel
 ***************************************************************************************/

const container = document.querySelector(".div-container");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".previous");
let currentIndex = 0;
var sliderInterval = "";
const slides = document.getElementsByClassName("slide");
const circles = document.getElementsByClassName("current");
const current1Circle = document.getElementById("current1");
const current2Circle = document.getElementById("current2");
const current3Circle = document.getElementById("current3");
const current4Circle = document.getElementById("current4");
const current5Circle = document.getElementById("current5");

const nextSlide = (inc) => {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.opacity = 0.4;
  }
  currentIndex=(currentIndex+slides.length+inc)%slides.length;
  slides[currentIndex].style.opacity = 1;
  switch(currentIndex) {
    case 0:
      clearCircleColours();
      current1Circle.style.backgroundColor  = "blue";
      break;
    case 1:
      clearCircleColours();
      current2Circle.style.backgroundColor  = "blue";
      break;    
    case 2:
      clearCircleColours();
      current3Circle.style.backgroundColor  = "blue";
      break;    
    case 3:
      clearCircleColours();
      current4Circle.style.backgroundColor  = "blue";
      break;    
    case 4:
      clearCircleColours();
      current5Circle.style.backgroundColor  = "blue";
      break;    
  }

  // "current" + currentIndex + "Circle".style.backgroundColor  = "blue";
}

// Use the current circles to highlight a slide
current1Circle.addEventListener("click", () => {
  let newIndex = 0 - currentIndex;
  clearCircleColours();
  current1Circle.style.backgroundColor  = "blue";
  nextSlide(newIndex);
});
current2Circle.addEventListener("click", () => {
  let newIndex = 1 - currentIndex;
  clearCircleColours();
  current2Circle.style.backgroundColor  = "blue";
  nextSlide(newIndex);
});
current3Circle.addEventListener("click", () => {
  let newIndex = 2 - currentIndex;
  clearCircleColours();
  current3Circle.style.backgroundColor  = "blue";
  nextSlide(newIndex);
});
current4Circle.addEventListener("click", () => {
  let newIndex = 3 - currentIndex;
  clearCircleColours();
  current4Circle.style.backgroundColor  = "blue";
  nextSlide(newIndex);
});
current5Circle.addEventListener("click", () => {
  let newIndex = 4 - currentIndex;
  clearCircleColours();
  current5Circle.style.backgroundColor  = "blue";
  nextSlide(newIndex);
});

function clearCircleColours () {
  for(let circle of circles){
    circle.style.backgroundColor = 'transparent';
  }
}

function autoSlide () {
  nextSlide(1);  
}

// Call the autoSlide function every 5 seconds to highlight the next slide
sliderInterval = setInterval(autoSlide, 5000);

// Highlight the next slide if next button clicked
nextBtn.addEventListener("click", () => {
  nextSlide(1);
})

// Highlight the previous slide if previous button clicked
prevBtn.addEventListener("click", () => {
  nextSlide(-1);
})

// Stop the auto slider if the mouse is over any of the slide elements
container.addEventListener("mouseover", (event) => {
  clearInterval(sliderInterval);
});

// Restart the auto slider if the mouse leaves the slide elements
container.addEventListener("mouseleave", (event) => {
  sliderInterval = setInterval(autoSlide, 5000);
});
