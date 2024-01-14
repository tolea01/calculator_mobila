import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import InputTemplate from './input_template/InputTemplate';
import useAxios from '../../utils/hooks/useAxios';
import FormTemplate from '../../components/templates/FormTemplate/FormTemplate';

const Create = () => {
  const form = useForm();
  const { error, isLoading, fetchData } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  const onSubmit = async (data) => {
    const result = await fetchData(`${SERVER_URL}/services`, 'post', {
      data: {
        service_name: data.service,
        measure_unit: data.measure_unit,
        unit_price: data.price,
      },
    });

    if (!error && result?.status === 200) {
      setSuccessFetch(true);
      form.reset();
      setTimeout(() => setSuccessFetch(false), 3500);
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
      name={'Crează serviciu'}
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

export default Create;
