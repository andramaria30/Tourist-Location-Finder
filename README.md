# Tourist Location Finder

An interactive full-stack web application that helps users discover tourist attractions, landmarks, museums, restaurants, shops, and other interesting places around the world.

The application integrates with the Foursquare Places API to retrieve real location data and uses Leaflet.js with OpenStreetMap to display places on an interactive map.

## Overview

Tourist Location Finder is designed for travelers and explorers who want to discover interesting places in different cities.

Users can search for destinations, filter results by category, customize the number of results, and visualize individual locations on an interactive map.

The application uses a Node.js and Express backend to communicate with the Foursquare API, keeping API credentials private and resolving browser CORS restrictions.

## Features

### Core Functionality

- Search for places by city name or address.
- Filter results using Foursquare category identifiers.
- Customize the number of results between 1 and 50.
- Retrieve real location data from Foursquare.
- Display place names, categories, and addresses.
- View selected locations on an interactive map.
- Zoom in and out using map controls.
- Search using the Enter key.

### User Interface

- Responsive design for desktop, tablet, and mobile.
- Clean and intuitive search interface.
- Dynamic results grid.
- Category icons provided by Foursquare.
- Interactive location cards.
- Full-screen map modal.
- Loading indicators.
- User-friendly error messages.
- Hover effects and CSS transitions.

### Technical Features

- REST API integration.
- Asynchronous JavaScript using async/await.
- Node.js and Express backend.
- Server-side API authentication.
- Environment variables for API credentials.
- Dynamic DOM manipulation.
- JSON response handling.
- Input validation.
- Geographic coordinate validation.
- Lazy loading of category icons.
- Prevention of simultaneous search requests.
- Safe rendering using textContent.

## Technology Stack

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript
- Leaflet.js
- OpenStreetMap

### Backend

- Node.js
- Express.js
- dotenv
- Native Fetch API

### External Services

- Foursquare Places API
- OpenStreetMap Tiles
- Cloudflare CDN

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm
- Chrome Developer Tools

## Application Architecture

The application follows a client-server architecture.

```text
Frontend
HTML / CSS / JavaScript / Leaflet
            |
            | HTTP Request
            v
Backend
Node.js / Express
            |
            | Authenticated API Request
            v
Foursquare Places API
            |
            | JSON Response
            v
Backend
            |
            | JSON Response
            v
Frontend
Dynamic Results and Interactive Map
```

The frontend does not communicate directly with Foursquare.

Instead, it sends requests to the Express backend, which authenticates with Foursquare and returns the location data to the frontend.

This architecture keeps the API key out of the browser and avoids direct cross-origin API requests.

## API Integration

### Foursquare Places API

The application uses the updated Foursquare Places API to retrieve location information.

External API endpoint:

```text
https://places-api.foursquare.com/places/search
```

Internal backend endpoint:

```text
GET /api/places
```

### Query Parameters

| Parameter | Description |
|-----------|-------------|
| near | City name or location |
| limit | Maximum number of results (1-50) |
| fsq_category_ids | Optional category identifiers |

Example request:

```text
/api/places?near=Sibiu&limit=9
```

Example category-filtered request:

```text
/api/places?near=Sibiu&limit=9&fsq_category_ids=4bf58dd8d48988d12d941735
```

### Authentication

Authentication is handled exclusively by the backend.

The Foursquare API request includes the following headers:

```javascript
{
    'Authorization': `Bearer ${API_KEY}`,
    'Accept': 'application/json',
    'X-Places-Api-Version': '2025-06-17'
}
```

The API key is loaded from an environment variable and is never included in the frontend source code.

## API Key Security

API credentials are stored in a local `.env` file.

Example configuration:

```env
FOURSQUARE_API_KEY=your_api_key_here
PORT=3000
```

The `.env` file is excluded from Git using `.gitignore`.

```text
node_modules/
.env
```

This prevents sensitive API credentials from being uploaded to the public repository.

The Express server exposes only the required frontend files and the application API endpoint.

## OpenStreetMap and Leaflet

The application uses Leaflet.js to create interactive maps with OpenStreetMap tiles.

### Map Features

- Interactive geographic visualization.
- Location markers.
- Place name popups.
- Zoom controls.
- Automatic map centering.
- Dynamic marker updates.
- Responsive map container.
- OpenStreetMap attribution.

The map is initialized when the user selects a location.

No additional mapping API key is required for the current integration.

## File Structure

```text
tourist-location-finder/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
├── .env
└── node_modules/
```

### File Responsibilities

| File | Responsibility |
|------|----------------|
| index.html | Application structure and interface |
| style.css | Styling and responsive layout |
| script.js | Frontend logic and map interaction |
| server.js | Express backend and API communication |
| package.json | Project configuration and dependencies |
| package-lock.json | Dependency version management |
| .env | Private environment variables |
| .gitignore | Excludes sensitive and unnecessary files |
| README.md | Project documentation |

