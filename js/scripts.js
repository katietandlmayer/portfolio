document.addEventListener("DOMContentLoaded", () => {


 const buttons = document.querySelectorAll('.card, .close-btn');


buttons.forEach(button => {
  button.addEventListener('click', function(event) {
    const divParent = this.parentElement?.closest('.pf-ex-tile');

    if (divParent.classList.contains("hover-none")) {
      divParent.classList.remove("col-12");
      divParent.classList.remove("hover-none");
      divParent.classList.add("hover-active");
      divParent.querySelector('.hide-hover').classList.remove("hide-hover");
    } else {
      divParent.classList.add("col-12");
      divParent.classList.add("hover-none");
      divParent.classList.remove("hover-active");
     this.querySelector('.hover-overlay').classList.add("hide-hover");

    };


   /* if (divParent.classList.contains("col-12")) {
     divParent.classList.remove("col-12");
     divParent.querySelector('.hide-hover').classList.remove("hide-hover");
   } else {
    divParent.classList.add("col-12");
    this.querySelector('.hover-overlay').classList.add("hide-hover");

}; */


  });
});



// end of js
});
