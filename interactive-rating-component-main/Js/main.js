const openModal = document.querySelector(".sumbbit");
const Modal = document.querySelector(".modal");

openModal.addEventListener("click", (e)=>{
  e.preventDefault();
  Modal.classList.add("modal--show")
});



