const mongoose = require('mongoose')
const cities = require('./cities')
const { places, descriptors } = require('./seedHelpers')
const Campground = require('../models/campground')
mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp-map')
    .then(() => {
        console.log("Database Connected");
    })
    .catch(err => {
        console.log("Connection Error");
        console.log(err);
    });

const sample = array => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            author: '5f5c330c2cd79d538f2c66d9',
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            geometry: {
                type: "Point",
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            },
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'This is a beautiful campground surrounded by nature. Perfect place to relax, enjoy fresh air, and spend quality time with friends and family. The location offers great views, peaceful environment, and easy access to nearby attractions.',
            price,
            images: [
                {
                    url: 'https://res.cloudinary.com/dlpon7494/image/upload/v1779987555/YelpCamp/wylbeydcr6mtfx5tlu3z.jpg',
                    filename: 'YelpCamp/wylbeydcr6mtfx5tlu3z'
                }
            ]
        })
        await camp.save()
    }
}
seedDB();