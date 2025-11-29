const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  burger.classList.toggle('active');
});






const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

next.addEventListener('click' , function(){
    const items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click' , function(){
    const items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length -1])
})



// JavaScript for Testimonial Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    dots[i].classList.remove('active');
  });

  slides[index].classList.add('active');
  dots[index].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

// Dot navigation event
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    showSlide(currentSlide);
  });
});










const slider = document.getElementById('slider');
let index = 0;
const totalImages = slider.children.length;
const slideWidth = 100; // width as percentage

function startSlider() {
    setInterval(() => {
        index = (index + 1) % totalImages;
        slider.style.transform = `translateX(-${index * slideWidth}%)`;
    }, 3000); // Adjust the interval as needed
}

function openLightbox(src) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    lightboxImg.src = src;
    lightbox.style.display = "flex";
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    lightbox.style.display = "none";
}

document.addEventListener('DOMContentLoaded', startSlider);











// AI-Based Recommendation Engine Logic
function getRecommendations() {
  const eventType = document.getElementById('event-type').value;
  const recommendations = {
      fresher: ['Disco Theme', 'Auditorium Venue', 'DJ Services'],
      fest: ['Cultural Theme', 'Outdoor Stage', 'Catering Services'],
      farewell: ['Retro Theme', 'Banquet Hall', 'Photography Services'],
      sports: ['Sports Arena', 'Track & Field Rentals', 'Refreshment Stalls']
  };
  const result = recommendations[eventType] || [];
  document.getElementById('recommendations').innerHTML = '<ul>' + result.map(item => `<li>${item}</li>`).join('') + '</ul>';
}

// Real-Time Availability Checker Logic
function checkAvailability() {
  const date = document.getElementById('availability-date').value;
  if (date) {
      document.getElementById('availability-results').textContent = `Checking availability for ${date}...`;
      setTimeout(() => {
          document.getElementById('availability-results').textContent = 'Available options: Auditorium, Sports Ground, Banquet Hall.';
      }, 1000);
  } else {
      alert('Please select a date.');
  }
}

// Customizable Templates Logic
function downloadTemplate(templateType) {
  const links = {
      invitation: 'templates/invitation.pdf',
      itinerary: 'templates/itinerary.pdf',
      thankyou: 'templates/thankyou.pdf'
  };
  const link = document.createElement('a');
  link.href = links[templateType];
  link.download = `${templateType}_template.pdf`;
  link.click();
}









// JavaScript function to handle template downloads
function downloadTemplate(templateType) {
  let filePath = "";

  // Determine the file path based on the template type
  switch (templateType) {
      case 'invitation':
          filePath = "FM-IMG/collage templet  Invitation.jpg";
          break;
      case 'itinerary':
          filePath = "FM-IMG/Itinerary.webp";
          break;
      case 'budget':
          filePath = "FM-IMG/Budget.webp";
          break;
      default:
          alert("Invalid template type.");
          return;
  }

  // Create an invisible anchor element and trigger the download
  const link = document.createElement('a');
  link.href = filePath;
  link.download = filePath.substring(filePath.lastIndexOf('/') + 1); // Extract file name from path
  document.body.appendChild(link); // Append to the document
  link.click(); // Trigger the click event
  document.body.removeChild(link); // Remove from the document
}
