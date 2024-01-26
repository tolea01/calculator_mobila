import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';
import logo from '../../../assets/images/logo.png';
import RobotoRegular from '../../../assets/fonts/Roboto-Regular.ttf';
import RobotoBold from '../../../assets/fonts/Roboto-Bold.ttf';

Font.register({
  family: 'Roboto',
  fonts: [
    { src: RobotoRegular, fontWeight: 'normal' },
    { src: RobotoBold, fontWeight: 'bold' },
  ],
});

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    padding: 10,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  leftHeader: {
    width: '50%',
    textAlign: 'left',
  },

  rightHeader: {
    width: '50%',
    textAlign: 'right',
    marginTop: -50,
    marginRight: -90,
  },

  body: {
    flexDirection: 'column',
  },

  table: {
    display: 'table',
    width: 'auto',
    margin: 'auto',
    marginBottom: 20,
  },

  tableRow: {
    flexDirection: 'row',
  },

  tableCol: {
    textAlign: 'center',
    padding: 5,
    border: '1px solid #000',
    fontSize: 12,
    overflow: 'hidden',
  },

  tableTitle: {
    marginBottom: 5,
    textAlign: 'center',
    marginTop: 12,
  },

  productTitle: {
    textAlign: 'center',
    fontSize: 16,
  },

  logo: {},

  textBold: {
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 5,
  },

  text: {
    fontFamily: 'Roboto',
    fontWeight: 'normal',
    fontSize: 12,
    marginBottom: 5,
  },

  totalValue: {
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'right',
    marginTop: -10,
  },
});

const costTableCols = ['Cheltuieli', 'Un/m', 'Cantitate', 'Pret', 'Suma'];

const materialTableCols = [
  'Material',
  'Un/m',
  'Lungimea',
  'Inaltimea',
  'Latimea',
  'Unitati',
  'Cantitate',
  'Pret',
  'Suma',
];
const serviceTableCols = [
  'Serviciu',
  'Un/m',
  'Lungimea',
  'Inaltimea',
  'Latimea',
  'Unitati',
  'Cantitate',
  'Pret',
  'Suma',
];

const PdfTable = ({ columnNames, propertyNames, data, totalValue }) => (
  <View>
    <Text style={{ ...styles.textBold, ...styles.tableTitle }}>{columnNames[0]}</Text>
    <View style={styles.table}>
      <View style={styles.tableRow}>
        {columnNames.map((col, index) => (
          <View
            style={{ ...styles.tableCol, width: `${100 / columnNames.length}%` }}
            key={index}
          >
            <Text style={styles.cellTextStyle}>{col}</Text>
          </View>
        ))}
      </View>
      {data.map((row, rowIndex) => (
        <View style={styles.tableRow} key={rowIndex}>
          {propertyNames.map((prop, propIndex) => (
            <View
              style={{ ...styles.tableCol, width: `${100 / columnNames.length}%` }}
              key={propIndex}
            >
              <Text style={styles.cellTextStyle}>
                {row[prop] === 0 ? '-' : row[prop]}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </View>
    <Text style={styles.totalValue}>Total: {totalValue} lei</Text>
  </View>
);

const PdfFile = ({ invoiceData }) => {
  const {
    client,
    address,
    phone,
    product,
    reduce,
    totalAmount,
    totalCostPrice,
    totalMaterialPrice,
    totalServicePrice,
  } = invoiceData;

  return (
    <Document language='ro'>
      <Page size='A4' style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {/* Partea stângă a header-ului */}
          <View style={styles.leftHeader}>
            <Text style={{ ...styles.textBold, marginBottom: 12 }}>Numele companiei</Text>
            <Text style={styles.text}>Bălți str.Decebal 22</Text>
            <Text style={styles.text}>Număr Comanda: 3</Text>
            <Text style={styles.text}>Client: {client}</Text>
            <Text style={styles.text}>Telefon: {phone}</Text>
            <Text style={styles.text}>Adresa: {address}</Text>
            <Text style={styles.text}>Reducere: {reduce}%</Text>
            <Text style={styles.text}>Suma calculată: {totalAmount} lei</Text>
          </View>

          {/* Partea dreaptă a header-ului */}
          <View style={styles.rightHeader}>
            <Image src={logo} style={styles.logo} />
          </View>
        </View>

        {/* Body cu tabele */}
        <View style={styles.body}>
          {Array.isArray(product) &&
            product.length > 0 &&
            product.map((prod, prodIndex) => (
              <View key={prodIndex}>
                <Text style={{ ...styles.textBold, ...styles.productTitle }}>
                  {prod.name}
                </Text>

                {prod.materials && prod.materials.length > 0 && (
                  <PdfTable
                    columnNames={materialTableCols}
                    propertyNames={[
                      'material',
                      'measure_unit',
                      'L',
                      'H',
                      'l',
                      'units',
                      'quantity_1',
                      'price',
                      'sum',
                    ]}
                    data={prod.materials}
                    totalValue={totalMaterialPrice}
                  />
                )}

                {prod.services && prod.services.length > 0 && (
                  <PdfTable
                    columnNames={serviceTableCols}
                    propertyNames={[
                      'service',
                      'measure_unit',
                      'L',
                      'H',
                      'l',
                      'units',
                      'quantity_1',
                      'price',
                      'sum',
                    ]}
                    data={prod.services}
                    totalValue={totalServicePrice}
                  />
                )}

                {prod.costs && prod.costs.length > 0 && (
                  <PdfTable
                    columnNames={costTableCols}
                    propertyNames={['cost', 'measure_unit', 'quantity_1', 'price', 'sum']}
                    data={prod.costs}
                    totalValue={totalCostPrice}
                  />
                )}
              </View>
            ))}
        </View>
      </Page>
    </Document>
  );
};

export default PdfFile;
