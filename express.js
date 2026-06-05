const express = require('express')
const app = express()
const port = 4000

// সংশোধিত মিডলওয়্যার
app.use(function (req, res, next) {
    // CORS হেডার সেট করা হচ্ছে
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");

    // রেসপন্স পুরোপুরি কমপ্লিট হওয়ার পর এই অংশটি রান করবে
    res.on('finish', () => {
        console.log(`Middleware executed: ${req.url} ${req.method}`);
        // আধুনিক নিয়মে res.statusCode ব্যবহার করা হয়েছে
        console.log(`response statusCode: ${res.statusCode}`);
    });

    next(); // রিকোয়েস্টটিকে রাউট হ্যান্ডলারে পাঠানো হচ্ছে
});



app.get('/', (req, res) => {
    res.send('Hello World Express!')
})

app.get('/profile', (req, res) => {
    res.send('Hello Profile!')
})
app.get('/contact', (req, res) => {
    res.send('Hello Contactsss!')
})
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})