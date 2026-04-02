import axios from 'axios';
import { Restaurant } from '@/store/useAppStore';

const AMAP_KEY = import.meta.env.VITE_AMAP_WEB_KEY || import.meta.env.VITE_AMAP_KEY || '0ce0b05df8fe11ac8cfac8b6bcc53157';

export const searchRestaurants = async (lat: number, lng: number, keyword: string = '餐厅|美食', radius: number = 2000): Promise<Restaurant[]> => {
  if (!AMAP_KEY) {
    // Return rich mock data if no valid key is provided
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockRestaurants = [
          {
            id: '1',
            name: keyword.includes('奶茶') ? '一点点 (大学城店)' : keyword.includes('甜品') ? '满记甜品' : '老北京炸酱面',
            location: { lat: lat + 0.001, lng: lng + 0.001 },
            rating: 4.5,
            address: '附近美食街 1 号',
            distance: 120,
            type: keyword.includes('奶茶') ? '奶茶店' : keyword.includes('甜品') ? '甜品店' : '中餐厅'
          },
          {
            id: '2',
            name: keyword.includes('奶茶') ? '喜茶 (万达广场店)' : keyword.includes('甜品') ? '好利来' : '海底捞火锅',
            location: { lat: lat - 0.002, lng: lng + 0.001 },
            rating: 4.8,
            address: '附近美食街 2 号',
            distance: 250,
            type: keyword.includes('奶茶') ? '饮品' : keyword.includes('甜品') ? '蛋糕店' : '火锅'
          },
          {
            id: '3',
            name: keyword.includes('奶茶') ? '霸王茶姬' : keyword.includes('烧烤') ? '木屋烧烤' : '麦当劳',
            location: { lat: lat + 0.003, lng: lng - 0.002 },
            rating: 4.3,
            address: '附近商场 1 楼',
            distance: 380,
            type: keyword.includes('奶茶') ? '饮品' : keyword.includes('烧烤') ? '烧烤' : '快餐'
          },
          {
            id: '4',
            name: keyword.includes('面') ? '兰州拉面' : keyword.includes('日料') ? '居酒屋' : '肯德基',
            location: { lat: lat - 0.001, lng: lng - 0.003 },
            rating: 4.1,
            address: '附近街角',
            distance: 150,
            type: keyword.includes('面') ? '面馆' : keyword.includes('日料') ? '日本菜' : '快餐'
          },
          {
            id: '5',
            name: keyword.includes('咖啡') ? '瑞幸咖啡' : keyword.includes('湘菜') ? '麻辣香锅' : '必胜客',
            location: { lat: lat + 0.005, lng: lng + 0.004 },
            rating: 4.6,
            address: '步行街 3 号',
            distance: 500,
            type: keyword.includes('咖啡') ? '咖啡厅' : keyword.includes('湘菜') ? '湘菜' : '快餐'
          },
          {
            id: '6',
            name: keyword.includes('川菜') ? '老码头川菜' : keyword.includes('粤菜') ? '广州酒家' : '特色小吃店',
            location: { lat: lat - 0.004, lng: lng - 0.005 },
            rating: 4.7,
            address: '小吃巷 8 号',
            distance: 620,
            type: keyword.includes('川菜') ? '川菜' : keyword.includes('粤菜') ? '粤菜' : '小吃'
          }
        ];
        
        // 随机打乱并返回一部分，制造每次搜索都不一样的感觉
        resolve(mockRestaurants.sort(() => 0.5 - Math.random()).slice(0, 4 + Math.floor(Math.random() * 3)));
      }, 500);
    });
  }

  let allPois: Restaurant[] = [];
  // 高德 API 单页最多限制通常是 50 条。
  // 注意：在实际请求中，部分关键词如果在500米范围内没有那么多店，
  // API 最多就只能返回这么多（即使循环请求多次也只会返回实际存在的数量）。
  const maxPages = 4; // 每次最多请求 4 页，每页 50 条，理论上限 200 条

  for (let page = 1; page <= maxPages; page++) {
    try {
      const response = await axios.get('https://restapi.amap.com/v3/place/around', {
        params: {
          key: AMAP_KEY,
          location: `${lng},${lat}`,
          keywords: keyword,
          radius: radius, // 这里的范围是 500 米
          offset: 50, // 每次请求的最大数据量
          page: page,
          extensions: 'all'
        }
      });

      if (response.data.status === '1' && response.data.pois && response.data.pois.length > 0) {
        const pagePois = response.data.pois.map((poi: Record<string, unknown>) => {
          const [poiLng, poiLat] = (poi.location as string).split(',');
          return {
            id: poi.id as string,
            name: poi.name as string,
            location: {
              lat: parseFloat(poiLat),
              lng: parseFloat(poiLng),
            },
            rating: (poi.biz_ext as Record<string, unknown>)?.rating ? parseFloat((poi.biz_ext as Record<string, unknown>).rating as string) : 4.0,
            address: poi.address as string,
            distance: parseInt(poi.distance as string),
            phone: poi.tel as string,
            type: poi.type as string,
            photos: poi.photos ? (poi.photos as Array<{url: string}>).map(p => p.url) : []
          };
        });
        
        allPois = [...allPois, ...pagePois];
        
        // Stop fetching if we received less than 50 results (meaning it's the last page)
        if (response.data.pois.length < 50) {
          break;
        }
      } else {
        break; // No more results
      }
    } catch (error) {
      console.error(`Error fetching restaurants on page ${page}:`, error);
      break;
    }
  }
  
  // Return up to 200 results
  return allPois.slice(0, 200);
};

