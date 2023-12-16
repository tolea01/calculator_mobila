import React, { useEffect, useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import TextInput from '../../../components/common/Inputs/TextInput/TextInput';
import SelectInput from '../../../components/common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../components/common/Inputs/NumberInput/NumberInput';
import { useForm } from 'react-hook-form';
import { FaSave } from 'react-icons/fa';
import useAxios from '../../../utils/hooks/useAxios';
import { useNavigate, useParams } from 'react-router-dom';

const MaterialFormInputs = (props) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { error, response, isLoading, fetchData } = useAxios();
  const { id } = useParams();
  const navigate = useNavigate();
  const [successFetch, setSuccessFetch] = useState(false);

  // useEffect(() => {
  //   fetchData(`http://localhost:1337/api/materials/${id}`, 'get')
  // }, [id]);

  // console.log(response?.data);

  const handleInputChange = () => setSuccessFetch(false);

  const onSubmit = (formData) => {
    fetchData('http://localhost:1337/api/materials', 'post', {
      data: {
        'material_name': formData.material,
        'measure_unit': formData.measure_unit,
        'unit_price': formData.price,

      },
    });

    if (!isLoading && !error) {
      setSuccessFetch(true);
      reset();
      props.setRefreshData(true);
      navigate('/materials')
    } else {
      setSuccessFetch(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className='position-relative'>
      <h1>{props.test}</h1>
      <TextInput
        className={'mb-3'}
        placeholder={'Material'}
        onChange={handleInputChange}
        onInput={handleInputChange}
        registerConfig={
          register('material',
            {
              required: true,
              pattern: {
                value: /^[a-zA-Z]{2}/,
              },
              minLength: 3,
            },
          )}

      />
      <SelectInput
        className={'mb-3'}
        measureUnit={true}
        registerConfig={
          register('measure_unit',
            {
              maxLength: 8,
            },
          )}
      />
      <NumberInput
        className={'mb-3'}
        placeholder={'Preț(1)'}
        registerConfig={
          register('price',
            {
              required: true,
              min: { value: 1 },
              pattern: {
                value: /^\d+\.\d{2}$/,
              },
            })}
      />

      {Object.keys(errors).length > 0 &&
        <div
          className='mb-3 text-danger'>
          Verificați corectitudinea datelor introduse
        </div>
      }
      {error && (
        <div className='text-danger'>Eroare!!!</div>
      )}

      {successFetch && !error && (
        <div className='text-success'>Succes!!!</div>
      )}

      <Button
        type='submit'
        className='d-flex align-items-center mx-auto'
        variant='success'
        onClick={props.handleClose}>
        Salvează <FaSave className='ms-1'
      />
      </Button>

      {isLoading && (
        <div className='spiner-container'>
          <Spinner
            variant='primary'
            animation='border'
            className='spiner'
          />
        </div>)}
    </Form>
  );
};

export default MaterialFormInputs;