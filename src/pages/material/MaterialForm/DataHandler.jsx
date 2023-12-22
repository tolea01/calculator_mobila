import React, { useEffect, useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { FaSave } from 'react-icons/fa';
import useAxios from '../../../utils/hooks/useAxios';
import { useNavigate, useParams } from 'react-router-dom';
import InputValidation from './InputValidation';

const DataHandler = (props) => {
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();
  const { error, response, isLoading, fetchData } = useAxios();
  const { id } = useParams();
  const navigate = useNavigate();
  const [successFetch, setSuccessFetch] = useState(false);
  const currentPath = window.location.pathname;
  const action = currentPath.split('/')[2];

  useEffect(() => {
    if (id) {
      fetchData(`http://localhost:1337/api/materials/${id}`, 'get');
    }
  }, [id]);

  useEffect(() => {
    if (action === 'edit') {
      setValue('material', response?.data.attributes.material_name);
      setValue('measure_unit', response?.data.attributes.measure_unit);
      setValue('price', response?.data.attributes.unit_price);
    }
  }, [response]);

  const handleInputChange = () => setSuccessFetch(false);

  const onSubmit = (formData) => {
    fetchData(`http://localhost:1337/api/materials/${action === 'edit' ? id : ''}`, `${action === 'edit' ? 'put' : 'post'}`, {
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
      navigate(currentPath);
    } else {
      setSuccessFetch(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className='position-relative'>

      <InputValidation register={register} handleInputChange={handleInputChange} />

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

export default DataHandler;