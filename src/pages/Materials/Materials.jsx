import React from 'react';
import MaterialsPageStyles from './Materials.css';
import { Button, Container, Form } from 'react-bootstrap';
import { FaSave } from 'react-icons/fa';

const Materials = () => {
  return (
    <section className='edit'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Adaugă produse</h2>

        <div className='mb-4'>
          <Form.Select
            className='me-2 mb-md-0 search-select'
            aria-label='Default select example'
          >
            <option>Selectează categoria</option>
            <option value='Materiale'>Material</option>
            <option value='Detaliu'>Detaliu</option>
            <option value='Lucrare'>Lucrare</option>
            <option value='Cheltuieli'>Cheltuieli</option>
          </Form.Select>
        </div>

        <div className='d-flex gap-3 mb-5'>
          <Form.Control className='' type='text' placeholder='Denumirea' />

          <Form.Control className='' type='number' placeholder='Preț' min='0' />
        </div>

        <div className='d-flex justify-content-center'>
          <Button className='d-flex align-items-center' variant='success'>
            Salvează <FaSave className='ms-2' />
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Materials;
