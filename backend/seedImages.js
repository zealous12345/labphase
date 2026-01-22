import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';

dotenv.config();

const imageMapping = {
  'Lamborghini': ['/caro1.png', '/caro2.png'],
  'Mercedes': ['/caro2.png', '/caro3.png'],
  'BMW': ['/caro3.png', '/caro4.png'],
  'Audi': ['/caro4.png', '/caro5.png'],
  'Porsche': ['/caro1.png', '/caro3.png'],
  'Toyota': ['/caro2.png', '/caro4.png'],
  'Honda': ['/caro3.png', '/caro5.png'],
  'Chevrolet': ['/caro1.png', '/caro4.png'],
  'Ford': ['/caro2.png', '/caro5.png'],
  'Mclaren': ['/caro1.png', '/caro5.png'],
};

async function seedImages() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sunny-motors', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    const cars = await Car.find();
    console.log(`Found ${cars.length} cars\n`);

    let updated = 0;
    for (const car of cars) {
      // Only update cars without images
      if (!car.images || car.images.length === 0) {
        let images = [];
        
        // Try to match by name or model
        for (const [key, imgArray] of Object.entries(imageMapping)) {
          if (car.name.includes(key) || car.model.includes(key)) {
            images = imgArray;
            break;
          }
        }

        // If still no match, use default images
        if (images.length === 0) {
          images = ['/caro1.png', '/caro2.png'];
        }

        car.images = images;
        await car.save();
        updated++;
        console.log(`✓ Updated: ${car.name} - Added ${images.length} images`);
      } else {
        console.log(`✓ ${car.name} - Already has ${car.images.length} images`);
      }
    }

    console.log(`\n✅ Complete! Updated ${updated} cars with images.`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedImages();
