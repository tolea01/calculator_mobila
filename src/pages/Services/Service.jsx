import React from 'react';
import ServicesPageStyles from './Service.css';
import { Container, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/common/Buttons/SearchButton/SearchButton';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import CustomTable from '../../components/modules/CustomTable/CustomTable';
import CustomPagination from '../../components/common/CustomPagination/CustomPagination';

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
      </Container>
    </section>
  );
};

export default Service;
