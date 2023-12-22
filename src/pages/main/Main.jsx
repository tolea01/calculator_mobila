import React from 'react';
import MainPageStyles from './Main.css';
import { Container, Pagination, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/common/buttons/search_button/SearchButton';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import CustomPagination from '../../components/common/custom_pagination/CustomPagination';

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
