import React from 'react';
import { Page, Text, Document, StyleSheet, View } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#E4E4E4',
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
  table: {
    display: 'table',
    width: 'auto',
    margin: 'auto',
  },
  tableRow: {
    flexDirection: 'row',
    // marginTop: '20px',
  },
  tableCol: {
    width: '25%',
    padding: 5,
    border: '1px solid #000',
  },
});

const PdfFile = () => {
  const data = [
    { field1: 'Value11', field2: 'Value12', field3: 'Value13', field4: 'Value14' },
    { field1: 'Value21', field2: 'Value22', field3: 'Value23', field4: 'Value24' },
    { field1: 'Value31', field2: 'Value32', field3: 'Value33', field4: 'Value34' },
  ];

  return (
    <Document>
      <Page size='A4' style={styles.page}>
        <View style={styles.section}>
          <Text>Test</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text>Col1</Text>
              </View>
              <View style={styles.tableCol}>
                <Text>Col2</Text>
              </View>
              <View style={styles.tableCol}>
                <Text>Col3</Text>
              </View>
              <View style={styles.tableCol}>
                <Text>Col4</Text>
              </View>
            </View>
            {data.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <View style={styles.tableCol}>
                  <Text>{item.field1}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field2}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field3}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field4}</Text>
                </View>
              </View>
            ))}
            {data.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <View style={styles.tableCol}>
                  <Text>{item.field1}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field2}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field3}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field4}</Text>
                </View>
              </View>
            ))}
            {data.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <View style={styles.tableCol}>
                  <Text>{item.field1}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field2}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field3}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field4}</Text>
                </View>
              </View>
            ))}

            {data.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <View style={styles.tableCol}>
                  <Text>{item.field1}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field2}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field3}</Text>
                </View>
                <View style={styles.tableCol}>
                  <Text>{item.field4}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default PdfFile;
