import React, { useState, useEffect } from 'react';
import './styles/Main.css';
import { Container, Row, Col } from 'react-bootstrap';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import Delete from './Delete';
import useAxios from '../../utils/hooks/useAxios';
import CustomPagination from '../../components/common/custom_pagination/CustomPagination';

const Main = () => {
  const { error, dataFromResponse, fetchData } = useAxios();
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  useEffect(() => {
    fetchData(`${SERVER_URL}/orderrs`, 'get');
  }, []);

  const filteredRows =
    dataFromResponse?.data?.filter((data) => {
      const customerNameMatch = data.attributes.customer_name
        .toLowerCase()
        .includes(searchValue.toLowerCase());
      const telephoneMatch = data.attributes.customer_telephone.includes(searchValue);
      const idMatch = String(data.id).includes(searchValue);

      return customerNameMatch || telephoneMatch || idMatch;
    }) || [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRows.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <section className='page-template'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Baza de comenzi</h2>

        <Row className='mb-4 g-2'>
          <Col xs={12}>
            <SearchInput
              placeholder='Caută...'
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />
          </Col>
        </Row>

        <Row>
          <CustomTable
            cols={['Nr', 'Client', 'Telefon', 'Adresa', 'Reducere', 'Suma calculată']}
            rows={currentItems}
            renderRow={(rowData) => [
              rowData.id,
              rowData.attributes.customer_name,
              rowData.attributes.customer_telephone,
              rowData.attributes.customer_address,
              `${rowData.attributes.reduction} %`,
              `${rowData.attributes.calculated_amount} lei`,
            ]}
            name={'Comenzi'}
            pathToCreate={'/orders/create'}
            pathToEdit={'orders/edit'}
            DeleteComponent={Delete}
            infoIcon={true}
          />
        </Row>

        <CustomPagination
          data={filteredRows}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
          className={'d-flex justify-content-end'}
        />

        {error && (
          <div className='text-danger text-center'>Eroare la primirea datelor!!!</div>
        )}
      </Container>
    </section>
  );
};

export default Main;
