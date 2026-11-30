require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.FOURSQUARE_API_KEY;

const API_URL = 'https://places-api.foursquare.com/places/search';
const API_VERSION = '2025-06-17';

if (!API_KEY) {
    console.error('Missing Foursquare API key in .env');
    process.exit(1);
}

// Serve frontend files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/script.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'script.js'));
});

// Foursquare API endpoint
app.get('/api/places', async (req, res) => {

    const {
        near,
        fsq_category_ids,
        limit = 9
    } = req.query;

    // Validate location
    if (typeof near !== 'string' || !near.trim()) {
        return res.status(400).json({
            message: 'Location is required.'
        });
    }

    // Validate result limit
    const resultLimit = Number(limit);

    if (
        !Number.isInteger(resultLimit) ||
        resultLimit < 1 ||
        resultLimit > 50
    ) {
        return res.status(400).json({
            message: 'Limit must be between 1 and 50.'
        });
    }

    // Build Foursquare query parameters
    const params = new URLSearchParams({
        near: near.trim(),
        limit: String(resultLimit)
    });

    // Validate and apply category filtering
    if (fsq_category_ids !== undefined) {

        const validCategories =
            typeof fsq_category_ids === 'string' &&
            /^(?:\d{5}|[a-fA-F0-9]{24})(?:,(?:\d{5}|[a-fA-F0-9]{24}))*$/
                .test(fsq_category_ids);

        if (!validCategories) {
            return res.status(400).json({
                message: 'Invalid category IDs.'
            });
        }

        params.set(
            'fsq_category_ids',
            fsq_category_ids
        );
    }

    // Debugging
    console.log('------------------------------');
    console.log('Received location:', near);
    console.log('Received categories:', fsq_category_ids);
    console.log('Received limit:', resultLimit);
    console.log('Foursquare request:', params.toString());

    try {

        const response = await fetch(
            `${API_URL}?${params.toString()}`,
            {
                method: 'GET',

                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Accept': 'application/json',
                    'X-Places-Api-Version': API_VERSION
                },

                signal: AbortSignal.timeout(15000)
            }
        );

        console.log('API response status:', response.status);

        if (!response.ok) {

            const errorDetails = await response.text();

            console.error(
                'Foursquare API error:',
                response.status,
                errorDetails
            );

            return res.status(response.status).json({
                message: `Foursquare API error: ${response.status}`
            });
        }

        const data = await response.json();

        // Debug returned results
        console.log(
            'Number of results:',
            data.results?.length || 0
        );

        data.results?.forEach(place => {
            console.log(
                place.name,
                '-',
                place.categories?.map(category => category.name).join(', ')
            );
        });

        console.log('------------------------------');

        res.json(data);

    } catch (error) {

        console.error(
            'API request failed:',
            error.message
        );

        res.status(502).json({
            message: 'Unable to retrieve places.'
        });
    }
});

// Start server
const server = app.listen(PORT, '127.0.0.1');

server.on('listening', () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

server.on('error', error => {
    console.error('Server startup error:', error.message);
    process.exit(1);
});