import React from 'react';
import MainStyles from './Main.css';
import {Container, Table, Form, Button, Pagination} from "react-bootstrap";
import {FaUserEdit} from "react-icons/fa";

const Main = () => {
  return (
    <section className="main">
      <Container>
        <h2 className="mb-3">Baza de comenzi</h2>
        <div className="search mb-4 d-sm-block d-md-flex">
          <Form.Select className="me-2 mb-md-0 search-select" aria-label="Default select example">
            <option>Caută după</option>
            <option value="Client">Client</option>
            <option value="Telefon">Telefon</option>
          </Form.Select>
          <Form className="d-flex search-input">
            <Form.Control
              type="search"
              placeholder="Caută..."
              className="me-2"
              aria-label="Search"
            />
            <Button className="search-button" variant="primary">Caută</Button>
          </Form>
        </div>
        <Table responsive="md" className="table table-bordered table-hover">
          <thead className="text-center table-primary">
          <tr>
            <th>nr</th>
            <th>Client</th>
            <th>Telefon</th>
            <th>Adresa</th>
            <th>Suma calculată</th>
            <th>Reducere</th>
            <th>Spre achitare</th>
            <th></th>
          </tr>
          </thead>
          <tbody>
          <tr>
            <td>1</td>
            <td>Table cell</td>
            <td>Tablecll</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td className="text-center">
              <FaUserEdit className="order-edit" size={20}/>
            </td>
          </tr>
          <tr>
            <td>2</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td className="text-center">
              <FaUserEdit className="order-edit" size={20}/>
            </td>
          </tr>
          <tr>
            <td>3</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td>Table cell</td>
            <td className="text-center">
              <FaUserEdit className="order-edit" size={20}/>
            </td>
          </tr>
          </tbody>
        </Table>
        <Pagination className="d-flex justify-content-end">
        <Pagination.Prev/>
        <Pagination.Next/>
        </Pagination>
      </Container>
    </section>
  );
};

export default Main;