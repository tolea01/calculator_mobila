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
    fetchData(`${SERVER_URL}/materials/${id}`, 'get');
  }, [SERVER_URL, id]);

  useEffect(() => {
    if (data) {
      form.reset({
        material: data.attributes.material_name || '',
        measure_unit: data.attributes.measure_unit || '',
        initial_price: data.attributes.initial_price || 0,
        employee_salary: data.attributes.employee_salary || 0,
        amortization: data.attributes.amortization || 0,
        other: data.attributes.other || 0,
        price: data.attributes.unit_price || 0,
      });
    }
  }, [data, form]);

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
      await fetchData(`${SERVER_URL}/materials/${id}`, 'put', {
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
      setTimeout(() => navigate(-1), 1000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      form.handleSubmit(onSubmit);
    }
  };

  return (
    <FormTemplate
      name={'Editează materialul'}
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
