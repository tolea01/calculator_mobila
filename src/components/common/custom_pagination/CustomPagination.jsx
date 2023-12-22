import React from 'react';
import CustomPaginationStyle from './CustomPagination.css';
import { Pagination } from 'react-bootstrap';

const CustomPagination = (props) => {
  return (
    <Pagination className={props.className}>
      <Pagination.Prev onClick={props.handlePrevPage} />
      <Pagination.Next onClick={props.handleNextPage} />
    </Pagination>
  );
};

export default CustomPagination;
