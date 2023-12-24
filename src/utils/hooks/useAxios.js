import { useState } from 'react';
import axios from 'axios';

const useAxios = () => {
  const [response, setResponse] = useState(null);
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
      setResponse(result);
      setError(null);
      setIsLoading(false);
    } catch (error) {
      setError(error);
      setResponse(null);
      setIsLoading(false);
    }
    // setIsLoading(false);
  };

  return { response, error, isLoading, fetchData };
};

export default useAxios;
