import axios from './config';

export const getOne = async (url: string, id: string) => {
  try {
    const response = await axios.get(`${url}/${id}`);
    return response.data.results;
  } catch (error) {
    console.error('Error fetching:', error);
    throw new Error('Failed to fetch');
  }
};

export const getAll = async (url: string, payload?: Record<string, any>) => {
  try {
    const response = await axios.get(url, {
      params: payload,
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching:', error);
    throw new Error('Failed to fetch');
  }
};

export const createOne = async (url: string, data: any) => {
  try {
    const response = await axios.post(url, data);
    return response.data.data;
  } catch (error) {
    console.error('Error creating:', error);
    throw new Error('Failed to create');
  }
};

export const deleteOne = async (url: string, id: number | string) => {
  try {
    const response = await axios.delete(`${url}/${id}`);
    return response
  } catch (error) {
    console.error('Error deleting:', error);
    throw new Error('Failed to delete');
  }
};


export const updateOne = async (url: string,id: number| string, params: any) => {
  try {
    const response = await axios.put(`${url}/${id}`, params);
    return response.data.data;
  } catch (error) {
    console.error('Error updating:', error);
    throw new Error('Failed to update');
  }
};

export const update = async (url: string, params: any) => {
  try {
    const response = await axios.put(`${url}`, params);
    return response.data.data;
  } catch (error) {
    console.error('Error updating:', error);
    throw new Error('Failed to update');
  }
};
