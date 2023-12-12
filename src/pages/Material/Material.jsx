import React from 'react';
import MaterialPageStyles from './Material.css';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/Inputs/SearchInput/SearchInput';
import SearchButton from '../../components/Buttons/SearchButton/SearchButton';
import CustomTable from '../../components/CustomTable/CustomTable';
import CustomPagination from '../../components/CustomPagination/CustomPagination';

const Material = () => {
  const tableColumns = ['nr', 'Material', 'Detaliu', 'Un.m', 'Preț(1)'];

  const tableRows = [
    {
      nr: '1',
      Material: 'PAL',
      Detaliu: 'Carcas',
      'Un.m': 'litru',
      'Preț(1)': '20 lei',
    },
  ];

  return (
    <section className='materials'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Materiale</h2>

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

export default Material;
