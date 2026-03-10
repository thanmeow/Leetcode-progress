const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/get-stats', async (req, res) => {
    const { username } = req.body;
    const query = {
        query: `query userStats($username: String!) {
            matchedUser(username: $username) {
                submitStats { acSubmissionNum { difficulty count } }
            }
        }`,
        variables: { username }
    };

    try {
        const response = await axios.post("https://leetcode.com/graphql", query);
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch" });
    }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));