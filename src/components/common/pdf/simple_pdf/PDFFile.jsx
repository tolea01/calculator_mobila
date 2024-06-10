import React from 'react';
import { Page, Text, View, Document, Image } from '@react-pdf/renderer';
import logo from '../../../../assets/images/logo2.png';
import QRCode from '../../../../assets/images/qr-code.png';
import { styles } from '../detailed_pdf/PDFStyles';
import sponsorLogo1 from '../../../../assets/images/blumb.png';
import sponsorLogo2 from '../../../../assets/images/company.png';
import sponsorLogo3 from '../../../../assets/images/crististil.png';
import sponsorLogo4 from '../../../../assets/images/eegger.png';
import sponsorLogo5 from '../../../../assets/images/hettich.png';
import sponsorLogo6 from '../../../../assets/images/kronospan.png';
import sponsorLogo7 from '../../../../assets/images/numina.png';

const PdfFile = ({ invoiceData }) => {
  const {
    id,
    client,
    address,
    phone,
    product,
    reduce,
    totalAmount,
    totalAmountBeforeReduction,
  } = invoiceData;
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate().toString().padStart(2, '0')}.${(
    currentDate.getMonth() + 1
  )
    .toString()
    .padStart(2, '0')}.${currentDate.getFullYear()}`;

  const calculateTotalSum = (prod) => {
    const materialsSum = prod.materials.reduce(
      (acc, curr) => acc + parseFloat(curr.sum),
      0,
    );
    const servicesSum = prod.services.reduce(
      (acc, curr) => acc + parseFloat(curr.sum),
      0,
    );
    const costsSum = prod.costs.reduce((acc, curr) => acc + parseFloat(curr.sum), 0);
    return (materialsSum + servicesSum + costsSum).toFixed(2);
  };

  return (
    <Document language='ro'>
      <Page size='A4' style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {/* Left header */}
          <View style={styles.leftHeader}>
            <Text style={{ ...styles.textBold, marginBottom: 3 }}>
              DIA-GREAT WOOD SRL c.f 1021602001647
            </Text>
            <Text style={{ ...styles.text, marginBottom: 3 }}>
              c/d IBAN MD53ML000000022518211620
            </Text>
            <Text style={{ ...styles.text, marginBottom: 8 }}>MOLDMD2x321</Text>
            <Text style={styles.text}>Adresa juridica: or.Bălți</Text>
            <Text style={{ ...styles.text, marginBottom: 8 }}>
              Telefon de contact: 078868111
            </Text>
            <Text style={{ ...styles.text, marginBottom: 8, fontWeight: 'bold' }}>
              Comanda № {id} din data de {formattedDate}
            </Text>
            <Text style={styles.text}>Client: {client}</Text>
            <Text style={styles.text}>Telefon: {phone}</Text>
            <Text style={styles.text}>Adresa: {address}</Text>
            {reduce !== 0 && (
              <>
                <Text style={styles.text}>
                  Reducere din suma serviciilor prestate: {reduce}%
                </Text>
                <Text style={styles.text}>
                  Suma fără reducere: {totalAmountBeforeReduction} lei
                </Text>
              </>
            )}
            <Text style={styles.text}>Suma calculată: {totalAmount} lei</Text>
          </View>

          {/* Right header */}
          <View style={styles.rightHeader}>
            <Image src={QRCode} style={styles.qrCode} />
            <Image src={logo} style={styles.logo} />
          </View>
        </View>

        {/* Body with table */}
        <View style={styles.body}>
          {Array.isArray(product) && product.length > 0 && (
            <View>
              <View style={styles.table}>
                <View style={styles.tableRow}>
                  <View style={{ ...styles.tableCol, width: '50%' }}>
                    <Text style={{ ...styles.tableColText, fontWeight: 'bold' }}>
                      Produs
                    </Text>
                  </View>
                  <View style={{ ...styles.tableCol, width: '50%' }}>
                    <Text style={{ ...styles.tableColText, fontWeight: 'bold' }}>
                      Suma totala
                    </Text>
                  </View>
                </View>
                {product.map((prod) => (
                  <View style={styles.tableRow} key={prod.id}>
                    <View style={{ ...styles.tableCol, width: '50%' }}>
                      <Text style={styles.tableColText}>{prod.name}</Text>
                    </View>
                    <View style={{ ...styles.tableCol, width: '50%' }}>
                      <Text style={styles.tableColText}>{calculateTotalSum(prod)}</Text>
                    </View>
                  </View>
                ))}
              </View>
              <Text style={styles.totalValue}>Total: {totalAmount} lei</Text>
            </View>
          )}

          {/* Legal agreement */}
          <View style={styles.legalAgreementContainer}>
            <Text style={styles.legalAgreementContent}>
              Subsemnatul/Subsemnata, {client}, domiciliat în {address} și contactabil la
              numărul de telefon {phone}, declar că am primit, am citit și am înțeles în
              totalitate factura cu numărul {id} emisă de către DIA-GREAT WOOD SRL.
            </Text>
            <Text style={styles.legalAgreementContent}>
              Prin prezenta, declar că nu am nicio obiecție sau pretenție împotriva
              companiei în legătură cu produsele/serviciile furnizate sau cu prețurile
              aferente acestora.
            </Text>
            <Text style={styles.legalAgreementContent}>
              În semn de acord, semnez prezenta declarație fără nici o obiecție.
            </Text>
            <Text style={styles.legalAgreementDate}>{formattedDate}</Text>
          </View>

          {/* Signature Lines */}
          <View style={styles.signatureContainer}>
            {/* Left Signature Line */}
            <View style={styles.signatureLine}>
              <Text style={styles.signatureText}>Semnătura Companiei</Text>
            </View>

            {/* Right Signature Line */}
            <View style={styles.signatureLine}>
              <Text style={styles.signatureText}>Semnătura Clientului</Text>
            </View>
          </View>

          {/* Sponsor Logos */}
          <View style={styles.sponsorLogosContainer}>
            <View style={styles.sponsorRow}>
              <Image src={sponsorLogo1} style={styles.sponsorLogo} />
              <Image src={sponsorLogo2} style={styles.sponsorLogo} />
              <Image src={sponsorLogo3} style={styles.sponsorLogo} />
              <Image src={sponsorLogo4} style={styles.sponsorLogo} />
              <Image src={sponsorLogo7} style={styles.sponsorLogo} />
              <Image src={sponsorLogo5} style={styles.sponsorLogo} />
              <Image src={sponsorLogo6} style={styles.sponsorLogo} />
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default PdfFile;
