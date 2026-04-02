import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import RestaurantCard from '@/components/RestaurantCard';
import { ChevronLeft, Utensils } from 'lucide-react';
import { searchRestaurants } from '@/api/mapService';

type TabType = 'restaurant' | 'milktea' | 'dessert';

const TABS = [
  { id: 'restaurant', label: '餐厅', keyword: '餐厅|美食' },
  { id: 'milktea', label: '奶茶店', keyword: '奶茶|饮品|果汁' },
  { id: 'dessert', label: '甜品下午茶', keyword: '甜品|下午茶|蛋糕|烘焙|咖啡' },
] as const;

export default function RestaurantList() {
  const navigate = useNavigate();
  const { currentLocation, restaurants, setRestaurants, setSelectedRestaurant } = useAppStore();
  
  const [activeTab, setActiveTab] = useState<TabType>('restaurant');
  const [isLoading, setIsLoading] = useState(false);
  const [radius, setRadius] = useState<number>(500); // 增加距离筛选状态

  useEffect(() => {
    if (!currentLocation) {
      navigate('/');
      return;
    }

    const fetchData = async () => {
      setIsLoading(true);
      const activeKeyword = TABS.find(t => t.id === activeTab)?.keyword || '餐厅|美食';
      try {
        // 使用用户选择的半径范围，默认是 500 米
        const results = await searchRestaurants(currentLocation.lat, currentLocation.lng, activeKeyword, radius);
        setRestaurants(results);
      } catch (error) {
        console.error('Fetch error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentLocation, activeTab, radius, navigate, setRestaurants]);

  const handleRandomPick = () => {
    if (restaurants.length === 0) return;
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    setSelectedRestaurant(restaurants[randomIndex]);
    navigate('/result');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 relative pb-24">
      {/* Header and Tabs container */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-100 shadow-sm pb-2">
        {/* Header */}
        <div className="px-4 py-3 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors shrink-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold text-gray-800 truncate px-2 flex-1 text-center">{currentLocation?.address || '周边发现'}</h1>
          <div className="w-10 shrink-0"></div> {/* Spacer to center the title */}
        </div>

        {/* Tabs */}
        <div className="px-4 pt-1 pb-2 flex gap-6 overflow-x-auto no-scrollbar">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`pb-2 px-1 relative transition-colors whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'text-primary font-bold' 
                  : 'text-gray-500 hover:text-gray-700 font-medium text-sm'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-md"></span>
              )}
            </button>
          ))}
        </div>
        
        {/* 距离筛选器 */}
        <div className="px-4 flex gap-2 mt-1 items-center">
          <span className="text-xs text-gray-400 mr-1">搜索范围:</span>
          {[500, 1000, 3000].map((r) => (
            <button
              key={r}
              onClick={() => setRadius(r)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                radius === r 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-transparent'
              }`}
            >
              {r === 500 ? '500米' : r === 1000 ? '1公里' : '3公里'}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-400">共 {restaurants.length} 家</span>
        </div>
      </div>

      {/* List */}
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
            <p>正在寻找附近的好店...</p>
          </div>
        ) : restaurants.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Utensils className="w-12 h-12 mb-4 text-gray-300" />
            <p>附近没有找到符合条件的店</p>
            <button 
              onClick={() => navigate('/')}
              className="mt-6 text-primary font-medium px-6 py-2 border border-primary rounded-full"
            >
              重新搜索
            </button>
          </div>
        ) : (
          restaurants.map((restaurant) => (
            <RestaurantCard 
              key={restaurant.id} 
              restaurant={restaurant} 
            />
          ))
        )}
      </div>

      {/* Floating Action Button */}
      {!isLoading && restaurants.length > 0 && (
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-12 pb-6 px-6 z-10">
          <button
            onClick={handleRandomPick}
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_rgba(255,107,53,0.4)] active:scale-[0.98] transition-all flex justify-center items-center text-lg"
          >
            帮我选一个
          </button>
        </div>
      )}
    </div>
  );
}
