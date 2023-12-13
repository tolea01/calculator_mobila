import React from 'react';
import SearchInputStyles from './SearchInput.css';
import { Form } from 'react-bootstrap';

const SearchInput = (props) => {
  return (
    <Form.Control
      className={props.className}
      type='search'
      placeholder={props.placeholder}
      aria-label='Search'
      onInput={props.onInput}
      onChange={props.onChange}
      onKeyPress={props.onKeyPress}
      value={props.value}
    />
  );
};

export default SearchInput;