export const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
  if (!AMAP_KEY) return '当前位置';

  try {
    const response = await axios.get('https://restapi.amap.com/v3/geocode/regeo', {
      params: {
        key: AMAP_KEY,
        location: `${lng},${lat}`,
      }
    });

    if (response.data.status === '1' && response.data.regeocode) {
      return response.data.regeocode.formatted_address;
    }
    return '当前位置';
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    return '当前位置';
  }
};

export const getAddressSuggestions = async (keyword: string): Promise<Array<{name: string, location: {lat: number, lng: number}, address: string}>> => {
  if (!AMAP_KEY || !keyword.trim()) return [];

  try {
    const response = await axios.get('https://restapi.amap.com/v3/assistant/inputtips', {
      params: {
        key: AMAP_KEY,
        keywords: keyword,
      }
    });

    if (response.data.status === '1' && response.data.tips) {
      return response.data.tips
        .filter((tip: Record<string, unknown>) => tip.location && typeof tip.location === 'string')
        .map((tip: Record<string, unknown>) => {
          const [lng, lat] = (tip.location as string).split(',');
          return {
            name: tip.name as string,
            location: {
              lat: parseFloat(lat),
              lng: parseFloat(lng),
            },
            address: (tip.district as string) + (typeof tip.address === 'string' && tip.address.length > 0 ? tip.address : '')
          };
        });
    }
    return [];
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return [];
  }
};

export const geocodeAddress = async (address: string): Promise<{lat: number, lng: number, address: string} | null> => {
  if (!AMAP_KEY) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          lat: 39.9042,
          lng: 116.4074,
          address: address || '北京市中心'
        });
      }, 500);
    });
  }

  try {
    const response = await axios.get('https://restapi.amap.com/v3/geocode/geo', {
      params: {
        key: AMAP_KEY,
        address: address,
      }
    });

    if (response.data.status === '1' && response.data.geocodes?.length > 0) {
      const location = response.data.geocodes[0].location;
      const [lng, lat] = location.split(',');
      return {
        lat: parseFloat(lat),
        lng: parseFloat(lng),
        address: response.data.geocodes[0].formatted_address
      };
    }
    return null;
  } catch (error) {
    console.error('Error geocoding address:', error);
    return null;
  }
};
