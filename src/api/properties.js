import { axiosInstance } from '../lib/axios';

export const getMyProperties = async () => {
  const response = await axiosInstance.get('/properties/mine');
  return response.data.properties;
};

export const createProperty = async ({ images, ...property }) => {
  const formData = new FormData();

  Object.entries(property).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, Array.isArray(value) ? JSON.stringify(value) : String(value));
    }
  });
  images.forEach(image => formData.append('images', image));

  const response = await axiosInstance.post('/properties', formData);
  return response.data.property;
};
