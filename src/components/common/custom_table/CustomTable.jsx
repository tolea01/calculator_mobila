import React, { useState } from 'react';
import { FaEdit, FaInfoCircle, FaTrash } from 'react-icons/fa';
import { Button, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Delete from '../../../pages/material/Delete';
import CustomPageStyles from './CustomTable.css';

const CustomTable = ({ cols, rows, infoIcon, pathToCreate, pathToEdit }) => {
  const [showModal, setShowModal] = useState(false);
  const [deletedElementId, setDeletedElementId] = useState(null);
  const navigate = useNavigate();

  const getElementId = (e) => {
    const trElement = e.target.closest('tr');
    return trElement.getElementsByTagName('td')[0].textContent;
  };

  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  const handleCreateButton = () => {
    navigate(pathToCreate);
  };

  const handleEditButton = (e) => {
    handleShowModal();
    const id = getElementId(e);
    navigate(`${pathToEdit}/${id}`);
  };

  const handleRemoveButton = (e) => {
    const id = getElementId(e);
    setDeletedElementId(id);
    handleShowModal();
  };

  return (
    <>
      <div className='mb-3'>
        <Button variant='primary' onClick={handleCreateButton}>
          Crează
        </Button>
      </div>

      <Table responsive='md' className='table table-bordered table-hover'>
        <thead className='text-center table-primary'>
          <tr>
            {cols.map((col, index) => (
              <th key={index}>{col}</th>
            ))}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((rowData, rowIndex) => (
            <tr key={rowIndex}>
              <td>{rowData.id}</td>
              <td>{rowData.attributes.material_name}</td>
              <td>{rowData.attributes.measure_unit}</td>
              <td>{rowData.attributes.unit_price} lei</td>
              <td className='text-center'>
                <FaEdit className='order-edit' size={18} onClick={handleEditButton} />
                <FaTrash
                  className='order-delete mx-3'
                  size={15}
                  onClick={handleRemoveButton}
                />
                <FaInfoCircle
                  className={`order-edit ${infoIcon ? '' : 'hidden'}`}
                  size={17}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Delete id={deletedElementId} show={showModal} handleClose={handleCloseModal} />
    </>
  );
};

export default CustomTable;
