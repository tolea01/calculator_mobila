import React from 'react';
import DetailsPageStyles from './Details.css';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { FaSave } from 'react-icons/fa';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import SearchButton from '../../components/common/Buttons/SearchButton/SearchButton';
import CustomTable from '../../components/modules/CustomTable/CustomTable';
import CustomPagination from '../../components/common/CustomPagination/CustomPagination';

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
          <Col xs={12}>
            <SearchInput placeholder={'Caută...'} />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            modal={true}
            form={<input type='text' />}
          />
        </Row>
      </Container>
    </section>
  );
};

export default Details;
