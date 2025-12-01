import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { useNavigate } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  paper: {
    padding: theme.spacing(3),
    marginTop: theme.spacing(2),
  },
  form: {
    marginTop: theme.spacing(2),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
}));

const validationSchema = Yup.object().shape({
  tin: Yup.string()
    .required("TIN is required")
    .min(10, "TIN must be at least 10 characters"),
  legalName: Yup.string()
    .required("Legal name is required")
    .min(3, "Legal name must be at least 3 characters"),
  phone: Yup.string()
    .required("Phone is required")
    .matches(/^[0-9]+$/, "Phone must contain only numbers"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  idNumber: Yup.string().required("ID Number is required"),
  idType: Yup.string().required("ID Type is required"),
});

function BuyerInfo({ onSubmit, buyerInfo }) {
  const classes = useStyles();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: buyerInfo || {
      tin: "",
      legalName: "",
      phone: "",
      email: "",
      idNumber: "",
      idType: "KID",
      city: "",
      houseNumber: "",
      region: "",
      country: "70",
      zone: "",
      kebele: "",
      vatNumber: "",
      wereda: "",
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values); // Save buyer info in App state
      navigate("/review"); // Navigate to review page only after successful submit
    },
  });

  return (
    <Paper className={classes.paper}>
      <Typography variant="h5" gutterBottom>
        Buyer Information
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Please enter the buyer details as required by MOR
      </Typography>

      <form className={classes.form} onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="tin"
              name="tin"
              label="Tax Identification Number (TIN)"
              value={formik.values.tin}
              onChange={formik.handleChange}
              error={formik.touched.tin && Boolean(formik.errors.tin)}
              helperText={formik.touched.tin && formik.errors.tin}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="legalName"
              name="legalName"
              label="Legal Name"
              value={formik.values.legalName}
              onChange={formik.handleChange}
              error={
                formik.touched.legalName && Boolean(formik.errors.legalName)
              }
              helperText={formik.touched.legalName && formik.errors.legalName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="phone"
              name="phone"
              label="Phone Number"
              value={formik.values.phone}
              onChange={formik.handleChange}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="idNumber"
              name="idNumber"
              label="ID Number"
              value={formik.values.idNumber}
              onChange={formik.handleChange}
              error={formik.touched.idNumber && Boolean(formik.errors.idNumber)}
              helperText={formik.touched.idNumber && formik.errors.idNumber}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="idType-label">ID Type</InputLabel>
              <Select
                labelId="idType-label"
                id="idType"
                name="idType"
                value={formik.values.idType}
                onChange={formik.handleChange}
              >
                <MenuItem value="KID">Kebele ID</MenuItem>
                <MenuItem value="PID">Passport ID</MenuItem>
                <MenuItem value="DL">Driver's License</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {/* Add more fields here if needed */}
        </Grid>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          className={classes.submit}
        >
          Save Buyer Information
        </Button>
      </form>
    </Paper>
  );
}

export default BuyerInfo;
