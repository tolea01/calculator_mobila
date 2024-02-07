import { StyleSheet, Font } from '@react-pdf/renderer';
import RobotoRegular from '../../../../assets/fonts/Roboto-Regular.ttf';
import RobotoBold from '../../../../assets/fonts/Roboto-Bold.ttf';

Font.register({
  family: 'Roboto',
  fonts: [
    { src: RobotoRegular, fontWeight: 'semibold' },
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
    flexDirection: 'row',
    width: '50%',
    justifyContent: 'space-evenly',
    marginRight: -40,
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

  tableColText: {
    fontFamily: 'Roboto',
    fontWeight: 'semibold',
    fontSize: 12,
    marginBottom: 0,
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

  logo: {
    width: 90,
    height: 90,
  },

  qrCode: {
    width: 70,
    height: 70,
    marginTop: 22,
    marginRight: -40,
  },

  textBold: {
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
  },

  text: {
    fontFamily: 'Roboto',
    fontWeight: 'semibold',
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

  signatureContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  signatureLine: {
    borderBottom: 1,
    width: '40%',
    paddingTop: 5,
    marginBottom: 10,
    position: 'relative',
  },

  signatureText: {
    fontFamily: 'Roboto',
    fontWeight: 'semibold',
    textAlign: 'center',
    fontSize: 8,
    position: 'absolute',
    top: 10,
    left: '50%',
    transform: 'translateX(-50%)',
  },

  legalAgreementContainer: {
    marginTop: 20,
  },

  legalAgreementContent: {
    fontFamily: 'Roboto',
    fontWeight: 'semibold',
    fontSize: 12,
    marginBottom: 4,
  },

  legalAgreementDate: {
    fontFamily: 'Roboto',
    fontWeight: 'semibold',
    fontSize: 12,
    textAlign: 'right',
    marginBottom: 5,
  },

  sponsorLogosContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 50,
  },

  sponsorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  sponsorLogo: {
    width: 70,
    height: 50,
  },
});
