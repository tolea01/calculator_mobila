import React from 'react';
import { Alert, Button, Container, Form, Row } from 'react-bootstrap';
import { FaSave } from 'react-icons/fa';

const FormTemplate = ({
  name,
  useForm,
  onSubmit,
  handleKeyPress,
  inputTemplate,
  successFetch,
  error,
  isLoading,
}) => {
  return (
    <section className='page-template'>
      <Container fluid='xl'>
        <h2 className='text-center mb-3'>{name}</h2>

        <Form
          onSubmit={useForm.handleSubmit(onSubmit)}
          onKeyPress={handleKeyPress}
          noValidate={true}
        >
          <Row className='g-3'>
            {inputTemplate}

            {Object.keys(useForm.formState.errors).length > 0 && (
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
                className='d-flex justify-content-center align-items-center save-button mb-3'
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

export default FormTemplate;
