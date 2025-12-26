import express from 'express';
import pageRoutes from './src/routes/pageRoutes.js';

const app = express();

app.use(express.json());
app.use('/', pageRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));