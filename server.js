const http = require('http');

// Creating server
const server = http.createServer((req, res) => {

    // Parsing the full URL
    const fullUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = fullUrl.pathname;
    const searchParams = fullUrl.searchParams;

    // Default header
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Routes
    if (pathname === '/') {
        res.end('Welcome to Morrhtech School Server');

    } else if (pathname === '/about') {
        res.end('We teach programming at Morrhtech Solutions');

    } else if (pathname === '/courses') {
        res.end(`Our Courses:
1. Web Development
2. Cybersecurity
3. Data Analysis`);

    } else if (pathname === '/contact') {
        res.end('Contact us at Morrhtech Solutions');

    } else if (pathname === '/student') {
        res.end(`Student Name: John
Course: Node.js`);

    } else if (pathname === '/hello') {
        const name = searchParams.get('name') || 'Guest';
        res.end(`Hello ${name}`);

    } else {
        // 404 route
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page Not Found');
    }

});

// Start server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});