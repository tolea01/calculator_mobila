import React from 'react';
import CustomPaginationStyle from './CustomPagination.css';
import { Pagination } from 'react-bootstrap';

const CustomPagination = () => {
  return (
    <Pagination className='d-flex justify-content-end'>
      <Pagination.Prev />
      <Pagination.Next />
    </Pagination>
  );
};

export default CustomPagination;
