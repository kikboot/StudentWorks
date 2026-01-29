const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '/')));

// Define the path for storing data
const DATA_DIR = path.join(__dirname, 'data');
const REQUESTS_FILE = path.join(DATA_DIR, 'requests.json');

// Ensure data directory exists
async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR);
    } catch (err) {
        await fs.mkdir(DATA_DIR, { recursive: true });
        // Create initial empty requests file
        await fs.writeFile(REQUESTS_FILE, JSON.stringify([]));
    }
}

// Initialize data directory
ensureDataDir();

// Routes

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve admin panel
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin/index.html'));
});

// API Routes

// Get all requests
app.get('/api/requests', async (req, res) => {
    try {
        const data = await fs.readFile(REQUESTS_FILE, 'utf8');
        const requests = JSON.parse(data);
        res.json(requests);
    } catch (err) {
        console.error('Error reading requests:', err);
        res.status(500).json({ error: 'Failed to read requests' });
    }
});

// Get a specific request by ID
app.get('/api/requests/:id', async (req, res) => {
    try {
        const data = await fs.readFile(REQUESTS_FILE, 'utf8');
        const requests = JSON.parse(data);
        const request = requests.find(r => r.id === parseInt(req.params.id));
        
        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }
        
        res.json(request);
    } catch (err) {
        console.error('Error reading request:', err);
        res.status(500).json({ error: 'Failed to read request' });
    }
});

// Create a new request
app.post('/api/requests', async (req, res) => {
    try {
        // Validate required fields
        const requiredFields = ['fullName', 'telegram', 'diplomaTopic'];
        for (const field of requiredFields) {
            if (!req.body[field]) {
                return res.status(400).json({ error: `Field '${field}' is required` });
            }
        }
        
        // Read existing requests
        let data;
        try {
            data = await fs.readFile(REQUESTS_FILE, 'utf8');
        } catch (err) {
            // If file doesn't exist, create it with empty array
            data = '[]';
            await fs.writeFile(REQUESTS_FILE, data);
        }
        
        let requests = JSON.parse(data);
        
        // Create new request
        const newRequest = {
            id: requests.length > 0 ? Math.max(...requests.map(r => r.id)) + 1 : 1,
            fullName: req.body.fullName,
            telegram: req.body.telegram,
            email: req.body.email || '',
            diplomaTopic: req.body.diplomaTopic,
            technologies: req.body.technologies || [],
            projectType: req.body.projectType || '',
            features: req.body.features || [],
            contentSource: req.body.contentSource || '',
            deadline: req.body.deadline || '',
            budget: req.body.budget || '',
            additionalInfo: req.body.additionalInfo || '',
            referenceSites: req.body.referenceSites || '',
            status: 'new',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Add new request
        requests.push(newRequest);
        
        // Write back to file
        await fs.writeFile(REQUESTS_FILE, JSON.stringify(requests, null, 2));
        
        res.status(201).json(newRequest);
    } catch (err) {
        console.error('Error saving request:', err);
        res.status(500).json({ error: 'Failed to save request' });
    }
});

// Update a request
app.put('/api/requests/:id', async (req, res) => {
    try {
        const data = await fs.readFile(REQUESTS_FILE, 'utf8');
        let requests = JSON.parse(data);
        const requestId = parseInt(req.params.id);
        
        const requestIndex = requests.findIndex(r => r.id === requestId);
        if (requestIndex === -1) {
            return res.status(404).json({ error: 'Request not found' });
        }
        
        // Update the request
        const updatedRequest = {
            ...requests[requestIndex],
            ...req.body,
            id: requestId, // Ensure ID doesn't change
            updatedAt: new Date().toISOString()
        };
        
        requests[requestIndex] = updatedRequest;
        
        // Write back to file
        await fs.writeFile(REQUESTS_FILE, JSON.stringify(requests, null, 2));
        
        res.json(updatedRequest);
    } catch (err) {
        console.error('Error updating request:', err);
        res.status(500).json({ error: 'Failed to update request' });
    }
});

// Delete a request
app.delete('/api/requests/:id', async (req, res) => {
    try {
        const data = await fs.readFile(REQUESTS_FILE, 'utf8');
        let requests = JSON.parse(data);
        const requestId = parseInt(req.params.id);
        
        const requestIndex = requests.findIndex(r => r.id === requestId);
        if (requestIndex === -1) {
            return res.status(404).json({ error: 'Request not found' });
        }
        
        // Remove the request
        requests.splice(requestIndex, 1);
        
        // Write back to file
        await fs.writeFile(REQUESTS_FILE, JSON.stringify(requests, null, 2));
        
        res.json({ message: 'Request deleted successfully' });
    } catch (err) {
        console.error('Error deleting request:', err);
        res.status(500).json({ error: 'Failed to delete request' });
    }
});

// Get all projects (for portfolio filtering)
app.get('/api/projects', (req, res) => {
    // In a real implementation, this would read from a projects file
    // For now, return a static set of projects
    const projects = [
        {
            id: 1,
            title: 'Лендинг для диплома по Data Science',
            description: 'Интерактивная визуализация алгоритмов на D3.js',
            category: 'html-css',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'D3.js'],
            image: 'images/project1.png',
            githubUrl: '#',
            demoUrl: '#'
        },
        {
            id: 2,
            title: 'Многостраничник для диплома по Web-разработке',
            description: 'Современный интерфейс с адаптивной версткой',
            category: 'javascript',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Webpack'],
            image: 'images/project2.png',
            githubUrl: '#',
            demoUrl: '#'
        },
        {
            id: 3,
            title: 'Лендинг для диплома по UI/UX',
            description: 'Интерактивные прототипы и демонстрация процесса',
            category: 'nodejs',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express'],
            image: 'images/project3.png',
            githubUrl: '#',
            demoUrl: '#'
        }
    ];
    
    res.json(projects);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('StudentWorks server initialized successfully!');
});