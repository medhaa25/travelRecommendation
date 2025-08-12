document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById('travel-container'); // You'll need a div with this ID in HTML
  let travelData = null;

  function createCard(name, imgUrl, desc) {
    const card = document.createElement('div');
    card.classList.add('travel-card');
    card.innerHTML = `
      <img src="${imgUrl}" alt="${name}">
      <h3>${name}</h3>
      <p>${desc}</p>
    `;
    return card;
  }

  function handleSearch() {
    if (!travelData) {
      container.innerHTML = "<p>Data is still loading. Please try again.</p>";
      return;
    }

    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    container.innerHTML = '';

    if (!query) {
      container.innerHTML = '<p>Please enter a keyword.</p>';
      return;
    }

    let results = [];

if (query.includes('beach')) {
  results = [...travelData.beaches];
} else if (query.includes('temple')) {
  results = [...travelData.temples];
} else if (query.includes('country')) {
  // If user types 'country', show all cities from all countries
  travelData.countries.forEach(country => {
    results.push(...country.cities);
  });
} else {
  // Match by city names
  travelData.countries.forEach(country => {
    country.cities.forEach(city => {
      if (city.name.toLowerCase().includes(query)) {
        results.push(city);
      }
    });
  });
}



    if (results.length > 0) {
      results.forEach(item => {
        container.appendChild(createCard(item.name, item.imageUrl, item.description));
      });
    } else {
      container.innerHTML = '<p>No matching results found.</p>';
    }
  }

  function handleClear() {
    document.getElementById('searchInput').value = '';
    container.innerHTML = '';
  }

  document.getElementById('search-btn').addEventListener('click', handleSearch);
  document.getElementById('clear-btn').addEventListener('click', handleClear);

  fetch('travel_recommendation_api.json')
    .then(response => {
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      return response.json();
    })
    .then(data => {
      travelData = data;
      console.log("Fetched Data Ready:", travelData);
    })
    .catch(error => console.error("Error fetching travel data:", error));
});
