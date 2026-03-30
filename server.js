const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.url} - ${new Date().toLocaleTimeString()}`);
    next();
});

function checkApiKey(req, res, next) {
    if (req.query.api_key === "bank-secret-123") {
        return next();
    }
    return res.status(401).send("აკრძალულია: არასწორი გასაღები");
}

function validateTransaction(req, res, next) {
    const { toUser, amount } = req.body;

    if (!toUser) {
        return res.status(400).send("ადრესატი უცნობია!");
    }

    if (typeof amount !== 'number' || amount <= 0) {
        return res.status(400).send("თანხა უნდა იყოს დადებითი!");
    }

    next();
}

app.post('/transfer', checkApiKey, validateTransaction, (req, res) => {
    res.json({
        status: "success",
        message: "თანხა გადარიცხულია წარმატებით!"
    });
});

app.use((req, res) => {
    res.status(404).send("გვერდი ვერ მოიძებნა 🤷‍♂️");
});

app.listen(3000, () => console.log("Server running on port 3000"));