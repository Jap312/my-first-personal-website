import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Navigation, MapPin } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { geocodeAddress, getAddressSuggestions, reverseGeocode } from '@/api/mapService';

interface Suggestion {
  name: string;
  location: { lat: number; lng: number };
  address: string;
}

export default function Home() {
  const [address, setAddress] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLFormElement>(null);
  const debounceRef = useRef<number>();
  
  const navigate = useNavigate();
  const { setCurrentLocation, setRestaurants, setIsLoading, isLoading } = useAppStore();

  useEffect(() => {
    // Close suggestions when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAddress(value);
    
    if (!value.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }

    debounceRef.current = window.setTimeout(async () => {
      const results = await getAddressSuggestions(value);
      setSuggestions(results);
      setShowSuggestions(true);
    }, 300);
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setAddress(suggestion.name);
    setShowSuggestions(false);
    
    const locationInfo = {
      lat: suggestion.location.lat,
      lng: suggestion.location.lng,
      address: suggestion.name
    };
    
    setCurrentLocation(locationInfo);
    setRestaurants([]); // clear for fetch
    navigate('/restaurants');
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!address.trim()) return;

    setIsLoading(true);
    try {
      const locationInfo = await geocodeAddress(address);
      if (locationInfo) {
        setCurrentLocation(locationInfo);
        // Clear previous results to let RestaurantList fetch
        setRestaurants([]);
        navigate('/restaurants');
      } else {
        alert('无法解析该地址，请重试');
      }
    } catch (error) {
      console.error(error);
      alert('搜索失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocate = () => {
    setIsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          try {
            const currentAddress = await reverseGeocode(lat, lng);
            const locationInfo = { lat, lng, address: currentAddress };
            setCurrentLocation(locationInfo);
            setRestaurants([]); // clear for fetch
            navigate('/restaurants');
          } catch (error) {
            console.error('搜索附近餐厅失败:', error);
            alert('获取附近餐厅失败');
          } finally {
            setIsLoading(false);
          }
        },
        (error) => {
          console.error('获取定位失败:', error);
          alert('获取定位失败，请检查定位权限或手动输入地址');
          setIsLoading(false);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      alert('您的浏览器不支持地理定位');
      setIsLoading(false);
    }
  };

  // 页面加载完成后不再自动尝试获取定位，改为由用户手动点击
  useEffect(() => {
    // 移除了这里的 handleLocate() 自动调用
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex-1 flex flex-col items-center pt-20 px-6 bg-yellow-50 relative overflow-hidden rounded-t-[3rem] mt-4 mx-4 mb-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {/* 背景装饰辅助元素 */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] opacity-50 pointer-events-none"></div>
        <div className="absolute top-10 left-10 text-4xl animate-bounce opacity-80 z-0">🍔</div>
        <div className="absolute top-20 right-12 text-4xl animate-pulse opacity-80 z-0 rotate-12">🍕</div>
        <div className="absolute bottom-32 left-12 text-4xl opacity-80 z-0 -rotate-12 hover:scale-125 transition-transform">🍟</div>
        <div className="absolute bottom-20 right-10 text-4xl opacity-80 z-0 rotate-45 hover:animate-spin">🍦</div>
        <div className="absolute top-1/2 left-4 w-16 h-16 bg-pink-200 rounded-full blur-xl opacity-60 z-0"></div>
        <div className="absolute top-1/3 right-4 w-20 h-20 bg-blue-200 rounded-full blur-xl opacity-60 z-0"></div>

        <div className="w-20 h-20 bg-white border-4 border-black rounded-full flex items-center justify-center mb-6 relative z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
          <Search className="w-10 h-10 text-black" />
        </div>
        
        <h1 className="text-3xl font-extrabold text-black mb-2 relative z-10 bg-white px-4 py-1 border-2 border-black rounded-xl -rotate-2 hover:rotate-2 transition-transform cursor-default">等会儿吃什么</h1>
        <p className="text-gray-700 font-bold mb-10 text-center relative z-10 bg-white/60 px-4 py-1 rounded-lg backdrop-blur-sm">输入当前位置，让我们帮你寻找附近的美食</p>
        
        <form onSubmit={handleSearch} className="w-full relative mb-8 z-10" ref={suggestionRef}>
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
            <Search className="h-6 w-6 text-gray-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-12 py-4 bg-white border-4 border-black rounded-2xl text-black font-bold placeholder-gray-400 focus:outline-none focus:ring-0 focus:translate-y-1 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
            placeholder="输入地址或地标..."
            value={address}
            onChange={handleInputChange}
            onFocus={() => {
              if (address.trim()) {
                setSuggestions(suggestions);
                setShowSuggestions(true);
              }
            }}
          />
          <button
            type="button"
            onClick={handleLocate}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-black hover:scale-110 hover:-rotate-12 transition-all z-10"
          >
            <Navigation className="h-6 w-6" />
          </button>

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-4 border-black overflow-hidden z-50 max-h-60 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <div
                  key={`${suggestion.name}-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-yellow-100 cursor-pointer border-b-2 border-gray-100 last:border-0 transition-colors"
                >
                  <MapPin className="w-5 h-5 text-black shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-black font-extrabold truncate">{suggestion.name}</p>
                    <p className="text-gray-600 font-medium text-sm truncate">{suggestion.address}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </form>

        <button
          onClick={() => handleSearch()}
          disabled={!address.trim() || isLoading}
          className="w-full bg-black hover:bg-gray-800 text-white font-extrabold text-lg py-4 px-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] border-4 border-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] z-10"
        >
          {isLoading ? (
            <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            '🚀 搜索附近餐厅'
          )}
        </button>
      </div>
    </div>
  );
}
