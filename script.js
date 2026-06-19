
const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item => {

  item.addEventListener("click", () => {

    menuItems.forEach(i => {
      i.classList.remove("active");
    });

    item.classList.add("active");

  });

});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.08)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });

});


const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

  let value = searchInput.value.toLowerCase();

  cards.forEach(card => {

    let title = card.querySelector("h3").innerText.toLowerCase();

    if(title.includes(value)){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

});