import React from 'react';
import { StyleSheet, Font } from '@react-pdf/renderer';
import RobotoRegular from '../../../assets/fonts/Roboto-Regular.ttf';
import RobotoBold from '../../../assets/fonts/Roboto-Bold.ttf';

Font.register({
  family: 'Roboto',
  fonts: [
    { src: RobotoRegular, fontWeight: 'normal' },
    { src: RobotoBold, fontWeight: 'bold' },
  ],
});

export const styles = StyleSheet.create({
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
  },

  productTitle: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 5,
  },

  logo: {},

  textBold: {
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
  },

  text: {
    fontFamily: 'Roboto',
    fontWeight: 'normal',
    fontSize: 12,
    marginBottom: 4,
  },

  totalValue: {
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'right',
    marginTop: -10,
    marginBottom: 7,
  },
});
