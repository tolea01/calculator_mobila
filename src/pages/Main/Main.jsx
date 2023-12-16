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

  const tableRows = [];

  const inputs = [];

  return (
    <section className='main'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Baza de comenzi</h2>

        <Row className='mb-4 g-2'>
          <Col xs={12}>
            <SearchInput placeholder='Caută...' />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            infoIcon={true}
            form={<input type='text' />}
          />
        </Row>
      </Container>
    </section>
  );
};

export default Main;
