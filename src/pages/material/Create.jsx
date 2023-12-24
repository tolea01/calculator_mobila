import React, { useState } from 'react';
import { Alert, Button, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import InputTemplate from './input_template/InputTemplate';
import { FaSave } from 'react-icons/fa';
import useAxios from '../../utils/hooks/useAxios';

const Create = (props) => {
  const form = useForm();
  const { error, isLoading, fetchData, response } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  const onSubmit = async (data) => {
    try {
      await fetchData(`${SERVER_URL}/materials`, 'post', {
        data: {
          material_name: data.material,
          measure_unit: data.measure_unit,
          unit_price: data.price,
        },
      });

      setSuccessFetch(true);
      form.reset();
      setTimeout(() => setSuccessFetch(false), 3500);
    } catch (error) {
      console.error(error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      form.handleSubmit(onSubmit);
    }
  };

  return (
    <section className='create-material'>
      <Container fluid='xl'>
        <h2 className='text-center mb-3'>Crează materialul</h2>

        <Form onSubmit={form.handleSubmit(onSubmit)} onKeyPress={handleKeyPress}>
          <Row className='g-3'>
            <InputTemplate control={form.control} />

            {Object.keys(form.formState.errors).length > 0 && (
              <Alert className='text-danger mb-0' variant='danger'>
                Verificați corectitudinea datelor introduse!
              </Alert>
            )}

            {successFetch && !error && (
              <Alert className='text-success mb-0' variant='success'>
                Succes!
              </Alert>
            )}

            {error && (
              <Alert className='text-danger mb-0' variant='danger'>
                Eroare!
              </Alert>
            )}

            <div className='d-flex justify-content-center'>
              <Button
                variant='success'
                className='d-flex justify-content-center align-items-center save-button'
                type='submit'
                disabled={isLoading}
              >
                {isLoading ? 'Se încarcă...' : 'Salvează'} <FaSave className='ms-1' />
              </Button>
            </div>
          </Row>
        </Form>
      </Container>
    </section>
  );
};

export default Create;
