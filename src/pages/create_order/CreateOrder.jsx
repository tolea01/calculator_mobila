import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Row, Alert } from 'react-bootstrap';
import { FaDownload, FaPlus, FaSave, FaTrash } from 'react-icons/fa';
import TextInput from '../../components/common/inputs/text_input/TextInput';
import Product from '../../components/common/product/Product';
import { useForm } from 'react-hook-form';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PdfFile from '../../components/common/pdf/PDFFile';

const CreateOrder = () => {
  const form = useForm();
  const errors = form.formState.errors;
  const [products, setProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const values = form.getValues([
      'materialTotalPrice',
      'serviceTotalPrice',
      'costTotalPrice',
    ]);
    const totalAmount = values.reduce((total, sum) => total + parseFloat(sum || 0), 0);
    setTotalAmount(parseFloat(totalAmount).toFixed(2));
  }, [form.watch(['materialTotalPrice', 'serviceTotalPrice', 'costTotalPrice'])]);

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
            <>
              <h3 className='d-flex justify-content-end'>
                Spre achitare: {totalAmount} lei
              </h3>
              <div className='mt-3 mb-3 d-flex justify-content-end'>
                <Button type='submit' variant='success' onClick={onSubmit}>
                  <FaSave />
                </Button>

                <PDFDownloadLink document={<PdfFile />} fileName='CEC'>
                  <Button className='mx-3' variant='primary'>
                    <FaDownload />
                  </Button>
                </PDFDownloadLink>

                <Button variant='danger' onClick={() => window.location.reload()}>
                  <FaTrash />
                </Button>
              </div>
            </>
          )}
        </Form>
      </Container>
    </section>
  );
};

export default CreateOrder;
