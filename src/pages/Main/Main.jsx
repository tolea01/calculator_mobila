import React from 'react';
import MainPageStyles from './Main.css';
import { Container, Table, Form, Button, Pagination } from 'react-bootstrap';
import { FaUserEdit } from 'react-icons/fa';
import { FaSearch } from 'react-icons/fa';
import { FaInfoCircle } from 'react-icons/fa';
import { FaTrash } from 'react-icons/fa';

const Main = () => {
  return (
    <section className='main'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Baza de comenzi</h2>
        <div className='search mb-4 d-sm-block d-md-flex'>
          <Form className='d-flex search-input'>
            <Form.Control
              type='search'
              placeholder='Caută după client'
              className='me-2'
              aria-label='Search'
            />

            <Form.Control
              type='search'
              placeholder='Caută după telefon'
              className='me-2'
              aria-label='Search'
            />
            <Button
              className='search-button d-flex justify-content-center align-items-center'
              variant='primary'
            >
              Caută
            </Button>
          </Form>
        </div>
        <Table responsive='md' className='table table-bordered table-hover'>
          <thead className='text-center table-primary'>
            <tr>
              <th>nr</th>
              <th>Client</th>
              <th>Telefon</th>
              <th>Adresa</th>
              <th>Suma calculată</th>
              <th>Reducere</th>
              <th>Spre achitare</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Table cell</td>
              <td>Tablecll</td>
              <td>Table cell</td>
              <td>Table cell</td>
              <td>Table cell</td>
              <td>Table cell</td>
              <td className='text-center'>
                <FaUserEdit className='order-edit' size={21} />
                <FaTrash className='order-edit mx-2' size={15} />
                <FaInfoCircle className='order-edit' size={17} />
              </td>
            </tr>
          </tbody>
        </Table>
        <Pagination className='d-flex justify-content-end'>
          <Pagination.Prev />
          <Pagination.Next />
        </Pagination>
      </Container>
    </section>
  );
};

export default Main;
