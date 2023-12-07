import React from 'react';
import SearchInputStyles from './SearchInput.css';
import { Form } from 'react-bootstrap';

const SearchInput = (props) => {
  return (
    <Form>
      <Form.Control type='search' placeholder={props.placeholder} aria-label='Search' />
    </Form>
  );
};

export default SearchInput;
