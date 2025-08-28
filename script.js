document.addEventListener('DOMContentLoaded', () => {
    // 1. Get references to the HTML elements
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const searchResults = document.getElementById('search-results');
    const bookNowBtn = document.querySelector('.book-now-btn');

    // 2. Define a simple dataset for search
    const destinations = [
        { name: 'Paris', description: 'The City of Love and Lights. Perfect for a romantic getaway.' },
        { name: 'Tokyo', description: 'A vibrant mix of traditional culture and futuristic technology.' },
        { name: 'New York', description: 'The city that never sleeps. Known for its landmarks and cultural diversity.' },
        { name: 'London', description: 'Steeped in history with world-class museums and iconic sights.' },
        { name: 'Rome', description: 'A treasure trove of ancient history and delicious food.' }
    ];

    // 3. Handle the search button click
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase().trim();
        searchResults.textContent = ''; // Clear previous results

        if (query) {
            const result = destinations.find(dest => dest.name.toLowerCase() === query);

            if (result) {
                searchResults.textContent = `Found: ${result.name} - ${result.description}`;
            } else {
                searchResults.textContent = `Sorry, no results found for "${searchInput.value}". Try Paris, Tokyo, or Rome!`;
            }
        } else {
            searchResults.textContent = 'Please enter a destination to search.';
        }
    });

    // 4. Handle the "Book Now" button click
    bookNowBtn.addEventListener('click', () => {
        alert('Thank you for your interest! Your booking inquiry has been received.');
    });
});