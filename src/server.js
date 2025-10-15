const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const mainRouter = require('./routes/main.routes');

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use('/api', mainRouter);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}-port`);
});