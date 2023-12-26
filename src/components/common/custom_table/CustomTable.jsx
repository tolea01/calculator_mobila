import React, { useState } from 'react';
import { FaEdit, FaInfoCircle, FaTrash } from 'react-icons/fa';
import { Button, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import CustomPageStyles from './CustomTable.css';

const CustomTable = ({
  cols,
  rows,
  renderRow,
  infoIcon,
  pathToCreate,
  pathToEdit,
  DeleteComponent,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [deletedElementId, setDeletedElementId] = useState(null);
  const navigate = useNavigate();

  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  const handleCreateButton = () => {
    navigate(pathToCreate);
  };

  const handleEditButton = (e, id) => {
    handleShowModal();
    navigate(`${pathToEdit}/${id}`);
  };

  const handleRemoveButton = (id) => {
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
              {renderRow(rowData).map((cellData, cellIndex) => (
                <td key={cellIndex}>{cellData}</td>
              ))}
              <td className='text-center'>
                <FaEdit
                  className='order-edit'
                  size={18}
                  onClick={(e) => handleEditButton(e, rowData.id)}
                />
                <FaTrash
                  className='order-delete mx-3'
                  size={15}
                  onClick={() => handleRemoveButton(rowData.id)}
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

      <DeleteComponent
        id={deletedElementId}
        show={showModal}
        handleClose={handleCloseModal}
      />
    </>
  );
};

export default CustomTable;
