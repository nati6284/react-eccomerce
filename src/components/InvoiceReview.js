import React from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Grid,
  Box,
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  paper: {
    padding: theme.spacing(3),
    marginTop: theme.spacing(2),
  },
  table: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
  totalRow: {
    fontWeight: "bold",
  },
}));

function InvoiceReview({ cart, buyerInfo, onSubmit }) {
  const classes = useStyles();

  // Calculate subtotal, tax, total
  const calculateTotals = () => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.15; // 15% VAT
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const { subtotal, tax, total } = calculateTotals();

  // Generate a unique invoice number (simple example)
  const generateInvoiceNumber = () => {
    const now = new Date();
    return `INV-${now.getFullYear()}${(now.getMonth() + 1)
      .toString()
      .padStart(2, "0")}${now
      .getDate()
      .toString()
      .padStart(2, "0")}-${Math.floor(Math.random() * 1000)}`;
  };

  const handleSubmit = () => {
    if (!buyerInfo) {
      alert("Please enter buyer information.");
      return;
    }
    if (cart.length === 0) {
      alert("Cart is empty.");
      return;
    }

    const invoiceNumber = generateInvoiceNumber();
    const invoiceDate = new Date().toISOString().split("T")[0]; // yyyy-MM-dd

    // Construct invoice data object according to MOR API spec
    const invoiceData = {
      buyerDetails: {
        ...buyerInfo,
        vatNumber: buyerInfo.vatNumber || "123475885858",
      },
      documentDetails: {
        documentNumber: invoiceNumber,
        documentDate: invoiceDate,
        documentType: "INV",
      },
      itemList: cart.map((item, index) => ({
        itemCode: item.id,
        productDescription: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        unit: item.unit || "PCS",
        taxCode: item.taxCode || "VAT15", // standard tax code
        taxAmount: +(item.price * item.quantity * 0.15).toFixed(2),
        preTaxValue: +(item.price * item.quantity).toFixed(2),
        totalLineAmount: +(item.price * item.quantity * 1.15).toFixed(2),
        lineNumber: index + 1,
      })),
      paymentDetails: {
        mode: "CASH",
        paymentTerm: "IMMEDIATE",
      },
      sellerDetails: {
        tin: "1234567890",
        legalName: "My Store Ltd.",
        phone: "0911000000",
        email: "contact@mystore.com",
        address: {
          city: "Addis Ababa",
          region: "Addis Ababa",
          houseNumber: "100",
          street: "Main St",
        },
      },
      valueDetails: {
        taxableValue: +subtotal.toFixed(2),
        vatAmount: +tax.toFixed(2),
        invoiceTotal: +total.toFixed(2),
      },
      transactionType: "SALE",
      version: "1.0",
    };

    console.log("Submitting invoice data:", invoiceData);

    onSubmit(invoiceData);
  };

  return (
    <Paper className={classes.paper}>
      <Typography variant="h5" gutterBottom>
        Invoice Review
      </Typography>

      <Typography variant="h6" gutterBottom>
        Buyer Information
      </Typography>
      {buyerInfo ? (
        <Typography>
          <strong>Name:</strong> {buyerInfo.legalName}
          <br />
          <strong>TIN:</strong> {buyerInfo.tin}
          <br />
          <strong>Phone:</strong> {buyerInfo.phone}
          <br />
          <strong>Email:</strong> {buyerInfo.email}
        </Typography>
      ) : (
        <Typography color="error">No buyer information provided.</Typography>
      )}

      <Typography variant="h6" style={{ marginTop: 16 }} gutterBottom>
        Items
      </Typography>
      <TableContainer className={classes.table}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Item</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Qty</TableCell>
              <TableCell align="right">Tax (15%)</TableCell>
              <TableCell align="right">Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cart.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.name}</TableCell>
                <TableCell align="right">{item.price.toFixed(2)}</TableCell>
                <TableCell align="right">{item.quantity}</TableCell>
                <TableCell align="right">
                  {(item.price * item.quantity * 0.15).toFixed(2)}
                </TableCell>
                <TableCell align="right">
                  {(item.price * item.quantity * 1.15).toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
            <TableRow className={classes.totalRow}>
              <TableCell colSpan={4} align="right">
                Subtotal:
              </TableCell>
              <TableCell align="right">{subtotal.toFixed(2)}</TableCell>
            </TableRow>
            <TableRow className={classes.totalRow}>
              <TableCell colSpan={4} align="right">
                VAT (15%):
              </TableCell>
              <TableCell align="right">{tax.toFixed(2)}</TableCell>
            </TableRow>
            <TableRow className={classes.totalRow}>
              <TableCell colSpan={4} align="right">
                Total:
              </TableCell>
              <TableCell align="right">{total.toFixed(2)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={4}>
        <Grid container justifyContent="flex-end">
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit to MOR
          </Button>
        </Grid>
      </Box>
    </Paper>
  );
}

export default InvoiceReview;
