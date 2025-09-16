// src/pages/Dash.jsx
import React, { useState, useEffect } from 'react';
import { services } from '../../constants';

const API_URL = 'http://127.0.0.1:8000/api';

const Dash = () => {
  const [activeTab, setActiveTab] = useState('analytics');

  // Data state
  const [shipments, setShipments] = useState([]);
  const [orders, setOrders]       = useState([]);
  const [payments, setPayments]   = useState([]);

  // Form state for Shipments
  const [newShipment, setNewShipment] = useState({
    clientEmail: '',
    serviceName: services[0].serviceName,
    origin: '',
    destination: '',
    status: 'In Transit'
  });
  const [editingShipment, setEditingShipment] = useState(null);
  const [shipmentEditData, setShipmentEditData] = useState({});

  // Form state for Orders
  const [newOrder, setNewOrder] = useState({
    shipmentId: '',
    customer: '',
    service: services[0].serviceName,
    date: '',
    status: 'Pending'
  });
  const [editingOrder, setEditingOrder] = useState(null);
  const [orderEditData, setOrderEditData] = useState({});

  // Form state for Payments
  const [newPayment, setNewPayment] = useState({
    orderId: '',
    amount: '',
    date: '',
    method: ''
  });
  const [editingPayment, setEditingPayment] = useState(null);
  const [paymentEditData, setPaymentEditData] = useState({});

  // Analytics
  const metrics = {
    totalShipments: shipments.length,
    inTransit:      shipments.filter(s => s.status === 'In Transit').length,
    delivered:      shipments.filter(s => s.status === 'Delivered').length,
    totalOrders:    orders.length,
    totalRevenue:   payments.reduce((sum, p) => sum + Number(p.amount || 0), 0).toFixed(2)
  };

  // Load all data on mount
  useEffect(() => {
    fetchShipments();
    fetchOrders();
    fetchPayments();
  }, []);

  // Fetch functions with error handling
  const fetchShipments = async () => {
    try {
      const res  = await fetch(`${API_URL}/shipments/`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
      const json = await res.json();
      if (res.ok && Array.isArray(json)) setShipments(json);
      else setShipments([]);
    } catch (err) {
      console.error('Error loading shipments', err);
      setShipments([]);
    }
  };

  const fetchOrders = async () => {
    try {
      const res  = await fetch(`${API_URL}/orders/`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
      const json = await res.json();
      if (res.ok && Array.isArray(json)) setOrders(json);
      else setOrders([]);
    } catch (err) {
      console.error('Error loading orders', err);
      setOrders([]);
    }
  };

  const fetchPayments = async () => {
    try {
      const res  = await fetch(`${API_URL}/payments/`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
      const json = await res.json();
      if (res.ok && Array.isArray(json)) setPayments(json);
      else setPayments([]);
    } catch (err) {
      console.error('Error loading payments', err);
      setPayments([]);
    }
  };

  // Handlers for creating, editing, deleting...
  // Shipments
  const handleNewShipmentChange = e => {
    const { name, value } = e.target;
    setNewShipment(prev => ({ ...prev, [name]: value }));
  };
  const addShipment = async e => {
    e.preventDefault();
    await fetch(`${API_URL}/shipments/`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify(newShipment)
    });
    setNewShipment({
      clientEmail: '',
      serviceName: services[0].serviceName,
      origin: '',
      destination: '',
      status: 'In Transit'
    });
    fetchShipments();
  };
  const startEditShipment = s => {
    setEditingShipment(s.id);
    setShipmentEditData({ ...s });
  };
  const handleShipmentEditChange = e => {
    const { name, value } = e.target;
    setShipmentEditData(prev => ({ ...prev, [name]: value }));
  };
  const saveShipment = async id => {
    await fetch(`${API_URL}/shipments/${id}/`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify(shipmentEditData)
    });
    setEditingShipment(null);
    fetchShipments();
  };
  const cancelShipmentEdit = () => setEditingShipment(null);
  const deleteShipment = async id => {
    await fetch(`${API_URL}/shipments/${id}/`, { 
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      }
    });
    fetchShipments();
  };

  // Orders
  const handleNewOrderChange = e => {
    const { name, value } = e.target;
    setNewOrder(prev => ({ ...prev, [name]: value }));
  };
  const addOrder = async e => {
    e.preventDefault();
    await fetch(`${API_URL}/orders/`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify(newOrder)
    });
    setNewOrder({
      shipmentId: '',
      customer: '',
      service: services[0].serviceName,
      date: '',
      status: 'Pending'
    });
    fetchOrders();
  };
  const startEditOrder = o => {
    setEditingOrder(o.id);
    setOrderEditData({ ...o });
  };
  const handleOrderEditChange = e => {
    const { name, value } = e.target;
    setOrderEditData(prev => ({ ...prev, [name]: value }));
  };
  const saveOrder = async id => {
    await fetch(`${API_URL}/orders/${id}/`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify(orderEditData)
    });
    setEditingOrder(null);
    fetchOrders();
  };
  const cancelOrderEdit = () => setEditingOrder(null);
  const deleteOrder = async id => {
    await fetch(`${API_URL}/orders/${id}/`, { 
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      }
    });
    fetchOrders();
  };

  // Payments
  const handleNewPaymentChange = e => {
    const { name, value } = e.target;
    setNewPayment(prev => ({ ...prev, [name]: value }));
  };
  const addPayment = async e => {
    e.preventDefault();
    await fetch(`${API_URL}/payments/`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify({
        orderId:  Number(newPayment.orderId),
        amount:   parseFloat(newPayment.amount),
        date:     newPayment.date,
        method:   newPayment.method
      })
    });
    setNewPayment({ orderId:'', amount:'', date:'', method:'' });
    fetchPayments();
  };
  const startEditPayment = p => {
    setEditingPayment(p.id);
    setPaymentEditData({ ...p });
  };
  const handlePaymentEditChange = e => {
    const { name, value } = e.target;
    setPaymentEditData(prev => ({ ...prev, [name]: value }));
  };
  const savePayment = async id => {
    await fetch(`${API_URL}/payments/${id}/`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify({
        ...paymentEditData,
        orderId: Number(paymentEditData.orderId),
        amount:  parseFloat(paymentEditData.amount)
      })
    });
    setEditingPayment(null);
    fetchPayments();
  };
  const cancelPaymentEdit = () => setEditingPayment(null);
  const deletePayment = async id => {
    await fetch(`${API_URL}/payments/${id}/`, { 
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      }
    });
    fetchPayments();
  };

  return (
    <div className="container my-4">
      <h2>Admin Dashboard</h2>

      <ul className="nav nav-tabs">
        {['analytics','shipments','orders','payments'].map(tab => (
          <li className="nav-item" key={tab}>
            <button
              className={`nav-link ${activeTab===tab?'active':''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase()+tab.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      <div className="tab-content mt-4">
        {/* Analytics */}
        {activeTab==='analytics' && (
          <div className="row g-3">
            {[
              ['Total Shipments', metrics.totalShipments],
              ['In Transit',   metrics.inTransit],
              ['Delivered',    metrics.delivered],
              ['Total Orders', metrics.totalOrders],
              ['Total Revenue', `$${metrics.totalRevenue}`]
            ].map(([label, value]) => (
              <div className="col-md-4" key={label}>
                <div className="card text-center">
                  <div className="card-body">
                    <h6>{label}</h6>
                    <p className="display-5">{value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Shipments */}
        {activeTab==='shipments' && (
          <>
            <form className="row g-3 mb-4" onSubmit={addShipment}>
              <div className="col-md-3">
                <input
                  name="clientEmail"
                  className="form-control"
                  placeholder="Client Email"
                  value={newShipment.clientEmail}
                  onChange={handleNewShipmentChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <select
                  name="serviceName"
                  className="form-select"
                  value={newShipment.serviceName}
                  onChange={handleNewShipmentChange}
                >
                  {services.map(s => (
                    <option key={s._id} value={s.serviceName}>
                      {s.serviceName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-2">
                <input
                  name="origin"
                  className="form-control"
                  placeholder="Origin"
                  value={newShipment.origin}
                  onChange={handleNewShipmentChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  name="destination"
                  className="form-control"
                  placeholder="Destination"
                  value={newShipment.destination}
                  onChange={handleNewShipmentChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <select
                  name="status"
                  className="form-select"
                  value={newShipment.status}
                  onChange={handleNewShipmentChange}
                >
                  <option>In Transit</option>
                  <option>Delivered</option>
                </select>
              </div>
              <div className="col-12">
                <button className="btn btn-primary">Add Shipment</button>
              </div>
            </form>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th><th>Track#</th><th>Email</th>
                    <th>Service</th><th>Origin</th><th>Destination</th>
                    <th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {shipments.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.trackingNumber}</td>
                      {editingShipment===s.id ? (
                        <>
                          <td><input
                            name="clientEmail"
                            className="form-control"
                            value={shipmentEditData.clientEmail}
                            onChange={handleShipmentEditChange}
                          /></td>
                          <td>
                            <select
                              name="serviceName"
                              className="form-select"
                              value={shipmentEditData.serviceName}
                              onChange={handleShipmentEditChange}
                            >
                              {services.map(sv => (
                                <option key={sv._id} value={sv.serviceName}>
                                  {sv.serviceName}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td><input
                            name="origin"
                            className="form-control"
                            value={shipmentEditData.origin}
                            onChange={handleShipmentEditChange}
                          /></td>
                          <td><input
                            name="destination"
                            className="form-control"
                            value={shipmentEditData.destination}
                            onChange={handleShipmentEditChange}
                          /></td>
                          <td>
                            <select
                              name="status"
                              className="form-select"
                              value={shipmentEditData.status}
                              onChange={handleShipmentEditChange}
                            >
                              <option>In Transit</option>
                              <option>Delivered</option>
                            </select>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-success me-2"
                              onClick={()=>saveShipment(s.id)}
                            >Save</button>
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={cancelShipmentEdit}
                            >Cancel</button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{s.clientEmail}</td>
                          <td>{s.serviceName}</td>
                          <td>{s.origin}</td>
                          <td>{s.destination}</td>
                          <td>{s.status}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={()=>startEditShipment(s)}
                            >Edit</button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={()=>deleteShipment(s.id)}
                            >Delete</button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Orders */}
        {activeTab==='orders' && (
          <>
            <form className="row g-3 mb-4" onSubmit={addOrder}>
              <div className="col-md-2">
                <input
                  name="shipmentId"
                  type="number"
                  className="form-control"
                  placeholder="Shipment ID"
                  value={newOrder.shipmentId}
                  onChange={handleNewOrderChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  name="customer"
                  className="form-control"
                  placeholder="Customer"
                  value={newOrder.customer}
                  onChange={handleNewOrderChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <select
                  name="service"
                  className="form-select"
                  value={newOrder.service}
                  onChange={handleNewOrderChange}
                >
                  {services.map(sv => (
                    <option key={sv._id} value={sv.serviceName}>
                      {sv.serviceName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-2">
                <input
                  name="date"
                  type="date"
                  className="form-control"
                  value={newOrder.date}
                  onChange={handleNewOrderChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <select
                  name="status"
                  className="form-select"
                  value={newOrder.status}
                  onChange={handleNewOrderChange}
                >
                  <option>Pending</option>
                  <option>Processing</option>
                  <option>Completed</option>
                </select>
              </div>
              <div className="col-12">
                <button className="btn btn-primary">Add Order</button>
              </div>
            </form>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th><th>Shipment</th><th>Customer</th>
                    <th>Service</th><th>Date</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      {editingOrder===o.id ? (
                        <>
                          <td><input
                            name="shipmentId"
                            type="number"
                            className="form-control"
                            value={orderEditData.shipmentId}
                            onChange={handleOrderEditChange}
                          /></td>
                          <td><input
                            name="customer"
                            className="form-control"
                            value={orderEditData.customer}
                            onChange={handleOrderEditChange}
                          /></td>
                          <td>
                            <select
                              name="service"
                              className="form-select"
                              value={orderEditData.service}
                              onChange={handleOrderEditChange}
                            >
                              {services.map(sv => (
                                <option key={sv._id} value={sv.serviceName}>
                                  {sv.serviceName}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td><input
                            name="date"
                            type="date"
                            className="form-control"
                            value={orderEditData.date}
                            onChange={handleOrderEditChange}
                          /></td>
                          <td>
                            <select
                              name="status"
                              className="form-select"
                              value={orderEditData.status}
                              onChange={handleOrderEditChange}
                            >
                              <option>Pending</option>
                              <option>Processing</option>
                              <option>Completed</option>
                            </select>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-success me-2"
                              onClick={()=>saveOrder(o.id)}
                            >Save</button>
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={cancelOrderEdit}
                            >Cancel</button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{o.shipmentId}</td>
                          <td>{o.customer}</td>
                          <td>{o.service}</td>
                          <td>{o.date}</td>
                          <td>{o.status}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={()=>startEditOrder(o)}
                            >Edit</button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={()=>deleteOrder(o.id)}
                            >Delete</button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Payments */}
        {activeTab==='payments' && (
          <>
            <form className="row g-3 mb-4" onSubmit={addPayment}>
              <div className="col-md-2">
                <input
                  name="orderId"
                  type="number"
                  className="form-control"
                  placeholder="Order ID"
                  value={newPayment.orderId}
                  onChange={handleNewPaymentChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  name="amount"
                  type="number"
                  step="0.01"
                  className="form-control"
                  placeholder="Amount"
                  value={newPayment.amount}
                  onChange={handleNewPaymentChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  name="date"
                  type="date"
                  className="form-control"
                  value={newPayment.date}
                  onChange={handleNewPaymentChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  name="method"
                  className="form-control"
                  placeholder="Method"
                  value={newPayment.method}
                  onChange={handleNewPaymentChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <button className="btn btn-success w-100">Add Payment</button>
              </div>
            </form>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th><th>Order ID</th><th>Amount</th>
                    <th>Date</th><th>Method</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.orderId}</td>
                      <td>${Number(p.amount || 0).toFixed(2)}</td>
                      <td>{p.date}</td>
                      <td>{p.method}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={async () => {
                            await deletePayment(p.id);
                          }}
                        >Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dash;
