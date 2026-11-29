import { axiosInstance } from '../lib/axios';

export const getFavorites = async () => {
  const response = await axiosInstance.get('/favorites');
  return response.data.favorites;
};

export const addFavorite = async propertyId => {
  const response = await axiosInstance.post(
    `/favorites/${encodeURIComponent(propertyId)}`
  );
  return response.data.favorite;
};

export const removeFavorite = async propertyId => {
  await axiosInstance.delete(`/favorites/${encodeURIComponent(propertyId)}`);
};
