import { PlaceHolderImages } from './placeholder-images';

type VehicleImage = {
  id: string;
  url: string;
  hint: string;
};

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Convertible' | 'Truck' | 'Electric';
  seats: number;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Gasoline' | 'Diesel' | 'Electric';
  pricePerDay: number;
  description: string;
  features: string[];
  image: VehicleImage;
  drivetrain: 'RWD' | 'FWD' | 'AWD' | '4WD';
  engineSize: number; // in Liters
}

const getImage = (id: string): VehicleImage => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return {
      id: 'default',
      url: 'https://picsum.photos/seed/default/600/400',
      hint: 'car',
    };
  }
  return { id, url: image.imageUrl, hint: image.imageHint };
};

export const vehicles: Vehicle[] = [
  {
    id: '1',
    make: 'Honda',
    model: 'CR-V',
    year: 2023,
    type: 'SUV',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 75,
    description: 'A reliable and spacious SUV, perfect for family trips and comfortable city driving. Features the latest safety technology.',
    features: ['Bluetooth', 'Backup Camera', 'Apple CarPlay'],
    image: getImage('suv-1'),
    drivetrain: 'AWD',
    engineSize: 1.5,
  },
  {
    id: '2',
    make: 'BMW',
    model: '3 Series',
    year: 2024,
    type: 'Sedan',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 120,
    description: 'Experience luxury and performance with the latest BMW 3 Series. A joy to drive, with a premium interior and powerful engine.',
    features: ['Leather Seats', 'Sunroof', 'Navigation', 'Harman Kardon Sound'],
    image: getImage('sedan-1'),
    drivetrain: 'RWD',
    engineSize: 2.0,
  },
  {
    id: '3',
    make: 'Volkswagen',
    model: 'Golf',
    year: 2023,
    type: 'Hatchback',
    seats: 5,
    transmission: 'Manual',
    fuel: 'Gasoline',
    pricePerDay: 60,
    description: 'The classic hatchback, known for its practicality and fun-to-drive nature. Easy to park and great on gas.',
    features: ['Bluetooth', 'Apple CarPlay', 'Android Auto'],
    image: getImage('hatchback-1'),
    drivetrain: 'FWD',
    engineSize: 1.4,
  },
  {
    id: '4',
    make: 'Ford',
    model: 'Mustang',
    year: 2024,
    type: 'Convertible',
    seats: 4,
    transmission: 'Manual',
    fuel: 'Gasoline',
    pricePerDay: 150,
    description: 'Feel the wind in your hair with this iconic American muscle car. The Ford Mustang convertible is all about style and power.',
    features: ['Convertible Top', 'Premium Sound System', 'Leather Seats'],
    image: getImage('convertible-1'),
    drivetrain: 'RWD',
    engineSize: 5.0,
  },
  {
    id: '5',
    make: 'Ford',
    model: 'F-150',
    year: 2023,
    type: 'Truck',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 110,
    description: 'For when you need to haul, tow, or just command the road. The F-150 is tough, capable, and surprisingly comfortable.',
    features: ['Towing Package', 'Bed Liner', '4x4'],
    image: getImage('truck-1'),
    drivetrain: '4WD',
    engineSize: 3.5,
  },
  {
    id: '6',
    make: 'Toyota',
    model: 'RAV4',
    year: 2023,
    type: 'SUV',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 80,
    description: 'A best-selling SUV that combines practicality with Toyota\'s legendary reliability. Perfect for any adventure.',
    features: ['All-Wheel Drive', 'Backup Camera', 'Lane Assist'],
    image: getImage('suv-2'),
    drivetrain: 'AWD',
    engineSize: 2.5,
  },
  {
    id: '7',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2024,
    type: 'Sedan',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 135,
    description: 'A statement of elegance and sophistication. The C-Class offers a smooth ride, cutting-edge tech, and a luxurious cabin.',
    features: ['Leather Seats', 'Ambient Lighting', 'Navigation', 'Sunroof'],
    image: getImage('sedan-2'),
    drivetrain: 'RWD',
    engineSize: 2.0,
  },
  {
    id: '8',
    make: 'Tesla',
    model: 'Model 3',
    year: 2024,
    type: 'Electric',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Electric',
    pricePerDay: 140,
    description: 'Join the electric revolution. The Tesla Model 3 offers instant acceleration, a minimalist interior, and impressive range.',
    features: ['Autopilot', 'Large Touchscreen', 'Glass Roof'],
    image: getImage('electric-1'),
    drivetrain: 'AWD',
    engineSize: 0,
  },
   {
    id: '9',
    make: 'Kia',
    model: 'Telluride',
    year: 2024,
    type: 'SUV',
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    pricePerDay: 95,
    description: 'A large, stylish SUV with three rows of seating. The Kia Telluride is packed with features and perfect for large families or groups.',
    features: ['7-Seater', 'Apple CarPlay', 'Smart Cruise Control'],
    image: getImage('suv-3'),
    drivetrain: 'AWD',
    engineSize: 3.8,
  },
];

export const makes: string[] = vehicles.map(v => v.make);
export const types: string[] = vehicles.map(v => v.type);
export const drivetrains: string[] = [...new Set(vehicles.map(v => v.drivetrain))];
export const transmissions: string[] = [...new Set(vehicles.map(v => v.transmission))];
