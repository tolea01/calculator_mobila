import React, { Fragment, useRef, useState } from 'react';
import CreateOrderPageStyles from './CreateOrder.css';
import { Button, Container, Form, Row, Table } from 'react-bootstrap';
import { MdAddBox } from 'react-icons/md';
import { FaDownload } from 'react-icons/fa';
import { FaSave } from 'react-icons/fa';
import { FaTrash } from 'react-icons/fa';

const CreateOrder = () => {
  const handleClick = () => {
    // const clickedElement = event.target;
    // const row = clickedElement.closest('tr');
  };

  const addTableInput = (inputType, length, lastColumnsReadonly) => {
    return Array.from({ length: length }, (_, index) => (
      <td className='text-center' key={index}>
        <input
          type={inputType}
          min={inputType === 'number' ? 0 : undefined}
          defaultValue={inputType === 'number' ? 0 : ''}
          className='table-input text-center'
          readOnly={lastColumnsReadonly ? index >= length - lastColumnsReadonly : null}
        />
      </td>
    ));
  };

  return (
    <section className='create-order'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Crează comanda</h2>

        <div className='d-md-flex d-sm-block gap-3 mb-4'>
          <Form.Control
            className='order-input mb-md-0'
            type='text'
            placeholder='Client'
          />
          <Form.Control
            className='order-input mb-md-0'
            type='text'
            placeholder='Telefon'
          />
          <Form.Control type='text' placeholder='Adresa' />
        </div>

        <Form className='d-flex search-input mb-4'>
          <Form.Control
            type='search'
            placeholder='Caută produs...'
            className='me-2'
            aria-label='Search'
          />
          <Button className='search-button' variant='primary'>
            Adaugă
          </Button>
        </Form>

        <h2 className='mb-3 text-center'>Produs1</h2>

        <Row>
          <Table responsive='xl' className='table caption-top table-bordered'>
            <caption>Materiale</caption>
            <thead className='text-center table-primary'>
              <tr>
                <th></th>
                <th>Detaliu</th>
                <th>Material</th>
                <th>Un.m</th>
                <th>L</th>
                <th>H</th>
                <th>Unități</th>
                <th>Cantitate(1)</th>
                <th>Cantitate(total)</th>
                <th>Preț</th>
                <th>Suma</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <MdAddBox
                    className='add-row-icon'
                    size={23}
                    onClick={(event) => handleClick(event)}
                  />
                </td>
                {addTableInput('text', 3)}
                {addTableInput('number', 7, 3)}
              </tr>
            </tbody>
          </Table>
          <h4 className='text-end'>Total: 200</h4>
        </Row>

        <Row>
          <Table responsive='xl' className='table caption-top table-bordered'>
            <caption>Lucrări</caption>
            <thead className='text-center table-primary'>
              <tr>
                <th></th>
                <th>Lucrare</th>
                <th>Un.m</th>
                <th>L</th>
                <th>H</th>
                <th>Unități</th>
                <th>Cantitate(1)</th>
                <th>Cantitate(total)</th>
                <th>Preț</th>
                <th>Suma</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <MdAddBox className='add-row-icon' size={23} />
                </td>
                {addTableInput('text', 2)}
                {addTableInput('number', 7, 3)}
              </tr>
            </tbody>
          </Table>
          <h4 className='text-end'>Total: 200</h4>
        </Row>

        <Row>
          <Table responsive='xl' className='table caption-top table-bordered'>
            <caption>Alte checluieli</caption>
            <thead className='text-center table-primary'>
              <tr>
                <th></th>
                <th>Cheltuieli</th>
                <th>Unități</th>
                <th>Cantitate(1)</th>
                <th>Cantitate(total)</th>
                <th>Preț</th>
                <th>Suma</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <MdAddBox className='add-row-icon' size={23} />
                </td>
                {addTableInput('text', 1)}
                {addTableInput('number', 5, 3)}
              </tr>
            </tbody>
          </Table>
          <h4 className='text-end'>Total: 200</h4>
          <h3 className='text-end m-0'>Suma totală: 2000</h3>
        </Row>

        <div className='mt-3 mb-3 d-flex justify-content-end'>
          <Button variant='danger'>
            <FaTrash />
          </Button>

          <Button className='mx-3' variant='success'>
            <FaSave />
          </Button>

          <Button variant='primary'>
            <FaDownload />
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default CreateOrder;
