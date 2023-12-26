import React from 'react';
import CustomPaginationStyle from './CustomPagination.css';
import { Pagination } from 'react-bootstrap';

const CustomPagination = ({
  data,
  itemsPerPage,
  currentPage,
  handlePageChange,
  className,
}) => {
  return (
    <Pagination className={className}>
      {Array.from({ length: Math.ceil(data.length / itemsPerPage) }, (_, index) => (
        <Pagination.Item
          key={index + 1}
          active={index + 1 === currentPage}
          onClick={() => handlePageChange(index + 1)}
        >
          {index + 1}
        </Pagination.Item>
      ))}
    </Pagination>
  );
};

export default CustomPagination;
