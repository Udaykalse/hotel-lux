const dots = document.querySelectorAll(".dot");
const hotelImage = document.getElementById("hotel-image");

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    const index = dot.getAttribute("data-index");
    hotelImage.src = `images/${index}.webp`;

    // Animation effect
    hotelImage.classList.add("zoom");
    setTimeout(() => hotelImage.classList.remove("zoom"), 800);

    // Active dot change
    dots.forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
  });
});
