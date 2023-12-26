import React from 'react';
import MainPageStyles from './Main.css';
import { Container, Pagination, Row, Col } from 'react-bootstrap';
import SearchButton from '../../components/common/buttons/search_button/SearchButton';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import CustomPagination from '../../components/common/custom_pagination/CustomPagination';

const Main = () => {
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
            cols={[
              'nr',
              'Client',
              'Telefon',
              'Adresa',
              'Suma calculată',
              'Reducere',
              'Spre achitare',
            ]}
            rows={[]}
            renderRow={[]}
            name={'Comenzi'}
            pathToCreate={''}
            pathToEdit={''}
            // DeleteComponent={}
            infoIcon={true}
          />
        </Row>
      </Container>
    </section>
  );
};

export default Main;
