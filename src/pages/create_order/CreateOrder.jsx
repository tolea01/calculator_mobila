import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Row, Alert } from 'react-bootstrap';
import { FaDownload, FaPlus, FaSave, FaTrash } from 'react-icons/fa';
import TextInput from '../../components/common/inputs/text_input/TextInput';
import Product from '../../components/common/product/Product';
import { useForm } from 'react-hook-form';

const CreateOrder = () => {
  const form = useForm();
  const errors = form.formState.errors;
  const [products, setProducts] = useState([]);

  const handleAddProduct = async () => {
    const isValid = await form.trigger('product_name');
    if (isValid) {
      const productName = form.getValues('product_name');
      setProducts([...products, productName]);
    }
  };

  const onSubmit = (data) => {
    console.log('Datele din formular:', data);
  };

  return (
    <section className='create-order'>
      <Container fluid='lg'>
        <h2 className='mb-3'>Crează comanda</h2>

        <Form onSubmit={form.handleSubmit(onSubmit)}>
          <Row className='mb-4 g-3'>
            <Col xs={12} md={4}>
              <TextInput
                control={form.control}
                placeholder={'Client'}
                name={'client'}
                defaultValue={''}
              />
            </Col>
            <Col xs={12} md={4}>
              <TextInput
                control={form.control}
                placeholder={'Adresa'}
                name={'address'}
                defaultValue={''}
              />
            </Col>
            <Col xs={12} md={4}>
              <TextInput
                control={form.control}
                placeholder={'Telefon'}
                name={'phone'}
                defaultValue={''}
              />
            </Col>
          </Row>

          <Row className='g-2 mb-4'>
            <Col xs={8} md={10}>
              <TextInput
                control={form.control}
                placeholder={'Denumire produs'}
                name={'product_name'}
                defaultValue={''}
              />
            </Col>
            <Col xs={4} md={2} className='d-flex align-items-end'>
              <Button
                className='search-button d-flex justify-content-center align-items-center'
                variant='primary'
                onClick={handleAddProduct}
              >
                <FaPlus className='me-1' />
                Adaugă
              </Button>
            </Col>
          </Row>

          {Object.keys(errors).length !== 0 && (
            <Alert className='text-danger' variant={'danger'}>
              Verificați corectitudinea datelor introduse!
            </Alert>
          )}

          {products.map((product, index) => (
            <Product key={index} name={product} control={form.control} form={form} />
          ))}

          {products.length !== 0 && (
            <div className='mt-3 mb-3 d-flex justify-content-end'>
              <Button variant='danger' onClick={() => window.location.reload()}>
                <FaTrash />
              </Button>

              <Button type='submit' className='mx-3' variant='success' onClick={onSubmit}>
                <FaSave />
              </Button>

              <Button variant='primary'>
                <FaDownload />
              </Button>
            </div>
          )}
        </Form>
      </Container>
    </section>
  );
};

export default CreateOrder;
