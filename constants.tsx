import React from 'react';
import { Scissors, Car, Accessibility, Baby, CheckCircle, Bath } from 'lucide-react';
import { Service, Review, Amenity } from './types';

export const BUSINESS_INFO = {
  name: "Classic Cuts Barber Shop",
  phone: "+1 (555) 123-4567",
  address: "123 Heritage Lane, Downtown",
  mapLink: "https://maps.app.goo.gl/o7nvgRyFwxgMGQeA8",
  hours: {
    weekdays: "9:00 AM - 8:00 PM",
    saturday: "9:00 AM - 6:00 PM",
    sunday: "10:00 AM - 4:00 PM"
  }
};

export const SERVICES: Service[] = [
  {
    id: '1',
    name: "Classic Haircut",
    price: "$35",
    description: "Consultation, precision cut, hot towel finish, and styling.",
    duration: "45 min"
  },
  {
    id: '2',
    name: "Beard Trim & Shape",
    price: "$25",
    description: "Beard sculpting with razor line-up and beard oil application.",
    duration: "30 min"
  },
  {
    id: '3',
    name: "The Royal Shave",
    price: "$40",
    description: "Traditional straight razor shave with hot lather and essential oils.",
    duration: "45 min"
  },
  {
    id: '4',
    name: "Kids Cut",
    price: "$25",
    description: "Patient and friendly service for children under 12.",
    duration: "30 min"
  },
  {
    id: '5',
    name: "The Full Works",
    price: "$65",
    description: "Haircut, beard trim, shampoo, and facial massage.",
    duration: "75 min"
  },
  {
    id: '6',
    name: "Senior Cut",
    price: "$28",
    description: "Classic styling for our distinguished older gentlemen.",
    duration: "30 min"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    name: "James Robinson",
    rating: 5,
    comment: "Best fade in town. The accessibility for my wheelchair was effortless. Highly recommend!",
    date: "2023-10-15"
  },
  {
    id: '2',
    name: "Sarah Miller",
    rating: 5,
    comment: "Took my 5-year-old here. They were so patient and good with kids. We'll be back!",
    date: "2023-11-02"
  },
  {
    id: '3',
    name: "Mike Chen",
    rating: 4,
    comment: "Great atmosphere and solid haircut. The online booking would be a nice addition.",
    date: "2023-11-20"
  },
  {
    id: '4',
    name: "David Thompson",
    rating: 5,
    comment: "Old school vibes with modern skills. The hot towel shave is a must.",
    date: "2023-12-05"
  }
];

export const AMENITIES: Amenity[] = [
  {
    id: '1',
    name: "Wheelchair Accessible Entrance",
    icon: <Accessibility className="w-6 h-6" />,
    description: "Ramp access and wide doorways for easy entry."
  },
  {
    id: '2',
    name: "Accessible Parking",
    icon: <Car className="w-6 h-6" />,
    description: "Designated spaces right in front of the shop."
  },
  {
    id: '3',
    name: "Accessible Restroom",
    icon: <Bath className="w-6 h-6" />,
    description: "Spacious restroom with grab bars."
  },
  {
    id: '4',
    name: "Good for Kids",
    icon: <Baby className="w-6 h-6" />,
    description: "Booster seats and a patient, friendly team."
  },
  {
    id: '5',
    name: "Restroom Available",
    icon: <CheckCircle className="w-6 h-6" />,
    description: "Clean facilities available for all customers."
  }
];