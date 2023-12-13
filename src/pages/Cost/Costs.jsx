import React from 'react';
import CostsPageStyles from './Costs.css';
import { Container, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/common/Buttons/SearchButton/SearchButton';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import CustomPagination from '../../components/common/CustomPagination/CustomPagination';
import CustomTable from '../../components/modules/CustomTable/CustomTable';

const Costs = () => {
  const tableColumns = ['nr', 'Cost', 'Un.m', 'Preț(1)'];

  const tableRows = [
    // {
    //   nr: '1',
    //   Cost: 'Vopsire',
    //   'Un.m': 'bucata',
    //   'Preț(1)': '20 lei',
    // },
  ];

  const inputs = [];

  return (
    <section className='costs'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Cheltuieli</h2>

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

export default Costs;
