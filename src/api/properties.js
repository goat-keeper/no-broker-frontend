import { axiosInstance } from '../lib/axios';

export const searchProperties = async filters => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== '' && value !== undefined && value !== null)
  );
  const response = await axiosInstance.get('/properties', { params });
  return response.data;
};

export const getProperty = async propertyId => {
  const response = await axiosInstance.get(
    `/properties/${encodeURIComponent(propertyId)}`
  );
  return response.data.property;
};

export const getSimilarProperties = async propertyId => {
  const response = await axiosInstance.get(
    `/properties/${encodeURIComponent(propertyId)}/similar`
  );
  return response.data.properties;
};

export const getMyProperties = async ({ page = 1, limit = 6 } = {}) => {
  const response = await axiosInstance.get('/properties/mine', {
    params: { page, limit },
  });
  return response.data;
};

export const getMyProperty = async propertyId => {
  const response = await axiosInstance.get(
    `/properties/mine/${encodeURIComponent(propertyId)}`
  );
  return response.data.property;
};

export const createProperty = async ({ images = [], ...property }) => {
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

export const updateProperty = async (propertyId, updates) => {
  const response = await axiosInstance.patch(
    `/properties/${encodeURIComponent(propertyId)}`,
    updates
  );
  return response.data.property;
};

export const updatePropertyStatus = async (propertyId, status) => {
  const response = await axiosInstance.patch(
    `/properties/${encodeURIComponent(propertyId)}/status`,
    { status }
  );
  return response.data.property;
};

export const removeProperty = async propertyId => {
  const response = await axiosInstance.delete(
    `/properties/${encodeURIComponent(propertyId)}`
  );
  return response.data.property;
};
