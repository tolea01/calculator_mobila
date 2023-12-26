import { useState } from 'react';
import axios from 'axios';

const useAxios = () => {
  const [dataFromResponse, setDataFromResponse] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async (url, method = 'get', data = null) => {
    setIsLoading(true);
    try {
      let result;
      switch (method.toLowerCase()) {
        case 'get':
          result = await axios.get(url);
          break;
        case 'post':
          result = await axios.post(url, data);
          break;
        case 'put':
          result = await axios.put(url, data);
          break;
        case 'delete':
          result = await axios.delete(url);
          break;
        default:
          throw new Error('The specified HTTP method is not supported');
      }
      setDataFromResponse(result.data);
      setError(null);
      setIsLoading(false);
      return result;
    } catch (error) {
      setError(error);
      setDataFromResponse(null);
      setIsLoading(false);
      setTimeout(() => setError(null), 3000);
    }
  };

  return { dataFromResponse, error, isLoading, fetchData };
};

export default useAxios;
