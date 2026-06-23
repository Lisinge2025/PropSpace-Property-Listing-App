import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Property from '../models/Property.js';

/**
 * Dev seed: creates a demo agent + a handful of listings.
 * Run with: npm run seed
 */
const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
];

async function seed() {
  await connectDB();

  await Promise.all([User.deleteMany({}), Property.deleteMany({})]);

  const agent = await User.create({
    username: 'Alexander Sterling',
    email: 'demo@propspace.com',
    password: 'password123',
    phone: '+237 6 77 01 23 45',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  });

  // All listings sit in Buea, South-West Cameroon. Prices are in CFA francs.
  const listings = [
    {
      title: 'Azure Horizon Penthouse',
      description: 'A rare penthouse in Molyko with floor-to-ceiling glass and panoramic views of Mount Cameroon.',
      price: 450000,
      listingType: 'Rent',
      propertyType: 'Apartment',
      city: 'Molyko',
      bedrooms: 3,
      bathrooms: 2,
      area: 2400,
      status: 'Active',
    },
    {
      title: 'The Obsidian Duplex',
      description: 'Modern concrete-and-glass duplex with a private courtyard in Great Soppo.',
      price: 85000000,
      listingType: 'Sale',
      propertyType: 'House',
      city: 'Great Soppo',
      bedrooms: 4,
      bathrooms: 4,
      area: 4800,
      status: 'Active',
    },
    {
      title: 'Crystal Heights Studio',
      description: 'Bright, minimalist studio in the heart of Mile 17, walking distance to the motor park.',
      price: 90000,
      listingType: 'Rent',
      propertyType: 'Studio',
      city: 'Mile 17',
      bedrooms: 1,
      bathrooms: 1,
      area: 650,
      status: 'Pending',
    },
    {
      title: 'Student Haven Apartments',
      description: 'Cozy self-contained apartment ideal for students, a short walk from campus in Malingo.',
      price: 65000,
      listingType: 'Rent',
      propertyType: 'Apartment',
      city: 'Malingo',
      bedrooms: 2,
      bathrooms: 1,
      area: 900,
      status: 'Active',
    },
    {
      title: 'Hillside Family Villa',
      description: 'Spacious family home with a lush garden and fruit trees in quiet Bokwango.',
      price: 62000000,
      listingType: 'Sale',
      propertyType: 'House',
      city: 'Bokwango',
      bedrooms: 5,
      bathrooms: 3,
      area: 3600,
      status: 'Active',
    },
    {
      title: 'Bonduma Gate Townhouse',
      description: 'Newly built townhouse with secure parking and modern finishes at Bonduma Gate.',
      price: 250000,
      listingType: 'Rent',
      propertyType: 'House',
      city: 'Bonduma Gate',
      bedrooms: 3,
      bathrooms: 2,
      area: 1800,
      status: 'Active',
    },
    {
      title: 'Buea Town Heritage Home',
      description: 'Charming colonial-era home with character, set on a generous plot in Buea Town.',
      price: 48000000,
      listingType: 'Sale',
      propertyType: 'House',
      city: 'Buea Town',
      bedrooms: 4,
      bathrooms: 2,
      area: 2900,
      status: 'Active',
    },
    {
      title: 'OIC Executive Studio',
      description: 'Compact, fully-tiled executive studio with reliable water and power near OIC.',
      price: 75000,
      listingType: 'Rent',
      propertyType: 'Studio',
      city: 'OIC',
      bedrooms: 1,
      bathrooms: 1,
      area: 600,
      status: 'Active',
    },
    {
      title: 'Small Soppo Garden Apartment',
      description: 'Ground-floor apartment opening onto a shared garden in peaceful Small Soppo.',
      price: 120000,
      listingType: 'Rent',
      propertyType: 'Apartment',
      city: 'Small Soppo',
      bedrooms: 2,
      bathrooms: 2,
      area: 1100,
      status: 'Active',
    },
  ];

  await Property.insertMany(
    listings.map((l, i) => ({
      ...l,
      country: 'Cameroon',
      owner: agent._id,
      images: [DEMO_IMAGES[i % DEMO_IMAGES.length]],
    }))
  );

  console.log('[seed] Done. Login with demo@propspace.com / password123');
  await mongoose.connection.close();
}

seed().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});
