import React from 'react';
import TableStyles from './CustomTable.css';
import { FaInfoCircle, FaTrash, FaEdit } from 'react-icons/fa';
import { Table, Button } from 'react-bootstrap';
import AddButton from '../Buttons/AddButton/AddButton';

const CustomTable = (props) => {
  return (
    <>
      <div className='mb-3'>
        <Button variant='primary'>Crează</Button>
      </div>
      <Table responsive='md' className='table table-bordered table-hover'>
        <thead className='text-center table-primary'>
          <tr>
            {props.cols.map((col, index) => (
              <th key={index}>{col}</th>
            ))}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {props.rows.map((rowData, rowIndex) => (
            <tr key={rowIndex}>
              {props.cols.map((colData, colIndex) => (
                <td key={colIndex}>{rowData[colData]}</td>
              ))}
              <td className='text-center'>
                <FaEdit className='order-edit' size={18} onClick={props.editButton} />
                <FaTrash className='order-delete mx-3' size={15} />
                <FaInfoCircle
                  className={`order-edit ${props.infoIcon ? '' : 'hidden'}`}
                  size={17}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default CustomTable;
