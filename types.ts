import React from 'react';

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
  duration: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
}