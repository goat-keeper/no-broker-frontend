import { axiosInstance } from '../lib/axios';

export const createEnquiry = async enquiry => {
  const response = await axiosInstance.post('/enquiries', enquiry);
  return response.data.enquiry;
};

export const getEnquiries = async ({ direction = 'received', page = 1, limit = 10 } = {}) => {
  const response = await axiosInstance.get('/enquiries', {
    params: { direction, page, limit },
  });
  return response.data;
};

export const updateEnquiryStatus = async (enquiryId, status) => {
  const response = await axiosInstance.patch(
    `/enquiries/${encodeURIComponent(enquiryId)}/status`,
    { status }
  );
  return response.data.enquiry;
};
