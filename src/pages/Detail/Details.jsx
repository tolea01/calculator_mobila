import React from 'react';
import DetailsPageStyles from './Details.css';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { FaSave } from 'react-icons/fa';
import SearchInput from '../../components/Inputs/SearchInput/SearchInput';
import SearchButton from '../../components/Buttons/SearchButton/SearchButton';
import CustomTable from '../../components/CustomTable/CustomTable';
import CustomPagination from '../../components/CustomPagination/CustomPagination';

const Details = () => {
  const tableColumns = ['nr', 'Detaliu', 'Un.m', 'Preț(1)'];

  const tableRows = [
    // {
    //   nr: '1',
    //   Detaliu: 'Carcas',
    //   'Un.m': 'bucata',
    //   'Preț(1)': '20 lei',
    // },
  ];

  const inputs = [];

  return (
    <section className='detail'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Detalii</h2>

        <Row className='g-2 mb-4'>
          <Col xs={8} md={10}>
            <SearchInput placeholder={'Caută...'} />
          </Col>
          <Col xs={4} md={2}>
            <SearchButton />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            modal={true}
            inputs={inputs}
          />
        </Row>

        <Row className='m-0'>
          <CustomPagination className='d-flex justify-content-end' />
        </Row>
      </Container>
    </section>
  );
};

export default Details;
