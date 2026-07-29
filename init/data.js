const sampleListings = [
{
    title: "Cozy Beachfront Cottage",
    description: "Charming cottage with direct beach access and peaceful sunset views.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        filename: "cozy-beachfront-cottage.jpg"
    },
    price: 120,
    location: "Goa",
    country: "India"
},
{
    title: "Modern Studio Apartment",
    description: "Minimalist studio in the city center, perfect for solo travelers.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
        filename: "modern-studio-apartment.jpg"
    },
    price: 90,
    location: "Bangalore",
    country: "India"
},
{
    title: "Luxury Hill Resort Stay",
    description: "Premium hilltop stay with scenic valley views and fresh air.",
    category: "mountains",
    image: {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        filename: "luxury-hill-resort-stay.jpg"
    },
    price: 200,
    location: "Shimla",
    country: "India"
},
{
    title: "Desert Safari Camp",
    description: "Authentic desert experience with camel rides and cultural shows.",
    category: "camping",
    image: {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        filename: "desert-safari-camp.jpg"
    },
    price: 150,
    location: "Jaisalmer",
    country: "India"
},
{
    title: "Lake View Apartment",
    description: "Modern apartment overlooking a peaceful lake and gardens.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        filename: "lake-view-apartment.jpg"
    },
    price: 140,
    location: "Udaipur",
    country: "India"
},
{
    title: "Forest Treehouse",
    description: "Unique treehouse surrounded by dense forest and wildlife sounds.",
    category: "domes",
    image: {
        url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
        filename: "forest-treehouse.jpg"
    },
    price: 170,
    location: "Wayanad",
    country: "India"
},
{
    title: "Royal Heritage Haveli",
    description: "Experience royal living with antique interiors and hospitality.",
    category: "castles",
    image: {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        filename: "royal-heritage-haveli.jpg"
    },
    price: 180,
    location: "Jaipur",
    country: "India"
},
{
    title: "Snow Mountain Chalet",
    description: "Warm and cozy chalet with stunning snow-covered mountain views.",
    category: "mountains",
    image: {
        url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
        filename: "snow-mountain-chalet.jpg"
    },
    price: 210,
    location: "Gulmarg",
    country: "India"
},
{
    title: "Backwater Houseboat",
    description: "Relax and unwind on a private houseboat through scenic backwaters.",
    category: "boats",
    image: {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        filename: "backwater-houseboat.jpg"
    },
    price: 190,
    location: "Alleppey",
    country: "India"
},
{
    title: "Glass Hill Cabin",
    description: "Modern glass cabin with breathtaking sunrise and valley views.",
    category: "domes",
    image: {
        url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
        filename: "glass-hill-cabin.jpg"
    },
    price: 220,
    location: "Ooty",
    country: "India"
},
{
    title: "Urban Loft Apartment",
    description: "Stylish loft located near shopping hubs and cafes.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
        filename: "urban-loft-apartment.jpg"
    },
    price: 110,
    location: "Delhi",
    country: "India"
},
{
    title: "Beach Shack Retreat",
    description: "Simple and cozy shack right on the beach for a peaceful escape.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        filename: "beach-shack-retreat.jpg"
    },
    price: 80,
    location: "Gokarna",
    country: "India"
},
{
    title: "Riverside Cottage",
    description: "Peaceful riverside stay with scenic walking trails nearby.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
        filename: "riverside-cottage.jpg"
    },
    price: 130,
    location: "Rishikesh",
    country: "India"
},
{
    title: "Luxury Penthouse Suite",
    description: "Top-floor penthouse with skyline views and modern interiors.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1502672023488-70e25813eb80",
        filename: "luxury-penthouse-suite.jpg"
    },
    price: 250,
    location: "Mumbai",
    country: "India"
},
{
    title: "Eco Bamboo Hut",
    description: "Sustainable bamboo hut stay surrounded by greenery.",
    category: "domes",
    image: {
        url: "https://images.unsplash.com/photo-1470165510625-cb9c5b2b9b8f",
        filename: "eco-bamboo-hut.jpg"
    },
    price: 95,
    location: "Meghalaya",
    country: "India"
},
{
    title: "Tea Garden Bungalow",
    description: "Relax among lush tea plantations with scenic surroundings.",
    category: "farms",
    image: {
        url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
        filename: "tea-garden-bungalow.jpg"
    },
    price: 150,
    location: "Darjeeling",
    country: "India"
},
{
    title: "Island Beach Villa",
    description: "Private villa with pool and beach access for luxury stays.",
    category: "amazing-pools",
    image: {
        url: "https://images.unsplash.com/photo-1501117716987-c8e1ecb210a9",
        filename: "island-beach-villa.jpg"
    },
    price: 300,
    location: "Andaman",
    country: "India"
},
{
    title: "Cliffside Retreat",
    description: "Beautiful cliffside stay with panoramic ocean views.",
    category: "mountains",
    image: {
        url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
        filename: "cliffside-retreat.jpg"
    },
    price: 210,
    location: "Varkala",
    country: "India"
},
{
    title: "Heritage Fort Stay",
    description: "Live like royalty in a restored fort with modern comforts.",
    category: "castles",
    image: {
        url: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
        filename: "heritage-fort-stay.jpg"
    },
    price: 240,
    location: "Jodhpur",
    country: "India"
},
{
    title: "Minimalist Smart Home",
    description: "Fully automated smart home with modern design.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d09",
        filename: "minimalist-smart-home.jpg"
    },
    price: 160,
    location: "Hyderabad",
    country: "India"
},
{
    title: "Countryside Farm Stay",
    description: "Experience village life with organic food and open spaces.",
    category: "farms",
    image: {
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
        filename: "countryside-farm-stay.jpg"
    },
    price: 100,
    location: "Punjab",
    country: "India"
},
{
    title: "Hilltop Sunset Villa",
    description: "Romantic villa offering breathtaking sunset views.",
    category: "mountains",
    image: {
        url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
        filename: "hilltop-sunset-villa.jpg"
    },
    price: 1980,
    location: "Lonavala",
    country: "India"
},
{
    title: "Luxury Forest Resort",
    description: "Premium resort surrounded by lush forests and wildlife.",
    category: "mountains",
    image: {
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b",
        filename: "luxury-forest-resort.jpg"
    },
    price: 2160,
    location: "Jim Corbett",
    country: "India"
},
{
    title: "Seaside Studio Flat",
    description: "Comfortable seaside flat with easy beach access.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        filename: "seaside-studio-flat.jpg"
    },
    price: 1220,
    location: "Pondicherry",
    country: "India"
},
{
    title: "Traditional Kerala Homestay",
    description: "Authentic Kerala-style home with warm hospitality.",
    category: "rooms",
    image: {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        filename: "traditional-kerala-homestay.jpg"
    },
    price: 1110,
    location: "Kochi",
    country: "India"
}
];

module.exports = { data : sampleListings};