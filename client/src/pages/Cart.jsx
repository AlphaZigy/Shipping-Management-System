// src/pages/Cart.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector }    from "react-redux";
import { Link, useNavigate, useParams }          from "react-router-dom";
import { motion }                      from "framer-motion";
import {
  resetCart,
  deleteItem,
} from "../redux/cart";
import emptyCart                       from "../assets/gif2.gif";
import {
  FaRegTrashCan,
  FaDeleteLeft,
  FaCartFlatbedSuitcase
} from "react-icons/fa6";

const API = "http://127.0.0.1:8000/api";

const Cart = () => {
  const dispatch       = useDispatch();
  const navigate       = useNavigate();
  const cartItems      = useSelector(state => state.ps.products ?? []);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const user            = useSelector(state => state.auth.user);

  const [customer, setCustomer] = useState({
    name:  user?.name || "",
    email: user?.email || "",
    phone: user?.phone || ""
  });

  const [payMethod, setPayMethod] = useState('card');
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({ street: '', city: '', state: '', postal_code: '', country: '' });
  const [selectedOrigins, setSelectedOrigins] = useState({});
  const [selectedDestinations, setSelectedDestinations] = useState({});
  const [totalAmt, setTotalAmt] = useState(0);

  useEffect(() => {
    setTotalAmt(
      cartItems.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0)
    );
  }, [cartItems]);

  // Fetch addresses on mount
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    fetch(`${API}/addresses/`)
      .then(res => res.json())
      .then(data => setAddresses(data));
  }, []);

  useEffect(() => {
    setCustomer({
      name:  user?.name || "",
      email: user?.email || "",
      phone: user?.phone || ""
    });
  }, [user]);

  const handleCustomerChange = e => {
    const { name, value } = e.target;
    setCustomer(c => ({ ...c, [name]: value }));
  };

  const handleAddressChange = (type, itemId, value) => {
    if (type === 'origin') setSelectedOrigins(o => ({ ...o, [itemId]: value }));
    else setSelectedDestinations(d => ({ ...d, [itemId]: value }));
  };

  const handleNewAddressChange = e => {
    const { name, value } = e.target;
    setNewAddress(a => ({ ...a, [name]: value }));
  };

  const handleAddAddress = async () => {
    const res = await fetch(`${API}/addresses/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newAddress)
    });
    const addr = await res.json();
    if (addr.id) {
      setAddresses(a => [...a, addr]);
      setNewAddress({ street: '', city: '', state: '', postal_code: '', country: '' });
      alert('Address added!');
    } else {
      alert('Failed to add address.');
    }
  };

  const handleCheckout = async () => {
    const { name, email, phone } = customer;
    if (!name || !email || !phone) {
      return alert("Please enter your name, email, and phone.");
    }
    if (cartItems.length === 0) {
      return alert("Your cart is empty.");
    }

    // // Get JWT token
    // const token = localStorage.getItem('accessToken');
    // if (!token) {
    //   alert("You must be signed in to check out.");
    //   navigate('/sign-in');
    //   return;
    // }

    // // 1) Prompt for payment method
    let method = payMethod;
    if (!method) {
      method = window.prompt("Enter payment method: 'card', 'ecocash', 'onemoney', or 'telecash'", "card");
      if (!method) return;
      setPayMethod(method);
    }

    // 2) Create Shipments & Orders (one order for all items for simplicity)
    const shipmentObjs = [];
    for (const item of cartItems) {
      const originId = selectedOrigins[item._id];
      const destinationId = selectedDestinations[item._id];
      if (!originId || !destinationId) {
        alert('Please select origin and destination addresses for all items.');
        return;
      }
      // Find the full address objects
      const origin = addresses.find(addr => addr.id === parseInt(originId));
      const destination = addresses.find(addr => addr.id === parseInt(destinationId));
      if (!origin || !destination) {
        alert('Invalid address selection.');
        return;
      }
      // Prepare shipment object (send full address fields)
      shipmentObjs.push({
        tracking_number: `TRK-${Date.now()}-${Math.floor(Math.random()*1000)}`,
        service_name: item.name,
        origin: {
          street: origin.street,
          city: origin.city,
          state: origin.state,
          postal_code: origin.postal_code,
          country: origin.country
        },
        destination: {
          street: destination.street,
          city: destination.city,
          state: destination.state,
          postal_code: destination.postal_code,
          country: destination.country
        },
        status: 'pending',
        estimated_delivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }

    // Create a single shipment (or loop if you want multiple orders)
    // We'll use the first shipment for the order for simplicity
    const ship = await fetch(`${API}/shipments/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shipmentObjs[0])
    }).then(r => r.json());

    // Create a single order for all shipments
    const order = await fetch(`${API}/orders/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        shipment: ship.id, 
        customer: name,
        email: customer.email, // <-- ADD THIS LINE
        service: cartItems.map(p => p.name).join(", "),
        date: new Date().toISOString().split("T")[0],
        status: "pending"
      })
    }).then(r => r.json());

    // if (!order.id) {
    //   alert("Order creation failed. Please sign in and try again.");
    //   return;
    // }

    // 3) Initiate Paynow
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0);
    const paynowResp = await fetch(`${API}/paynow/initiate/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: totalAmount,
        reference: `ORD-${order.id}`,
        email,
        phone,
        method,
        order_id: order.id
      })
    }).then(r => r.json());

    if (paynowResp.error) {
      return alert("Payment init failed: " + paynowResp.error);
    }

    // 4) Clear cart & handle Paynow response
    dispatch(resetCart());

    if (paynowResp.redirect_url) {
      window.location.href = paynowResp.redirect_url; // Card payment
    } else if (paynowResp.poll_url) {
      alert(
        `Mobile payment initiated!\n\nInstructions: ${paynowResp.instructions || ''}\n\nYou can check payment status at: ${paynowResp.poll_url}`
      );
      // Optionally, redirect or show a status page
    } else {
      alert("Payment initiated, but no redirect or poll URL returned.");
    }
  };

  return (
    <div className="container my-5">
      <h3>Your Cart</h3>
      <p>Review services and enter delivery details if different from your details.</p>

      {cartItems.length > 0 ? (
        <>
          <div className="mb-4 row g-3">
            {["name","email","phone"].map(field => (
              <div key={field} className="col-md-4">
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  className="form-control"
                  placeholder={field.charAt(0).toUpperCase()+field.slice(1)}
                  value={customer[field]}
                  onChange={handleCustomerChange}
                />
              </div>
            ))}
          </div>

          {/* Address selection for each cart item */}
          {cartItems.map(item => (
            <div key={item._id} className="mb-3 row g-2 align-items-end">
              <div className="col-md-5">
                <label className="form-label">Origin Address</label>
                <select
                  className="form-select"
                  value={selectedOrigins[item._id] || ''}
                  onChange={e => handleAddressChange('origin', item._id, e.target.value)}
                >
                  <option value="">Select Origin</option>
                  {addresses.map(addr => (
                    <option key={addr.id} value={addr.id}>
                      {addr.street}, {addr.city}, {addr.country}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-5">
                <label className="form-label">Destination Address</label>
                <select
                  className="form-select"
                  value={selectedDestinations[item._id] || ''}
                  onChange={e => handleAddressChange('destination', item._id, e.target.value)}
                >
                  <option value="">Select Destination</option>
                  {addresses.map(addr => (
                    <option key={addr.id} value={addr.id}>
                      {addr.street}, {addr.city}, {addr.country}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}

          {/* New address form */}
          <div className="mb-4">
            <h5>Add New Address</h5>
            <div className="row g-2">
              {['street','city','state','postal_code','country'].map(field => (
                <div key={field} className="col-md-2">
                  <input
                    type="text"
                    name={field}
                    className="form-control"
                    placeholder={field.replace('_',' ').toUpperCase()}
                    value={newAddress[field]}
                    onChange={handleNewAddressChange}
                  />
                </div>
              ))}
              <div className="col-md-2">
                <button className="btn btn-outline-success w-100" onClick={handleAddAddress} type="button">
                  Add Address
                </button>
              </div>
            </div>
          </div>

          {/* Cart */}
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>#</th><th>Service</th><th>Details</th>
                  <th>Price</th><th>Total</th><th></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => {
                  const price   = item.price ?? 0;
                  const subTotal = price * item.quantity;
                  const details  = item.details || {};
                  return (
                    <tr key={item._id}>
                      <td>{item._id}</td>
                      <td><Link to={`/product/${item._id}`}>{item.name}</Link></td>
                      <td>
                        {Object.entries(details).map(([k,v]) =>
                          v && typeof v==="object"
                            ? Object.entries(v).map(([sk,sv])=>(
                                <div key={`${k}.${sk}`}>{sk}: {sv}</div>
                              ))
                            : <div key={k}>{k}: {v}</div>
                        )}
                      </td>
                      <td>${price.toFixed(2)}</td>
                      <td>${subTotal.toFixed(2)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={()=>dispatch(deleteItem(item._id))}
                        >
                          <FaDeleteLeft/>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <button
              className="btn btn-outline-secondary"
              onClick={()=>dispatch(resetCart())}
            >
              <FaRegTrashCan/> Reset Cart
            </button>
            <h4>Total: ${totalAmt.toFixed(2)}</h4>
          </div>

          <div className="d-flex justify-content-end mt-3">
            <select
              className="form-select w-auto me-2"
              value={payMethod}
              onChange={e => setPayMethod(e.target.value)}
              style={{ display: "inline-block", width: "auto" }}
            >
              <option value="card">Card</option>
              <option value="ecocash">Ecocash</option>
              <option value="onemoney">OneMoney</option>
              <option value="telecash">Telecash</option>
            </select>
            <button
              className="btn btn-primary"
              onClick={handleCheckout}
            >
              <FaCartFlatbedSuitcase/> Check Out & Pay
            </button>
          </div>
        </>
      ) : (
        <motion.div
          initial={{y:30,opacity:0}}
          animate={{y:0,opacity:1}}
          transition={{duration:0.4}}
          className="d-flex flex-column align-items-center"
        >
          <img src={emptyCart} height={200} alt="emptyCart" className="mb-4"/>
          <h2>Your Cart is Empty!</h2>
          <p>Add services to get started.</p>
          <Link to="/" className="btn btn-outline-primary mt-3">
            Continue Shopping
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Cart;
