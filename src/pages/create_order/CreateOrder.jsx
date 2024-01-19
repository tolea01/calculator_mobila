import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Row, Alert } from 'react-bootstrap';
import { FaDownload, FaMinus, FaSave, FaTrash, FaPlus } from 'react-icons/fa';
import useAxios from '../../utils/hooks/useAxios';
import TextInput from '../../components/common/inputs/text_input/TextInput';
import { useFieldArray, useForm } from 'react-hook-form';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PdfFile from '../../components/common/pdf/PDFFile';
import NumberInput from '../../components/common/inputs/number_input/NumberInput';
import Material from '../../components/common/product/input_group/material/Material';
import Service from '../../components/common/product/input_group/service/Service';
import Cost from '../../components/common/product/input_group/cost/Cost';

const CreateOrder = () => {
  const form = useForm();
  const errors = form.formState.errors;
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [totalAmount, setTotalAmount] = useState(0);
  const { error, isLoading, fetchData } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const { fields, remove, append } = useFieldArray({
    control: form.control,
    name: 'product',
  });

  useEffect(() => {
    const products = form.getValues('product');
    let totalMaterialPrice = 0;
    let totalCostPrice = 0;
    let totalServicePrice = 0;

    products.forEach((product, index) => {
      totalMaterialPrice += parseFloat(
        form.getValues(`product[${index}].materials.materialTotalPrice`) || 0,
      );
      totalCostPrice += parseFloat(
        form.getValues(`product[${index}].costs.costTotalPrice`) || 0,
      );
      totalServicePrice += parseFloat(
        form.getValues(`product[${index}].services.serviceTotalPrice`) || 0,
      );
    });

    const totalAmount = totalMaterialPrice + totalCostPrice + totalServicePrice;
    setTotalAmount(totalAmount.toFixed(2));
  }, [form.watch()]);

  const handleAddProduct = async () => {
    const isValid = await form.trigger('product_name');
    if (isValid) {
      const productName = form.getValues('product_name');
      return append({ name: productName, materials: [], services: [], costs: [] });
    }
  };

  const handleEnterKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddProduct();
    }
  };

  const onSubmit = async (data) => {
    try {
      await fetchData(`${SERVER_URL}/orderrs`, 'post', {
        data: {
          customer_name: data.client,
          customer_address: data.address,
          customer_telephone: data.phone,
          calculated_amount: totalAmount,
          product: data.product.map((product) => ({
            name: product.name,
            materials: product.materials,
            services: product.services,
            costs: product.costs,
            materialsTotalPrice: product.materials.materialTotalPrice,
            servicesTotalPrice: product.services.serviceTotalPrice,
            costsTotalPrice: product.costs.costTotalPrice,
          })),
        },
      });

      setSuccessFetch(true);
      form.reset({ product: [] });
      setTimeout(() => setSuccessFetch(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section className='create-order'>
      <Container fluid='lg'>
        <h2 className='mb-3'>Crează comanda</h2>

        <Form
          onSubmit={form.handleSubmit(onSubmit)}
          onKeyPress={(e) => handleEnterKeyPress(e)}
        >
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
              <NumberInput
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
                // onKeyPress={(e) => handleEnterKeyPress(e)}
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

          {error && (
            <Alert className='text-danger mb-0' variant='danger'>
              Eroare!
            </Alert>
          )}

          {successFetch && !error && (
            <Alert className='text-success' variant={'success'}>
              Datele au fost procesate cu succes!
            </Alert>
          )}

          {fields.map((field, index) => (
            <div key={field.id}>
              <div className='d-flex justify-content-center align-items-center'>
                <h2 className='mt-1'>{form.getValues(`product[${index}].name`)}</h2>
                <Button
                  className='ms-2'
                  variant='danger'
                  onClick={() => remove(index)}
                  size='sm'
                >
                  <FaMinus />
                </Button>
              </div>
              <Material form={form} name={`product[${index}].materials`} />
              <Service form={form} name={`product[${index}].services`} />
              <Cost form={form} name={`product[${index}].costs`} />
            </div>
          ))}

          {fields.length !== 0 && (
            <>
              <h3 className='d-flex justify-content-end'>
                Spre achitare: {totalAmount} lei
              </h3>

              <div className='mt-3 mb-3 d-flex justify-content-end'>
                <Button
                  type='submit'
                  variant='success'
                  onClick={onSubmit}
                  disabled={isLoading}
                >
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
