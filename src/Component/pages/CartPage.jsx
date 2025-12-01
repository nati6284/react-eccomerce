import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contex/CartContext";
import ApiService from "../../Service/ApiService";
import "../../Style/cart.css";

const CartPage = () => {
  const { cart, dispatch } = useCart();
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  // Example: VAT rate (you can make this dynamic from backend)
  const vatRate = 0.15;

  // Helper to display messages
  const showMessage = (msg, duration = 3000) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), duration);
  };

  const incrementItem = (product) => {
    dispatch({ type: "INCREMENT_ITEM", payload: product });
  };

  const decrementItem = (product) => {
    const cartItem = cart.find((item) => item.id === product.id);
    if (cartItem && cartItem.quantity > 1) {
      dispatch({ type: "DECREMENT_ITEM", payload: product });
    } else {
      dispatch({ type: "REMOVE_ITEM", payload: product });
    }
  };

  // Price calculations
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const vatAmount = subtotal * vatRate;
  const grandTotal = subtotal + vatAmount;

  const handleCheckout = async () => {
    if (!ApiService.isAuthenticated()) {
      showMessage("You need to login first before placing an order");
      setTimeout(() => navigate("/login"), 3000);
      return;
    }

    // Example buyer details (later: collect from form or user profile)
    const buyerDetails = {
      City: "Addis Ababa",
      Email: "buyer@example.com",
      HouseNumber: "12",
      IdNumber: "AB123456",
      IdType: "Passport",
      Tin: "1234567890",
      LegalName: "Buyer Ltd",
      Phone: "0911223344",
      Region: "Addis Ababa"
    };

    // MOR Invoice JSON format
    const invoiceRequest = {
      BuyerDetails: buyerDetails,
      DocumentDetails: {
        DocumentNumber: "INV-" + Date.now(),
        IssueDate: new Date().toISOString(),
        InvoiceType: "Sales",
        Currency: "ETB"
      },
      ItemList: cart.map((item) => ({
        ItemCode: item.id.toString(),
        ItemName: item.name,
        Quantity: item.quantity,
        UnitPrice: item.price,
        TotalAmount: item.price * item.quantity,
        VATRate: vatRate * 100,
        VATAmount: item.price * item.quantity * vatRate
      })),
      PaymentDetails: {
        PaymentMethod: "Cash",
        PaidAmount: grandTotal
      },
      ValueDetails: {
        SubTotal: subtotal,
        VATTotal: vatAmount,
        GrandTotal: grandTotal
      },
      Version: "1.0",
      SourceSystem: "POS-React"
    };

    try {
      const response = await ApiService.submitInvoice(invoiceRequest);

      if (response.status === 200 && response.data) {
        showMessage("Invoice submitted successfully! QR & IRN received.", 5000);
        console.log("QR Code:", response.data.qrCode);
        console.log("IRN:", response.data.irn);
        dispatch({ type: "CLEAR_CART" });
      } else {
        showMessage(response.data?.message || "Failed to submit invoice");
      }
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          error.message ||
          "Error submitting invoice"
      );
    }
  };

  return (
    <div className="cart-page">
      <h1>Cart</h1>
      {message && <p className="response-message">{message}</p>}

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <img src={item.imageUrl} alt={item.name} />
                <div>
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                  <div className="quantity-controls">
                    <button onClick={() => decrementItem(item)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => incrementItem(item)}>+</button>
                  </div>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="totals">
            <h2>Subtotal: ${subtotal.toFixed(2)}</h2>
            <h3>VAT ({(vatRate * 100).toFixed(0)}%): ${vatAmount.toFixed(2)}</h3>
            <h2>Total: ${grandTotal.toFixed(2)}</h2>
          </div>

          <button className="checkout-button" onClick={handleCheckout}>
            Checkout & Submit to MOR
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
