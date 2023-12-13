import React from 'react';
import MainPageStyles from './Main.css';
import { Container, Pagination, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/common/Buttons/SearchButton/SearchButton';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import CustomTable from '../../components/modules/CustomTable/CustomTable';
import CustomPagination from '../../components/common/CustomPagination/CustomPagination';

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

  const inputs = [];

  return (
    <section className='main'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Baza de comenzi</h2>

        <Row className='mb-4 g-2'>
          <Col xs={8} sm={10}>
            <SearchInput placeholder='Caută...' />
          </Col>
          <Col xs={4} sm={2}>
            <SearchButton />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            infoIcon={true}
            inputs={inputs}
          />
        </Row>
      </Container>
    </section>
  );
};

export default Main;
