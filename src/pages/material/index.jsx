import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import useAxios from '../../utils/hooks/useAxios';
import CustomPagination from '../../components/common/custom_pagination/CustomPagination';
import Delete from './Delete';

const Material = () => {
  const { error, dataFromResponse, fetchData } = useAxios();
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(20);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  useEffect(() => {
    fetchData(`${SERVER_URL}/materials`, 'get');
  }, []);

  const filteredRows =
    dataFromResponse?.data?.filter((data) =>
      data.attributes.material_name.toLowerCase().includes(searchValue.toLowerCase()),
    ) || [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRows.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <section className='page-template'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Materiale</h2>

        <Row className='g-2 mb-4'>
          <Col xs={12}>
            <SearchInput
              placeholder={'Caută...'}
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />
          </Col>
        </Row>

        <Row>
          <CustomTable
            cols={[
              'Nr',
              'Material',
              'Un.m',
              'Preț inițial',
              'Salariu angajat',
              'Amortizarea',
              'Altele',
              'Preț',
            ]}
            rows={currentItems}
            renderRow={(rowData) => [
              rowData.id,
              rowData.attributes.material_name,
              rowData.attributes.measure_unit,
              `${rowData.attributes.initial_price} lei`,
              `${rowData.attributes.employee_salary} lei`,
              `${rowData.attributes.amortization} lei`,
              `${rowData.attributes.other} lei`,
              `${rowData.attributes.unit_price} lei`,
            ]}
            name={'Materiale'}
            pathToCreate={'/materials/create'}
            pathToEdit={'/materials/edit'}
            DeleteComponent={Delete}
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

export default Material;
