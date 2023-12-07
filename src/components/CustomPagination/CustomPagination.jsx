import React from 'react';
import CustomPaginationStyle from './CustomPagination.css';
import { Pagination } from 'react-bootstrap';

const CustomPagination = (props) => {
  return (
    <Pagination className={props.className}>
      <Pagination.Prev />
      <Pagination.Next />
    </Pagination>
  );
};

export default CustomPagination;
