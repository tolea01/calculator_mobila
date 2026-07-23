'use strict';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    const publishedAt = new Date();

    const contentTypes = [
      { uid: 'api::material.material', key: 'material_name' },
      { uid: 'api::service.service', key: 'service_name' },
      { uid: 'api::cost.cost', key: 'cost_name' },
      { uid: 'api::detail.detail', key: 'detail_name' },
      { uid: 'api::customer.customer', key: 'name' },
    ];

    const ensureEntity = async (uid, key, data) => {
      const existing = await strapi.entityService.findMany(uid, {
        filters: { [key]: data[key] },
        limit: 1,
      });

      if (existing.length > 0) {
        return existing[0];
      }

      return strapi.entityService.create(uid, {
        data: {
          ...data,
          publishedAt,
        },
      });
    };

    await enablePublicApiPermissions(strapi);

    const materials = [
      {
        material_name: 'PAL Alb Kronospan 18mm',
        measure_unit: 'm2',
        initial_price: 145,
        employee_salary: 12,
        amortization: 8,
        other: 5,
        unit_price: 170,
      },
      {
        material_name: 'MDF Vopsit Mat',
        measure_unit: 'm2',
        initial_price: 260,
        employee_salary: 25,
        amortization: 10,
        other: 5,
        unit_price: 300,
      },
      {
        material_name: 'Cant ABS 2mm',
        measure_unit: 'm/l',
        initial_price: 6,
        employee_salary: 1,
        amortization: 0.5,
        other: 0.5,
        unit_price: 8,
      },
      {
        material_name: 'Blat Bucatarie Stejar',
        measure_unit: 'm/l',
        initial_price: 420,
        employee_salary: 20,
        amortization: 10,
        other: 10,
        unit_price: 460,
      },
      {
        material_name: 'Vopsea Protectie Lemn',
        measure_unit: 'litri',
        initial_price: 85,
        employee_salary: 5,
        amortization: 2,
        other: 3,
        unit_price: 95,
      },
    ];

    const services = [
      {
        service_name: 'Debitare PAL',
        measure_unit: 'm2',
        initial_price: 35,
        employee_salary: 10,
        amortization: 3,
        other: 2,
        unit_price: 50,
      },
      {
        service_name: 'Aplicare Cant ABS',
        measure_unit: 'm/l',
        initial_price: 10,
        employee_salary: 5,
        amortization: 2,
        other: 1,
        unit_price: 18,
      },
      {
        service_name: 'Montaj mobilier',
        measure_unit: 'bucata',
        initial_price: 650,
        employee_salary: 200,
        amortization: 50,
        other: 50,
        unit_price: 950,
      },
      {
        service_name: 'Transport Chisinau',
        measure_unit: 'bucata',
        initial_price: 250,
        employee_salary: 50,
        amortization: 25,
        other: 25,
        unit_price: 350,
      },
    ];

    const costs = [
      { cost_name: 'Suruburi si dibluri', measure_unit: 'bucata', unit_price: 1.2 },
      { cost_name: 'Adeziv D3', measure_unit: 'litri', unit_price: 75 },
      { cost_name: 'Consum electric utilaje', measure_unit: 'kWh', unit_price: 3.4 },
      { cost_name: 'Combustibil livrare', measure_unit: 'km', unit_price: 6 },
    ];

    const details = [
      { detail_name: 'Balama Blum soft-close', measure_unit: 'bucata', unit_price: 85 },
      { detail_name: 'Glisiera Hettich 450mm', measure_unit: 'bucata', unit_price: 120 },
      { detail_name: 'Maner aluminiu negru', measure_unit: 'bucata', unit_price: 45 },
      { detail_name: 'Picior reglabil', measure_unit: 'bucata', unit_price: 18 },
    ];

    const customers = [
      {
        name: 'Ion Popescu',
        telephone_number: '069123456',
        address: 'str. Stefan cel Mare 45, Chisinau',
      },
      {
        name: 'Maria Rusu',
        telephone_number: '068222333',
        address: 'bd. Dacia 12, Chisinau',
      },
      {
        name: 'Andrei Ceban',
        telephone_number: '067777888',
        address: 'str. Alba Iulia 88, Chisinau',
      },
    ];

    for (const { uid, key } of contentTypes) {
      const source =
        uid === 'api::material.material'
          ? materials
          : uid === 'api::service.service'
            ? services
            : uid === 'api::cost.cost'
              ? costs
              : uid === 'api::detail.detail'
                ? details
                : customers;

      for (const item of source) {
        await ensureEntity(uid, key, item);
      }
    }

    const existingOrders = await strapi.entityService.findMany('api::orderr.orderr', {
      filters: { customer_name: { $in: ['Ion Popescu', 'Maria Rusu'] } },
      limit: 2,
    });

    if (existingOrders.length === 0) {
      await strapi.entityService.create('api::orderr.orderr', {
        data: {
          customer_name: 'Ion Popescu',
          customer_address: 'str. Stefan cel Mare 45, Chisinau',
          customer_telephone: '069123456',
          reduction: 5,
          calculated_amount: 14878.2,
          product: [
            {
              name: 'Bucatarie Lira 3.2m',
              materials: [
                {
                  material: 'PAL Alb Kronospan 18mm',
                  measure_unit: 'm2',
                  L: 3.2,
                  H: 2.4,
                  l: 0,
                  units: 1,
                  quantity_1: 7.68,
                  total_quantity: 7.68,
                  price: 170,
                  sum: 1305.6,
                },
                {
                  material: 'Blat Bucatarie Stejar',
                  measure_unit: 'm/l',
                  quantity_1: 3.2,
                  total_quantity: 0,
                  price: 460,
                  sum: 1472,
                },
              ],
              services: [
                {
                  service: 'Debitare PAL',
                  measure_unit: 'm2',
                  L: 3.2,
                  H: 2.4,
                  units: 1,
                  quantity_1: 7.68,
                  total_quantity: 7.68,
                  price: 50,
                  sum: 384,
                },
                {
                  service: 'Montaj mobilier',
                  measure_unit: 'bucata',
                  quantity_1: 1,
                  total_quantity: 0,
                  price: 950,
                  sum: 950,
                },
              ],
              costs: [
                {
                  cost: 'Suruburi si dibluri',
                  measure_unit: 'bucata',
                  quantity_1: 120,
                  price: 1.2,
                  sum: 144,
                },
                {
                  cost: 'Combustibil livrare',
                  measure_unit: 'km',
                  quantity_1: 18,
                  price: 6,
                  sum: 108,
                },
              ],
            },
          ],
          publishedAt,
        },
      });

      await strapi.entityService.create('api::orderr.orderr', {
        data: {
          customer_name: 'Maria Rusu',
          customer_address: 'bd. Dacia 12, Chisinau',
          customer_telephone: '068222333',
          reduction: 0,
          calculated_amount: 8420,
          product: [
            {
              name: 'Dulap Dormitor Vega',
              materials: [
                {
                  material: 'MDF Vopsit Mat',
                  measure_unit: 'm2',
                  L: 2.6,
                  H: 2.2,
                  l: 0,
                  units: 1,
                  quantity_1: 5.72,
                  total_quantity: 5.72,
                  price: 300,
                  sum: 1716,
                },
                {
                  material: 'Cant ABS 2mm',
                  measure_unit: 'm/l',
                  quantity_1: 26,
                  total_quantity: 0,
                  price: 8,
                  sum: 208,
                },
              ],
              services: [
                {
                  service: 'Aplicare Cant ABS',
                  measure_unit: 'm/l',
                  quantity_1: 26,
                  total_quantity: 0,
                  price: 18,
                  sum: 468,
                },
                {
                  service: 'Transport Chisinau',
                  measure_unit: 'bucata',
                  quantity_1: 1,
                  total_quantity: 0,
                  price: 350,
                  sum: 350,
                },
              ],
              costs: [
                {
                  cost: 'Adeziv D3',
                  measure_unit: 'litri',
                  quantity_1: 2,
                  price: 75,
                  sum: 150,
                },
              ],
            },
          ],
          publishedAt,
        },
      });
    }
  },
};

const enablePublicApiPermissions = async (strapi) => {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    return;
  }

  const actions = [
    'find',
    'findOne',
    'create',
    'update',
    'delete',
  ];

  const apis = ['material', 'service', 'cost', 'detail', 'customer', 'orderr'];
  const permissions = await strapi
    .query('plugin::users-permissions.permission')
    .findMany({ where: { role: publicRole.id } });

  for (const api of apis) {
    for (const action of actions) {
      const permission = permissions.find(
        (item) => item.action === `api::${api}.${api}.${action}`,
      );

      if (!permission) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: {
            action: `api::${api}.${api}.${action}`,
            role: publicRole.id,
          },
        });
      } else if (Object.prototype.hasOwnProperty.call(permission, 'enabled') && !permission.enabled) {
        await strapi.query('plugin::users-permissions.permission').update({
          where: { id: permission.id },
          data: { enabled: true },
        });
      }
    }
  }
};
