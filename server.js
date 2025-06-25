import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __filename and __dirname equivalent in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Serve static files from the Vite build output (dist folder)
app.use(express.static(path.join(__dirname, 'dist')));

// The "catchall" handler: for any request that doesn't match a static file,
// send back the main index.html file. This is used for client-side routing.
app.get('/*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
