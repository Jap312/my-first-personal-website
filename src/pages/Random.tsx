import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { MapPin, Navigation, RefreshCw, ChevronLeft, Phone, Clock, Star } from 'lucide-react';

export default function Random() {
  const navigate = useNavigate();
  const { restaurants, selectedRestaurant, setSelectedRestaurant, currentLocation } = useAppStore();
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    if (!selectedRestaurant && restaurants.length > 0) {
      handleReselect();
    } else if (restaurants.length === 0) {
      navigate('/');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReselect = () => {
    setIsSpinning(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * restaurants.length);
      setSelectedRestaurant(restaurants[randomIndex]);
      setIsSpinning(false);
    }, 500);
  };

  const handleNavigate = () => {
    if (selectedRestaurant && currentLocation) {
      // Open AMap web navigation
      const url = `https://uri.amap.com/navigation?from=${currentLocation.lng},${currentLocation.lat},我的位置&to=${selectedRestaurant.location.lng},${selectedRestaurant.location.lat},${selectedRestaurant.name}&mode=walk&policy=1&src=mypage&coordinate=gaode&callnative=0`;
      window.open(url, '_blank');
    }
  };

  if (!selectedRestaurant) {
    return <div className="h-full bg-gray-50 flex items-center justify-center">加载中...</div>;
  }

  const imageUrl = selectedRestaurant.photos && selectedRestaurant.photos.length > 0 
    ? selectedRestaurant.photos[0] 
    : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80';

  const typeParts = selectedRestaurant.type ? selectedRestaurant.type.split(';') : [];
  const cuisine = typeParts.length > 1 ? typeParts[typeParts.length - 1] : '美食';

  return (
    <div className="flex flex-col h-full bg-gray-50 relative pb-24 overflow-y-auto">
      {/* Header */}
      <div className="absolute top-0 w-full z-20 flex justify-between items-center p-4">
        <button 
          onClick={() => navigate('/restaurants')} 
          className="w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white"
        >
          <ChevronLeft className="w-6 h-6 -ml-0.5" />
        </button>
      </div>

      {/* Big Image */}
      <div className="w-full h-64 relative bg-gray-200">
        <img 
          src={imageUrl} 
          alt={selectedRestaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-primary px-2 py-0.5 rounded text-xs font-medium">推荐</span>
            <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-xs font-medium">{cuisine}</span>
          </div>
          <h1 className="text-2xl font-bold line-clamp-2">{selectedRestaurant.name}</h1>
        </div>
      </div>

      {/* Details Card */}
      <div className="flex-1 p-4 -mt-2 relative z-10">
        <div className={`bg-white rounded-2xl shadow-sm p-5 space-y-5 transition-opacity duration-300 ${isSpinning ? 'opacity-50' : 'opacity-100'}`}>
          
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 mb-1">综合评分</span>
              <div className="flex items-center text-primary font-bold text-xl">
                <Star className="w-5 h-5 mr-1 fill-current" />
                {selectedRestaurant.rating}
              </div>
            </div>
            <div className="w-px h-10 bg-gray-100"></div>
            <div className="flex flex-col items-end">
              <span className="text-sm text-gray-500 mb-1">距离您</span>
              <div className="text-xl font-bold text-gray-800">
                {selectedRestaurant.distance} <span className="text-sm font-normal text-gray-500">m</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
              <span className="text-gray-700 leading-relaxed">{selectedRestaurant.address}</span>
            </div>
            
            {selectedRestaurant.phone && (
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{selectedRestaurant.phone}</span>
              </div>
            )}

            {selectedRestaurant.opening_hours && (
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{selectedRestaurant.opening_hours}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 p-4 z-20 pb-8">
        <div className="flex space-x-3">
          <button
            onClick={handleReselect}
            disabled={isSpinning}
            className="flex-1 py-3.5 bg-orange-100 text-primary rounded-xl font-bold text-base flex items-center justify-center hover:bg-orange-200 transition-colors active:scale-[0.98]"
          >
            <RefreshCw className={`w-5 h-5 mr-2 ${isSpinning ? 'animate-spin' : ''}`} />
            换一个
          </button>
          <button
            onClick={handleNavigate}
            className="flex-1 py-3.5 bg-green-500 text-white rounded-xl font-bold text-base flex items-center justify-center hover:bg-green-600 transition-colors active:scale-[0.98] shadow-lg shadow-green-500/20"
          >
            <Navigation className="w-5 h-5 mr-2" />
            开始导航
          </button>
        </div>
      </div>
    </div>
  );
}
