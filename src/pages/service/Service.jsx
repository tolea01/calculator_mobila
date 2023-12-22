import React from 'react';
import ServicesPageStyles from './Service.css';
import { Container, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/common/buttons/search_button/SearchButton';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import CustomPagination from '../../components/common/custom_pagination/CustomPagination';

const Service = () => {
  const tableColumns = ['nr', 'Serviciu', 'Un.m', 'Pret(1)'];

  const tableRows = [
    // {
    //   nr: '1',
    //   Serviciu: 'Vopsire',
    //   'Un.m': 'bucata',
    //   'Pret(1)': '20lei',
    // },
  ];

  const inputs = [];

  return (
    <section className='services'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Servicii</h2>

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

export default Service;
