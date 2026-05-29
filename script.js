function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}

function openInstagram(){
  window.open(
    "https://instagram.com/vedant_bhosale17",
    "_blank"
  );
}

function sendMail(){
  window.location.href =
    "mailto:vedantbhosale833@gmail.com";
}

function callMe(){
  window.location.href =
    "tel:+919767421617";
}