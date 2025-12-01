import React from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Button,
  Box,
  Divider,
} from "@material-ui/core";
import { QRCodeSVG } from "qrcode.react";
import { makeStyles } from "@material-ui/core/styles";
import { Print as PrintIcon } from "@material-ui/icons";

const useStyles = makeStyles((theme) => ({
  paper: {
    padding: theme.spacing(3),
    marginTop: theme.spacing(2),
    maxWidth: 600,
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: theme.spacing(2),
  },
  qrCode: {
    margin: "0 auto",
    display: "block",
    padding: theme.spacing(2),
  },
  divider: {
    margin: theme.spacing(2, 0),
  },
  printButton: {
    marginTop: theme.spacing(3),
  },
}));

function Receipt({ invoiceData, irn, qrCode }) {
  const classes = useStyles();

  const handlePrint = () => {
    window.print();
  };

  if (!invoiceData) {
    return (
      <Paper className={classes.paper}>
        <Typography variant="h5" align="center">
          No receipt data available
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper className={classes.paper}>
      <div className={classes.header}>
        <Typography variant="h5">ABC TRADING STORE</Typography>
        <Typography>VAT No: {invoiceData.buyerDetails.vatNumber}</Typography>
        <Typography>TIN: {invoiceData.buyerDetails.tin}</Typography>
      </div>

      <Divider className={classes.divider} />

      <Typography variant="h6">INVOICE</Typography>
      <TableContainer>
        <Table size="small">
          <TableBody>
            <TableRow>
              <TableCell>Invoice No:</TableCell>
              <TableCell>INV-{new Date().getTime()}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Date:</TableCell>
              <TableCell>{new Date().toLocaleString()}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Customer:</TableCell>
              <TableCell>{invoiceData.buyerDetails.legalName}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>TIN:</TableCell>
              <TableCell>{invoiceData.buyerDetails.tin}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Divider className={classes.divider} />

      <Typography variant="h6">ITEMS</Typography>
      <TableContainer>
        <Table>
          <TableBody>
            {invoiceData.itemList.map((item, index) => (
              <React.Fragment key={index}>
                <TableRow>
                  <TableCell colSpan={2}>
                    <strong>
                      {item.lineNumber}. {item.productDescription}
                    </strong>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    Qty: {item.quantity} {item.unit}
                  </TableCell>
                  <TableCell align="right">
                    @ {item.unitPrice.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Amount:</TableCell>
                  <TableCell align="right">
                    {item.preTaxValue.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>VAT ({item.taxCode}):</TableCell>
                  <TableCell align="right">
                    {item.taxAmount.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Total:</TableCell>
                  <TableCell align="right">
                    {item.totalLineAmount.toFixed(2)}
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Divider className={classes.divider} />

      <TableContainer>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                <strong>SUBTOTAL:</strong>
              </TableCell>
              <TableCell align="right">
                {invoiceData.itemList
                  .reduce((sum, item) => sum + item.preTaxValue, 0)
                  .toFixed(2)}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>VAT TOTAL:</strong>
              </TableCell>
              <TableCell align="right">
                {invoiceData.itemList
                  .reduce((sum, item) => sum + item.taxAmount, 0)
                  .toFixed(2)}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>GRAND TOTAL:</strong>
              </TableCell>
              <TableCell align="right">
                {invoiceData.itemList
                  .reduce((sum, item) => sum + item.totalLineAmount, 0)
                  .toFixed(2)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Divider className={classes.divider} />

      <Typography>Payment Mode: {invoiceData.paymentDetails.mode}</Typography>

      <Divider className={classes.divider} />

      <Typography>IRN: {irn}</Typography>

      <Box className={classes.qrCode}>
        <QRCodeSVG value={qrCode} size={128} />
      </Box>

      <Typography align="center">THANK YOU FOR YOUR BUSINESS!</Typography>

      <Box textAlign="center" className={classes.printButton}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<PrintIcon />}
          onClick={handlePrint}
        >
          Print Receipt
        </Button>
      </Box>
    </Paper>
  );
}

export default Receipt;
