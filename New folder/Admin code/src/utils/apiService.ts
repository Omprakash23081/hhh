/* eslint-disable */

import axios from 'axios';

// Create an Axios instance with a base URL
const apiClient = axios.create({
  baseURL: 'https://lpodw9qjh7.execute-api.eu-north-1.amazonaws.com/production', 
  timeout: 10000, // Optional: Set a timeout for requests
});

// Interceptor to attach token if present in session storage
apiClient.interceptors.request.use(
  (config: any) => {
   
    // config.headers['Access-Control-Allow-Origin']='*'
  //  config.headers['Access-Control-Allow-Credentials']=true

    const token = sessionStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Optional: Add response interceptor if you need to handle responses globally
apiClient.interceptors.response.use(
  (response: any) => response,
  (error) => {
    // Optionally handle errors globally here
    return Promise.reject(error);
  }
);

// Function for GET requests
const get = async <T>(url: string, params?: Record<string, any>): Promise<T> => {
  try {
    const response = await apiClient.get<T>(url, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Function for POST requests
const post = async <T>(url: string, data: any): Promise<T> => {
  try {
    const response = await apiClient.post<T>(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Function for GET by ID requests
const getById = async <T>(url: string, id: string | number): Promise<T> => {
  try {
    const response = await apiClient.get<T>(`${url}/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// export default {
//   get,
//   post,
//   getById,
// };


export const getProducts = async (): Promise<any> => {
  return get<any>('/products'); // Adjust the endpoint as needed
};

export const getProductById = async (id: string | number): Promise<any> => {
  return getById<any>('/products', id); // Adjust the endpoint as needed
};


export const commonPostMethodForCrudOperation = async (data: any): Promise<any> => {
  return post<any>('/products', data); // Adjust the endpoint as needed
};

export default {
  getProducts,
  getProductById,
  commonPostMethodForCrudOperation
};