The `.env` file and `node_modules` directory are local files and are not included in the repository.

## Installation and Setup

### Requirements

- Node.js 20 or newer
- npm
- A valid Foursquare Service API Key
- A modern web browser
- Internet connection

### Step 1: Download the Project

Clone or download the repository from GitHub.

Open the project folder in Visual Studio Code.

### Step 2: Install Dependencies

Run:

```bash
npm install
```

This installs the required backend dependencies.

### Step 3: Obtain a Foursquare API Key

1. Visit the Foursquare Developer platform.
2. Sign in or create a developer account.
3. Create or select a project.
4. Open Service API Keys.
5. Generate a Service API Key.

Foursquare Developer:

https://foursquare.com/developer/

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

Add:

```env
FOURSQUARE_API_KEY=your_api_key_here
PORT=3000
```

Replace the placeholder with your own API key.

Never publish your API key on GitHub.

### Step 5: Start the Server

Run:

```bash
node server.js
```

The server should display:

```text
Server running at http://localhost:3000
```

### Step 6: Open the Application

Open the following address in your browser:

```text
http://localhost:3000
```

The application is served by Express.

Live Server is not required.

## How to Use

### Searching for Locations

1. Enter a city or address.
2. Select a category.
3. Choose the maximum number of results.
4. Click Search or press Enter.
5. Explore the returned locations.

Example destinations:

- Sibiu, Romania
- Paris, France
- New York, USA
- London, United Kingdom
- Rome, Italy

### Viewing a Location on the Map

1. Select a location from the results.
2. Click View on Map.
3. The interactive map opens.
4. A marker indicates the returned geographic coordinates.
5. Use the zoom controls to explore the surrounding area.
6. Close the map using the close button or Escape key.

## Search Categories

The application includes the following category filters:

- All Categories
- Landmarks & Outdoors
- Arts & Entertainment
- Tourist Attractions
- Museums
- Food & Drinks
- Shops
- Events

Category filtering uses the `fsq_category_ids` parameter.

The Tourist Attractions option combines multiple category identifiers, including monuments, historic sites, bridges, and museums.

The available results depend on Foursquare's data and category classification.

## Data Structure

Example place object returned by the Foursquare API:

```json
{
    "fsq_place_id": "example_place_id",
    "name": "Example Museum",
    "latitude": 45.7983,
    "longitude": 24.1256,
    "location": {
        "formatted_address": "Example address",
        "locality": "Sibiu",
        "country": "RO"
    },
    "categories": [
        {
            "fsq_category_id": "example_category_id",
            "name": "Museum",
            "icon": {
                "prefix": "https://example.com/icon_",
                "suffix": ".png"
            }
        }
    ]
}
```

The frontend extracts the relevant information and dynamically creates location cards.

## Key JavaScript Functions

### Frontend Functions

| Function | Responsibility |
|----------|----------------|
| fetchPlaces() | Requests location data from the backend |
| displayPlaces() | Dynamically generates location cards |
| showMap() | Initializes or updates the interactive map |
| showError() | Displays error messages |
| showStatus() | Displays loading and application status |
| createTextElement() | Creates DOM elements with safe text rendering |
| searchPlaces() | Validates input and manages search requests |

### Backend Responsibilities

The Express backend is responsible for:

- Serving frontend files.
- Reading environment variables.
- Validating search parameters.
- Validating category identifier formats.
- Creating Foursquare API requests.
- Authenticating requests.
- Processing API responses.
- Returning JSON data to the frontend.
- Handling API errors.
- Logging debugging information.

## Data Flow

1. The user enters a destination.
2. The frontend validates the input.
3. JavaScript sends a request to `/api/places`.
4. Express validates the request parameters.
5. The backend sends an authenticated request to Foursquare.
6. Foursquare returns location data in JSON format.
7. Express forwards the response to the frontend.
8. JavaScript dynamically generates location cards.
9. The user selects a location.
10. Leaflet displays the location on OpenStreetMap.

## Error Handling

The application handles common errors, including:

| Error | Description |
|-------|-------------|
| 400 | Invalid request parameters |
| 401 | Invalid or expired API credentials |
| 403 | Access denied |
| 429 | API request limit reached |
| 502 | External API or connection failure |

Additional validation includes:

- Empty location input.
- Invalid result limits.
- Invalid category identifier formats.
- Missing coordinates.
- Empty search results.
- Missing API credentials.

The application also uses a request timeout to prevent indefinitely waiting for an external API response.

## Debugging

The backend includes terminal logs that display:

- Requested location.
- Selected category identifiers.
- Requested result limit.
- API query parameters.
- HTTP response status.
- Number of returned results.
- Returned place names and categories.

These logs help identify API integration and filtering issues without displaying the API key in normal request logs.

