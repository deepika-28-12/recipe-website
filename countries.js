const countries = [
  { name: "Indian", image: "indian.jpg" },
  { name: "Chinese", image: "chinese.jpg" },
  { name: "Japanese", image: "japanese.jpg" },
  { name: "Korean", image: "korian.jpg" },
  { name: "American", image: "american.jpg" },
  { name: "African", image: "african.jpg" },
  { name: "European", image: "europeian.jpg" },
];

const countryList = document.getElementById('country-list');

countries.forEach(country => {
  const card = document.createElement('div');
  card.className = 'country-card';
  card.innerHTML = `
    <img src="${country.image}" alt="${country.name}" />
    <div class="overlay">${country.name}</div>
  `;
  card.addEventListener('click', () => {
    window.location.href = `recipes.html?country=${encodeURIComponent(country.name)}`;
  });
  countryList.appendChild(card);
});
