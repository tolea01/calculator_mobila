import React from 'react';
import { Alert, Button, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import InputTemplate from './input_template/InputTemplate';
import { FaSave } from 'react-icons/fa';

const Create = (props) => {
  const form = useForm();

  const onSubmit = (data) => {
    console.log('Datele trimise:', data);

    if (data) {
      console.log('Datele sunt capturate corect:', data);
    } else {
      console.log('Nu s-au capturat date!');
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
              <Alert className='text-danger mt-4' variant='danger'>
                Verificați corectitudinea datelor introduse!
              </Alert>
            )}
            <div className='d-flex justify-content-center'>
              <Button
                variant='success'
                className='d-flex justify-content-center align-items-center w-25'
                type='submit'
              >
                Salvează <FaSave className='ms-1' />
              </Button>
            </div>
          </Row>
        </Form>
      </Container>
    </section>
  );
};

export default Create;
