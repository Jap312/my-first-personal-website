import React from 'react';
import { MapPin, Star } from 'lucide-react';
import { Restaurant } from '@/store/useAppStore';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: Props) {
  // Extract cuisine type from "餐饮服务;中餐厅;火锅"
  const typeParts = restaurant.type ? restaurant.type.split(';') : [];
  const cuisine = typeParts.length > 1 ? typeParts[typeParts.length - 1] : '美食';

  const imageUrl = restaurant.photos && restaurant.photos.length > 0 
    ? restaurant.photos[0] 
    : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex hover:shadow-md transition-shadow h-28">
      <div className="w-28 h-full flex-shrink-0 bg-gray-200">
        <img 
          src={imageUrl} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-3 flex flex-col justify-between flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h3 className="text-base font-bold text-gray-800 truncate pr-2" title={restaurant.name}>
            {restaurant.name}
          </h3>
          <div className="flex items-center flex-shrink-0 text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs font-medium">
            <Star className="w-3 h-3 mr-0.5 fill-current" />
            <span>{restaurant.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-xs text-gray-500 mt-1">
          <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
          <span className="truncate">{restaurant.address}</span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md truncate max-w-[100px]">
              {cuisine}
            </span>
          </div>
          <div className="text-xs font-medium text-gray-400">
            {restaurant.distance}m
          </div>
        </div>
      </div>
    </div>
  );
}
