import React from 'react';
import ServicesPageStyles from './Services.css';
import { Container, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/Buttons/SearchButton/SearchButton';
import SearchInput from '../../components/Inputs/SearchInput/SearchInput';
import CustomTable from '../../components/CustomTable/CustomTable';
import CustomPagination from '../../components/CustomPagination/CustomPagination';

const Services = () => {
  const tableColumns = ['nr', 'Serviciu', 'Un.m', 'Pret(1)'];

  const tableRows = [
    {
      nr: '1',
      Serviciu: 'Vopsire',
      'Un.m': 'bucata',
      'Pret(1)': '20lei',
    },
  ];

  return (
    <section className='services'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Servicii</h2>

        <Row className='g-2 mb-4'>
          <Col xs={10}>
            <SearchInput placeholder={'Caută...'} />
          </Col>
          <Col>
            <SearchButton />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            editButton={() => console.log('dasdas')}
          />
        </Row>

        <Row className='m-0'>
          <CustomPagination className='d-flex justify-content-end' />
        </Row>

        {/* <div className='d-flex justify-content-center'>
          <Button className='d-flex align-items-center' variant='success'>
            Salvează <FaSave className='ms-2' />
          </Button>
        </div> */}
      </Container>
    </section>
  );
};

export default Services;
