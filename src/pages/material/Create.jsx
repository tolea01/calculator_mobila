import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import InputTemplate from './input_template/InputTemplate';
import useAxios from '../../utils/hooks/useAxios';
import FormTemplate from '../../components/templates/FormTemplate/FormTemplate';

const Create = () => {
  const form = useForm();
  const { error, isLoading, fetchData } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  useEffect(() => {
    const values = form.getValues([
      'initial_price',
      'employee_salary',
      'amortization',
      'other',
    ]);
    const totalPrice = values.reduce((acc, value) => {
      const parsedValue = parseFloat(value);
      return isNaN(parsedValue) ? acc : acc + parsedValue;
    }, 0);

    form.setValue('price', totalPrice.toFixed(2));
  }, [form.watch(['initial_price', 'employee_salary', 'amortization', 'other'])]);

  const onSubmit = async (data) => {
    try {
      await fetchData(`${SERVER_URL}/materials`, 'post', {
        data: {
          material_name: data.material,
          measure_unit: data.measure_unit,
          initial_price: data.initial_price,
          employee_salary: data.employee_salary,
          amortization: data.amortization,
          other: data.other,
          unit_price: data.price,
        },
      });

      setSuccessFetch(true);
      form.reset();
      setTimeout(() => setSuccessFetch(false), 3000);
    } catch (e) {
      console.log(e);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      form.handleSubmit(onSubmit);
    }
  };

  return (
    <FormTemplate
      name={'Crează materialul'}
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
