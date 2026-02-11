document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  let recipes = [];

  // Fetch the search index
  fetch('/search.json')
    .then(response => response.json())
    .then(data => {
      recipes = data;
    })
    .catch(error => {
      console.error('Error loading search index:', error);
    });

  // Handle search input
  searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase().trim();

    if (query.length < 2) {
      searchResults.classList.remove('active');
      searchResults.innerHTML = '';
      return;
    }

    const results = recipes.filter(recipe => {
      return recipe.title.toLowerCase().includes(query) ||
             recipe.category.toLowerCase().includes(query) ||
             recipe.excerpt.toLowerCase().includes(query) ||
             (recipe.tags && recipe.tags.some(tag => tag.toLowerCase().includes(query)));
    });

    displayResults(results);
  });

  // Display search results
  function displayResults(results) {
    if (results.length === 0) {
      searchResults.innerHTML = '<div class="search-result-item"><span class="result-title">No recipes found</span></div>';
      searchResults.classList.add('active');
      return;
    }

    const html = results.slice(0, 5).map(recipe => `
      <a href="${recipe.url}" class="search-result-item">
        <span class="result-title">${recipe.title}</span>
        <span class="result-category">${recipe.category}</span>
      </a>
    `).join('');

    searchResults.innerHTML = html;
    searchResults.classList.add('active');
  }

  // Close results when clicking outside
  document.addEventListener('click', function(e) {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove('active');
    }
  });

  // Handle keyboard navigation
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      searchResults.classList.remove('active');
      searchInput.blur();
    }
  });
});
