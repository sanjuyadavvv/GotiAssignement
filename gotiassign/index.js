
const tabs = document.querySelectorAll(".tabs button");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});


const ratingGroups = document.querySelectorAll(".rating");

ratingGroups.forEach(group => {
  const stars = group.querySelectorAll(".star");

  stars.forEach(star => {
    star.addEventListener("click", () => {
      const value = star.getAttribute("data-value");

      stars.forEach(s => {
        s.classList.remove("active");
        if (s.getAttribute("data-value") <= value) {
          s.classList.add("active");
        }
      });
    });
  });
});


const productCards = document.querySelectorAll(".card img");

productCards.forEach(card => {
  card.addEventListener("click", () => {
    let recent = JSON.parse(localStorage.getItem("recent")) || [];
    const src = card.src;

    if (!recent.includes(src)) {
      recent.unshift(src);
      if (recent.length > 4) recent.pop();
    }

    localStorage.setItem("recent", JSON.stringify(recent));
  });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});



document.querySelectorAll(".tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.cat;
    window.location.href = `category.html?type=${category}`;
  });
});
