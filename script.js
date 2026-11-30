document.addEventListener('DOMContentLoaded', function () {

    // DOM elements
    const locationInput = document.getElementById('locationInput');
    const categorySelect = document.getElementById('categorySelect');
    const limitInput = document.getElementById('limitInput');
    const searchButton = document.getElementById('searchButton');
    const resultsContainer = document.getElementById('resultsContainer');
    const errorContainer = document.getElementById('errorContainer');
    const mapContainer = document.getElementById('mapContainer');
    const mapClose = document.getElementById('mapClose');

    // Backend API endpoint
    const API_URL = '/api/places';

    // Display error messages
    function showError(message) {
        errorContainer.innerHTML = '';

        const errorBox = document.createElement('div');
        errorBox.className = 'error';
        errorBox.textContent = message;

        errorContainer.appendChild(errorBox);
    }

    // Display application status
    function showStatus(message) {
        resultsContainer.innerHTML = '';

        const status = document.createElement('div');
        status.className = 'loading';
        status.textContent = message;

        resultsContainer.appendChild(status);
    }

    // Fetch places through the backend
    async function fetchPlaces(location, category, limit) {

        showStatus('Searching for places...');
        errorContainer.innerHTML = '';

        const params = new URLSearchParams({
            near: location,
            limit: String(limit)
        });

        // Filter by Foursquare category IDs
        if (category) {
            params.set('fsq_category_ids', category);
        }

        try {

            const response = await fetch(
                `${API_URL}?${params.toString()}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Failed to retrieve places.'
                );
            }

            return Array.isArray(data.results)
                ? data.results
                : [];

        } catch (error) {

            showError(error.message);
            resultsContainer.innerHTML = '';

            console.error('API error:', error);

            return null;
        }
    }

    // Create text elements safely
    function createTextElement(className, value) {

        const element = document.createElement('div');

        element.className = className;
        element.textContent = value;

        return element;
    }

    // Display places
    function displayPlaces(places) {

        resultsContainer.innerHTML = '';

        if (places.length === 0) {
            showStatus(
                'No places found. Try a different location or category.'
            );
            return;
        }

        places.forEach(place => {

            const name = place.name || 'Unknown place';

            const address =
                place.location?.formatted_address ||
                place.location?.address ||
                place.location?.locality ||
                'Address not available';

            const categories =
                place.categories?.map(category => category.name)
                    .filter(Boolean)
                    .join(', ') ||
                'Category not available';

            const lat = place.latitude ??
                place.geocodes?.main?.latitude;

            const lng = place.longitude ??
                place.geocodes?.main?.longitude;

            // Create place card
            const placeCard = document.createElement('div');
            placeCard.className = 'place-card';

            // Create image container
            const placeImage = document.createElement('div');
            placeImage.className = 'place-image';

            const icon = place.categories?.[0]?.icon;

            if (icon?.prefix && icon?.suffix) {

                const img = document.createElement('img');

                img.src = `${icon.prefix}88${icon.suffix}`;
                img.alt = categories;
                img.loading = 'lazy';

                img.addEventListener('error', function () {
                    placeImage.textContent = 'Image not available';
                });

                placeImage.appendChild(img);

            } else {

                placeImage.textContent = 'No Image Available';
            }

            // Create place details
            const placeDetails = document.createElement('div');
            placeDetails.className = 'place-details';

            const placeName = createTextElement(
                'place-name',
                name
            );

            const placeCategory = createTextElement(
                'place-category',
                categories
            );

            const placeAddress = createTextElement(
                'place-address',
                address
            );

            // Create map button
            const placeButtons = document.createElement('div');
            placeButtons.className = 'place-buttons';

            const viewMapButton = document.createElement('button');
            viewMapButton.className = 'view-map';
            viewMapButton.textContent = 'View on Map';

            const validCoordinates =
                Number.isFinite(lat) &&
                Number.isFinite(lng) &&
                lat >= -90 &&
                lat <= 90 &&
                lng >= -180 &&
                lng <= 180;

            viewMapButton.disabled = !validCoordinates;

            if (!validCoordinates) {
                viewMapButton.textContent = 'Map unavailable';
            }

            viewMapButton.addEventListener('click', function () {

                if (validCoordinates) {
                    showMap(lat, lng, name);
                }
            });

            // Assemble place card
            placeButtons.appendChild(viewMapButton);

            placeDetails.appendChild(placeName);
            placeDetails.appendChild(placeCategory);
            placeDetails.appendChild(placeAddress);
            placeDetails.appendChild(placeButtons);

            placeCard.appendChild(placeImage);
            placeCard.appendChild(placeDetails);

            resultsContainer.appendChild(placeCard);
        });
    }

    // Initialize Leaflet map
    let map;
    let marker;

    function showMap(lat, lng, name) {

        if (typeof L === 'undefined') {
            showError('The map library could not be loaded.');
            return;
        }

        mapContainer.style.display = 'flex';

        if (!map) {

            map = L.map('map').setView([lat, lng], 15);

            L.tileLayer(
                'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                {
                    attribution:
                        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                    maxZoom: 19
                }
            ).addTo(map);

        } else {

            map.setView([lat, lng], 15);
        }

        // Remove previous marker
        if (marker) {
            map.removeLayer(marker);
        }

        const popupContent = document.createElement('strong');
        popupContent.textContent = name;

        // Add new marker
        marker = L.marker([lat, lng])
            .addTo(map)
            .bindPopup(popupContent)
            .openPopup();

        setTimeout(function () {

            map.invalidateSize();
            map.setView([lat, lng], 15);

        }, 100);
    }

    // Close map
    mapClose.addEventListener('click', function () {
        mapContainer.style.display = 'none';
    });

    // Close map using Escape
    document.addEventListener('keydown', function (event) {

        if (event.key === 'Escape') {
            mapContainer.style.display = 'none';
        }
    });

    // Search functionality
    async function searchPlaces() {

        const location = locationInput.value.trim();
        const category = categorySelect.value;
        const limit = Number(limitInput.value || 9);

        if (!location) {
            showError('Please enter a location.');
            return;
        }

        if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
            showError('Please enter a result limit between 1 and 50.');
            return;
        }

        if (searchButton.disabled) {
            return;
        }

        searchButton.disabled = true;
        searchButton.textContent = 'Searching...';

        try {

            const places = await fetchPlaces(
                location,
                category,
                limit
            );

            if (places !== null) {
                displayPlaces(places);
            }

        } finally {

            searchButton.disabled = false;
            searchButton.textContent = 'Search';
        }
    }

    // Search button event
    searchButton.addEventListener('click', searchPlaces);

    // Search using Enter key
    locationInput.addEventListener('keydown', function (event) {

        if (event.key === 'Enter') {
            searchPlaces();
        }
    });

});