const right = document.querySelector(".slider-arrow-right");
const left = document.querySelector(".slider-arrow-left");
const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".slider-dot");
const accordion_header = document.querySelectorAll(".accordion-header");
const accordion_content = document.querySelectorAll(".accordion-content");
const pluss = document.querySelectorAll(".pluss");
const tab_btn = document.querySelectorAll(".tab-btn");
const tab_content = document.querySelectorAll(".tab-content");
const tooltip = document.querySelectorAll(".tooltip");
const tooltip_text = document.querySelectorAll(".tooltip-text");

let currentSlide = 0;

function updateSlider() {
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      dot.classList.add("dot-active");
    } else {
      dot.classList.remove("dot-active");
    }
  });
}

right.addEventListener("click", function () {
  currentSlide++;
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  updateSlider();
});

left.addEventListener("click", function () {
  currentSlide--;
  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }
  updateSlider();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", function () {
    currentSlide = index;
    updateSlider();
  });
});

// Frrjhltjy
const accordion_contents = document.querySelectorAll(".accordion-content");
const accordion_headers = document.querySelectorAll(".accordion-header");
if (accordion_headers.length > 0 && accordion_contents.length > 0) {
  accordion_headers.forEach((accordion, index) => {
    accordion.addEventListener("click", function () {
      accordion_contents.forEach((content, contentIndex) => {
        if (contentIndex !== index) {
          content.style.maxHeight = null;
          accordion_headers[contentIndex].classList.remove("active");
        }
      });
      const content = accordion_contents[index];
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        this.classList.remove("active");
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
        this.classList.add("active");
      }
    });
    accordion_contents[index].style.maxHeight = null;
  });
}


tab_btn.forEach((tab, index) => {
  tab.addEventListener("click", function () {
    // Убираем активный класс у всех кнопок
    tab_btn.forEach((btn) => {
      btn.classList.remove("active");
    });
    
    // Добавляем активный класс текущей кнопке
    this.classList.add("active");
    
    // Скрываем все контенты
    tab_content.forEach((content) => {
      content.style.display = "none";
    });
    
    // Показываем соответствующий контент
    if (tab_content[index]) {
      tab_content[index].style.display = "block";
    }
  });
});

tooltip.forEach((tool, index) => {
  tool.addEventListener("mouseenter", function () {
    tooltip_text[index].style.display = "block";
  });

  tool.addEventListener("mouseleave", function () {
    tooltip_text[index].style.display = "none";
  });
});
