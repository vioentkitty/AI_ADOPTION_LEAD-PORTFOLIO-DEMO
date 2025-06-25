import express from 'express'; // Changed from require()
import path from 'path';     // Changed from require()
import { fileURLToPath } from 'url'; // Added for __dirname equivalent

// Get __filename and __dirname equivalent in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Serve static files from the Vite build output (dist folder)
app.use(express.static(path.join(__dirname, 'dist'))); // Using the corrected __dirname

// Handles any requests that don't match the ones above
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html')); // Using the corrected __dirname and path
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
