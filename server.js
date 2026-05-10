const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/download', async (req, res) => {

    try {

        const { url } = req.body;

        if (!url) {
            return res.json({
                status: 'error',
                message: 'URL missing'
            });
        }

        /*
        IMPORTANT

        Ye unofficial API use kar rahi hai.
        Future mein change ho sakti hai.
        */

        const api = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`;

        const response = await axios.get(api);

        if (!response.data || !response.data.data) {
            return res.json({
                status: 'error',
                message: 'Video not found'
            });
        }

        const video = response.data.data.play;

        return res.json({
            status: 'success',
            video: video
        });

    } catch (err) {

        return res.json({
            status: 'error',
            message: 'Server error'
        });

    }

});

app.get('/', (req, res) => {
    res.send('RedNote API Running');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server running');
});