## Responsive Design

The interface adapts to different screen sizes.

### Desktop

- Multi-column results grid.
- Flexible search controls.
- Large interactive map modal.

### Mobile and Tablet

- Responsive search fields.
- Adaptive card layout.
- Touch-friendly buttons.
- Responsive map dimensions.

## Performance Considerations

- Lightweight vanilla JavaScript frontend.
- No frontend framework required.
- Lazy loading of category icons.
- Map initialized only when needed.
- Limited number of API results.
- Prevention of overlapping search requests.
- Reusable Leaflet map instance.
- Server-side request timeout.

## Development Challenges

### API Migration

The original application used the legacy Foursquare Places API.

The application was updated to use the newer API endpoint, authentication headers, response structure, and category identifiers.

### CORS Restrictions

Direct browser requests to Foursquare were blocked by CORS restrictions.

The issue was resolved by introducing a Node.js and Express backend that communicates with Foursquare on behalf of the frontend.

### API Credential Protection

The original implementation stored API credentials in browser localStorage.

The updated architecture uses server-side environment variables to keep credentials private.

### Category Filtering

The original numeric category identifiers were rejected by the updated API.

Category filtering was migrated to alphanumeric identifiers using the `fsq_category_ids` parameter.

### Server Port Conflict

During development, multiple Node.js processes attempted to use port 3000.

The conflicting process was identified and stopped before restarting the updated server.

## Testing

### Manual Testing Checklist

- [x] Start the Express server.
- [x] Connect to the Foursquare API.
- [x] Retrieve real location data.
- [x] Display location cards.
- [x] Filter tourist attractions in Sibiu.
- [x] Open the interactive map.
- [x] Display location markers.
- [x] Diagnose API validation errors.
- [ ] Verify all remaining category filters.
- [ ] Test additional international destinations.
- [ ] Complete mobile browser testing.
- [ ] Complete public deployment testing.

## Troubleshooting

### Server Does Not Start

Verify that Node.js and npm are installed.

Install dependencies using:

```bash
npm install
```

Check whether the `.env` file exists and contains a valid API key.

### Port 3000 Is Already in Use

On Windows, identify the process using:

```powershell
netstat -ano | findstr :3000
```

Verify the process before stopping it.

Alternatively, configure a different port in the `.env` file.

### API Request Fails

- Verify the API key.
- Check the internet connection.
- Verify category identifiers.
- Check the Foursquare API response in the terminal.
- Verify account permissions and usage limits.

### Map Does Not Display

- Check the internet connection.
- Verify that Leaflet.js has loaded.
- Check whether the place has valid coordinates.
- Verify that OpenStreetMap tiles are accessible.

## Known Limitations

- Requires an internet connection.
- Requires a valid Foursquare API key.
- API usage is subject to account limits and pricing.
- Results depend on Foursquare's data availability.
- Category classification may occasionally return unexpected places.
- Category icons are displayed instead of actual location photographs.
- No authentication or user accounts.
- No saved favorites.
- No offline functionality.
- No API request caching.
- No application-level rate limiting yet.

## Deployment

The application currently runs locally using Node.js and Express.

Because it includes a backend, GitHub Pages alone cannot run the complete application.

A Node.js-compatible hosting environment is required for public deployment.

Before public deployment, additional protections should be implemented, including:

- Secure hosting environment variables.
- API request rate limiting.
- API usage monitoring.
- Deployment configuration.
- Production error handling.

## Future Enhancements

- Favorite locations and bookmarks.
- Advanced search filters.
- Multiple language support.
- Dark mode.
- Location autocomplete.
- Actual location photographs.
- Ratings and reviews.
- Route planning.
- Directions integration.
- Travel itinerary creation.
- Distance calculation.
- API caching.
- Automated testing.
- Public deployment.

## Concepts Demonstrated

- REST API integration
- Client-server architecture
- Asynchronous programming
- DOM manipulation
- Event handling
- JSON processing
- Backend development
- HTTP requests and status codes
- Environment variable management
- API credential protection
- CORS troubleshooting
- Responsive web design
- Interactive geographic visualization
- Debugging and problem-solving
- Git version control

## Portfolio Summary

Tourist Location Finder is a full-stack portfolio project built with HTML, CSS, vanilla JavaScript, Node.js, and Express.

The application demonstrates real-world API integration, backend communication, secure credential management, dynamic data rendering, category filtering, and interactive mapping.

The original frontend application was enhanced through API migration and the introduction of a backend architecture.

## Attribution

- Foursquare Places API — Location data.
- Leaflet.js — Interactive mapping library.
- OpenStreetMap — Map tiles and geographic information.
- Cloudflare CDN — External library delivery.

External services are subject to their respective terms of use.

---
na hai
**Tourist Location Finder**

Discover amazing places around the world.