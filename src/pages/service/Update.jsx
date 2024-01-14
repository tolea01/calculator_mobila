import React, { useState, useEffect } from 'react';
import FormTemplate from '../../components/templates/FormTemplate/FormTemplate';
import { useForm } from 'react-hook-form';
import useAxios from '../../utils/hooks/useAxios';
import InputTemplate from './input_template/InputTemplate';
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {
  const { error, isLoading, fetchData, dataFromResponse } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const data = dataFromResponse?.data;
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();

  useEffect(() => {
    fetchData(`${SERVER_URL}/services/${id}`, 'get');
  }, [SERVER_URL, id]);

  useEffect(() => {
    if (data) {
      const fieldsToSet = {
        service: data.attributes.service_name || '',
        measure_unit: data.attributes.measure_unit || '',
        price: data.attributes.unit_price || '',
      };

      Object.keys(fieldsToSet).forEach((key) => {
        form.setValue(key, fieldsToSet[key]);
      });
    }
  }, [data, form]);

  const onSubmit = async (data) => {
    const result = await fetchData(`${SERVER_URL}/services/${id}`, 'put', {
      data: {
        service_name: data.service,
        measure_unit: data.measure_unit,
        unit_price: data.price,
      },
    });

    if (!error && result?.status === 200) {
      setSuccessFetch(true);
      setTimeout(() => navigate(-1), 1000);
    } else {
      console.error(error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      form.handleSubmit(onSubmit);
    }
  };

  return (
    <FormTemplate
      name={'Editează serviciul'}
      useForm={form}
      onSubmit={onSubmit}
      error={error}
      handleKeyPress={handleKeyPress}
      inputTemplate={<InputTemplate control={form.control} />}
      isLoading={isLoading}
      successFetch={successFetch}
    />
  );
};

export default Update;
