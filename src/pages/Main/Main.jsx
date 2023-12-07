import React from 'react';
import MainPageStyles from './Main.css';
import { Container, Pagination, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/Buttons/SearchButton/SearchButton';
import SearchInput from '../../components/Inputs/SearchInput/SearchInput';
import CustomTable from '../../components/CustomTable/CustomTable';
import CustomPagination from '../../components/CustomPagination/CustomPagination';

const Main = () => {
  const tableColumns = [
    'nr',
    'Client',
    'Telefon',
    'Adresa',
    'Suma calculată',
    'Reducere',
    'Spre achitare',
  ];

  const tableRows = [
    {
      nr: '1',
      Client: 'John Doe',
      Telefon: '123-456-789',
      Adresa: 'Str. Exemplu, Nr. 123',
      'Suma calculată': '$200',
      Reducere: '10%',
      'Spre achitare': '$180',
    },
    {
      nr: '2',
      Client: 'Jane Smith',
      Telefon: '987-654-321',
      Adresa: 'Str. Alt exemplu, Nr. 456',
      'Suma calculată': '$150',
      Reducere: '5%',
      'Spre achitare': '$142.50',
    },
  ];

  return (
    <section className='main'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Baza de comenzi</h2>
        <Row className='mb-4 g-3'>
          <Col sm={12} md={5}>
            <SearchInput placeholder='Caută după client' />
          </Col>
          <Col sm={12} md={5}>
            <SearchInput placeholder='Caută după telefon' />
          </Col>
          <Col>
            <SearchButton />
          </Col>
        </Row>
        <Row>
          <CustomTable rows={tableRows} cols={tableColumns} />
        </Row>
        <Row className='m-0'>
          <CustomPagination className='d-flex justify-content-end' />
        </Row>
      </Container>
    </section>
  );
};

export default Main;
