// Smooth scroll for navbar links
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name=this.name.value.trim();
  const email=this.email.value.trim();
  const message=this.message.value.trim();
  if(name==="" || email==="" || message===""){alert("Please fill all fields!"); return;}
  alert("Message sent successfully! (Simulated)");
  this.reset();
});
