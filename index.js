let visibleCount = 6;
let showingAll = false;

function renderCountries(limit) {
  const countryList = document.getElementById("country-list");
  countryList.innerHTML = ""; // Clear previous countries

  countries.slice(0, limit).forEach((country) => {
    const div = document.createElement("div");
    div.className = "country-card";
    div.innerHTML = `
      <img src="${country.image}" alt="${country.name}" />
      <div class="overlay">${country.name}</div>
    `;
    div.addEventListener("click", () => {
      // handle country click here
    });
    countryList.appendChild(div);
  });
}

const moreBtn = document.getElementById("more-button");

moreBtn.addEventListener("click", () => {
  if (showingAll) {
    // Show fewer countries
    visibleCount = 6;
    moreBtn.textContent = "More";
  } else {
    // Show all countries
    visibleCount = countries.length;
    moreBtn.textContent = "Show Less";
  }
  showingAll = !showingAll;
  renderCountries(visibleCount);
});

// Initial render
renderCountries(visibleCount);
