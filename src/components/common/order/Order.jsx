import React, { useEffect, useState } from 'react';
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap';
import TextInput from '../inputs/text_input/TextInput';
import NumberInput from '../inputs/number_input/NumberInput';
import { FaDownload, FaMinus, FaPlus, FaSave, FaTrash } from 'react-icons/fa';
import Material from './input_group/material/Material';
import Service from './input_group/service/Service';
import Cost from './input_group/cost/Cost';
import { PDFDownloadLink } from '@react-pdf/renderer';
import DetailedPdfFile from '../pdf/detailed_pdf/PDFFile';
import SimplePdfFile from '../pdf/simple_pdf/PDFFile';
import { useFieldArray } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import Delete from '../../../pages/main/Delete';
import useAxios from '../../../utils/hooks/useAxios';

const Order = ({
  update,
  error,
  isLoading,
  successFetch,
  onSubmit,
  totalAmount,
  setTotalAmount,
  form,
}) => {
  const errors = form.formState.errors;
  const { id } = useParams();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const { fetchData, dataFromResponse } = useAxios();
  const orders = dataFromResponse?.data;
  const orderId = orders && orders.length > 0 ? orders[orders.length - 1].id + 1 : null;
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [downloadPDF, setDownloadPDF] = useState(false);
  const [totalAmountBeforeReduction, setTotalAmountBeforeReduction] = useState(0);
  const { fields, remove, append } = useFieldArray({
    control: form.control,
    name: 'product',
  });

  const dataToPrint = {
    id: id || orderId || 'neidentificat',
    ...form.getValues(),
    totalAmount,
    totalAmountBeforeReduction,
  };

  useEffect(() => {
    const products = form.getValues('product');
    const reduction = form.getValues('reduce');

    if (!Array.isArray(products)) {
      return;
    }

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
    const totalAmountBeforeReduction =
      totalMaterialPrice + totalCostPrice + totalServicePrice;
    const reductionAmount = (reduction / 100) * totalServicePrice;
    const totalAmountAfterReduction = totalAmountBeforeReduction - reductionAmount;

    setTotalAmount(totalAmountAfterReduction.toFixed(2));
    setTotalAmountBeforeReduction(totalAmountBeforeReduction.toFixed(2));
  }, [form.watch()]);

  useEffect(() => {
    fetchData(`${SERVER_URL}/orderrs`, 'get');
  }, []);

  const handleShowDeleteModal = () => {
    setShowDeleteModal(true);
  };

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

  return (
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
            />
          </Col>
          <Col xs={4} md={2} className='d-flex align-items-end'>
            <Button
              className='w-100 d-flex justify-content-center align-items-center'
              variant='primary'
              onClick={handleAddProduct}
            >
              <FaPlus className='me-1' />
              Adaugă
            </Button>
          </Col>
          {update && fields && fields.length !== 0 && (
            <Row className='flex-column g-2'>
              {form.getValues('product').map((product, index) => (
                <Col key={index} xs={12}>
                  <TextInput
                    control={form.control}
                    placeholder={`Denumire produs ${index + 1}`}
                    label={`Denumire produs ${index + 1}`}
                    name={`product[${index}].name`}
                    defaultValue={product.name}
                  />
                </Col>
              ))}
            </Row>
          )}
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
            <Row className='d-flex flex-column align-items-end g-3'>
              <Col xs={6} md={2}>
                <NumberInput
                  control={form.control}
                  label={'Reducere(%)'}
                  defaultValue={0}
                  name={'reduce'}
                />
              </Col>
              <Col xs={12} className='d-flex justify-content-end'>
                <h3>Spre achitare: {totalAmount} lei</h3>
              </Col>
            </Row>

            <div className='mt-2 mb-5'>
              <div className='d-flex justify-content-end'>
                <Button
                  type='submit'
                  variant='success'
                  onClick={() => onSubmit}
                  disabled={isLoading}
                >
                  Salvează
                  <FaSave className='ms-2' />
                </Button>

                <Button
                  className='mx-3'
                  variant='primary'
                  onClick={() => setDownloadPDF(true)}
                >
                  Descarcă PDF
                  <FaDownload className='ms-2' />
                </Button>

                <Button variant='danger' disabled={!id} onClick={handleShowDeleteModal}>
                  Șterge
                  <FaTrash className='ms-2' />
                </Button>
              </div>

              {downloadPDF && (
                <div className='mt-3 d-flex justify-content-end'>
                  <PDFDownloadLink
                    document={<SimplePdfFile invoiceData={dataToPrint} />}
                    fileName={`CEC ${form.getValues('client')}`}
                  >
                    {({ loading }) =>
                      loading ? (
                        <Button className='mx-3' variant='primary' disabled={loading}>
                          Se încarcă...
                        </Button>
                      ) : (
                        <Button className='mx-3' variant='primary' disabled={loading}>
                          PDF simplu
                        </Button>
                      )
                    }
                  </PDFDownloadLink>

                  <PDFDownloadLink
                    document={<DetailedPdfFile invoiceData={dataToPrint} />}
                    fileName={`CEC ${form.getValues('client')}`}
                  >
                    {({ loading }) =>
                      loading ? (
                        <Button variant='primary' disabled={loading}>
                          Se încarcă...
                        </Button>
                      ) : (
                        <Button variant='primary' disabled={loading}>
                          PDF detaliat
                        </Button>
                      )
                    }
                  </PDFDownloadLink>
                </div>
              )}
            </div>
          </>
        )}
      </Form>
      <Delete
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        redirect={true}
        id={id}
      />
    </Container>
  );
};

export default Order;
