import React, { useMemo, useState } from "react";
import "../styles/checkout.css";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "United States",
    city: "",
    phoneCountry: "+1",
    phone: "",
    company: "",
    vat: "",
    address: ""
  });

  const paymentOptions = [
    { id: "card", label: "Credit Card", note: "Pay with your credit card", fee: 0 },
    { id: "cod", label: "Payment on delivery", note: "+$15 payment processing fee", fee: 15 },
    { id: "paypal", label: "Paypal account", note: "Connect to your account", fee: 0 }
  ];

  const deliveryOptions = [
    { id: "dhl", label: "$15 – DHL Fast Delivery", sub: "Get it by Tomorrow", price: 15 },
    { id: "fedex", label: "Free Delivery – FedEx", sub: "Get it by Friday, 13 Dec 2025", price: 0 },
    { id: "express", label: "$49 – Express Delivery", sub: "Get it today", price: 49 }
  ];

  const [selectedPayment, setSelectedPayment] = useState(paymentOptions[0].id);
  const [selectedDelivery, setSelectedDelivery] = useState(deliveryOptions[0].id);
  const [coupon, setCoupon] = useState("");

  // Example static numbers to mirror the mockup
  const subtotal = 8094;
  const savings = 0;
  const tax = 199;

  const deliveryPrice = useMemo(
    () => deliveryOptions.find((d) => d.id === selectedDelivery)?.price ?? 0,
    [selectedDelivery]
  );
  const paymentFee = useMemo(
    () => paymentOptions.find((p) => p.id === selectedPayment)?.fee ?? 0,
    [selectedPayment]
  );

  const total = subtotal - savings + tax + deliveryPrice + paymentFee;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleApplyCoupon(e) {
    e.preventDefault();
    if (!coupon.trim()) return;
    alert(`Coupon "${coupon}" applied (demo only).`);
  }

  return (
    <div className="checkout-page">
      <div className="checkout-shell">
        {/* Stepper */}
        <div className="steps">
          <div className="step done">
            <span className="dot" />
            <span>Cart</span>
          </div>
          <div className="step active">
            <span className="dot" />
            <span>Checkout</span>
          </div>
          <div className="step">
            <span className="dot" />
            <span>Order summary</span>
          </div>
        </div>

        <div className="checkout-grid">
        <div className="checkout-left">
          <div className="panel">
            <h3 className="section-title">Delivery Details</h3>

            <div className="form-grid two">
              <div className="form-control">
                <label>Your name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Bonnie Green"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-control">
                <label>Your email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@flowbite.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-grid two">
              <div className="form-control">
                <label>Country</label>
                <select name="country" value={form.country} onChange={handleChange}>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>Germany</option>
                  <option>India</option>
                </select>
              </div>

              <div className="form-control">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="San Francisco"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-grid two">
              <div className="form-control">
                <label>Phone Number</label>
                <div className="phone-input">
                  <select
                    name="phoneCountry"
                    value={form.phoneCountry}
                    onChange={handleChange}
                  >
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+49">+49</option>
                    <option value="+91">+91</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="123-456-7890"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-control">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@flowbite.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-grid two">
              <div className="form-control">
                <label>Company name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Flowbite LLC"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-control">
                <label>VAT number</label>
                <input
                  type="text"
                  name="vat"
                  placeholder="DE42313253"
                  value={form.vat}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-control">
              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Street, Building, Apartment"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <button type="button" className="btn-link">
              + Add new address
            </button>
          </div>

          <div className="panel">
            <h3 className="section-title">Payment</h3>
            <div className="card-options">
              {paymentOptions.map((opt) => (
                <label key={opt.id} className="card-option">
                  <input
                    className="radio"
                    type="radio"
                    name="payment"
                    value={opt.id}
                    checked={selectedPayment === opt.id}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                  />
                  <div className="card">
                    <div className="card-title">{opt.label}</div>
                    <div className="card-sub">{opt.note}</div>
                    <div className="card-actions">
                      <button type="button" className="btn-text">Delete</button>
                      <span className="divider">·</span>
                      <button type="button" className="btn-text">Edit</button>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3 className="section-title">Delivery Methods</h3>
            <div className="card-options">
              {deliveryOptions.map((opt) => (
                <label key={opt.id} className="card-option">
                  <input
                    className="radio"
                    type="radio"
                    name="delivery"
                    value={opt.id}
                    checked={selectedDelivery === opt.id}
                    onChange={(e) => setSelectedDelivery(e.target.value)}
                  />
                  <div className="card">
                    <div className="card-title">{opt.label}</div>
                    <div className="card-sub">{opt.sub}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="panel">
            <form className="coupon-row" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                placeholder="Enter a gift card, voucher or promotional code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
              <button type="submit" className="btn-secondary">Apply</button>
            </form>
          </div>
        </div>

        <div className="checkout-right">
          <div className="panel sticky">
            <div className="summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Savings</span>
                <span>0</span>
              </div>
              <div className="summary-row">
                <span>Store Pickup</span>
                <span>${deliveryPrice.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${tax.toLocaleString()}</span>
              </div>

              {paymentFee > 0 && (
                <div className="summary-row">
                  <span>Payment Fee</span>
                  <span>${paymentFee.toLocaleString()}</span>
                </div>
              )}

              <hr className="summary-divider" />

              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>

              <button className="btn-primary">Proceed to Payment</button>

              <p className="tiny-note">
                One or more items in your cart require an account.{" "}
                <a href="#" className="link">Sign in</a> or{" "}
                <a href="#" className="link">create an account now</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}



