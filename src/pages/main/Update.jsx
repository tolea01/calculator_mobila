import React, { useEffect, useState } from 'react';
import Order from '../../components/common/order/Order';
import useAxios from '../../utils/hooks/useAxios';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';

const Update = () => {
  const { error, isLoading, fetchData, dataFromResponse } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const data = dataFromResponse?.data;
  const { id } = useParams();
  const navigate = useNavigate();
  const form = useForm();

  useEffect(() => {
    fetchData(`${SERVER_URL}/orderrs/${id}`, 'get');
  }, [SERVER_URL, id]);

  useEffect(() => {
    if (data && data.attributes && data.attributes.product) {
      form.reset({
        client: data.attributes.customer_name || '',
        address: data.attributes.customer_address || '',
        phone: data.attributes.customer_telephone || '',
        product_name: 'Denumire produs',
        reduce: data.attributes.reduction || 0,
        product: data.attributes.product.map((product) => ({
          name: product.name || '',
          materials: product.materials || [],
          services: product.services || [],
          costs: product.costs || [],
        })),
      });
    }
  }, [data, form]);

  const onSubmit = async (data) => {
    try {
      await fetchData(`${SERVER_URL}/orderrs/${id}`, 'put', {
        data: {
          customer_name: data.client,
          customer_address: data.address,
          customer_telephone: data.phone,
          reduction: data.reduce,
          calculated_amount: totalAmount,
          product: data.product.map((product) => ({
            name: product.name,
            materials: product.materials,
            services: product.services,
            costs: product.costs,
          })),
        },
      });

      setSuccessFetch(true);
      form.reset({ product: [] });
      setTimeout(() => navigate(-1), 1000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section className='page-template'>
      <Order
        error={error}
        isLoading={isLoading}
        successFetch={successFetch}
        totalAmount={totalAmount}
        setTotalAmount={setTotalAmount}
        onSubmit={onSubmit}
        form={form}
        update={true}
      />
    </section>
  );
};

export default Update;
