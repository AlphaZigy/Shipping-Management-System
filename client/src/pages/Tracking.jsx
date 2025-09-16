// src/pages/Tracking.jsx
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import TrackingMap from './TrackingMap';

const API_URL = 'http://127.0.0.1:8000/api';

const statusColors = {
  cancelled: 'danger',
  confirmed: 'info',
  completed: 'success',
  pending: 'secondary',
  // add more as needed
};

function statusBadge(status) {
  const color = statusColors[status] || 'secondary';
  return (
    <span className={`badge bg-${color} ms-2 text-uppercase`}>
      {status}
    </span>
  );
}

export default function Tracking() {
  const user = useSelector(state => state.auth.user);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const userEmail = user?.email;
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [shipment, setShipment] = useState(null);
  const [coords, setCoords] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/sign-in');
    }
  }, [isAuthenticated, navigate]);

  // Fetch all orders for this user
  useEffect(() => {
    if (!userEmail) return;
    setLoading(true);
    setError(null);
    fetch(`${API_URL}/orders/?email=${encodeURIComponent(userEmail)}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then(data => setOrders(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [userEmail]);

  // Track a shipment by tracking number
  const handleTrack = async (trackingNumber) => {
    setShipment(null);
    setCoords([]);
    // 1) Fetch shipment
    const res = await fetch(
      `${API_URL}/shipments/track/${encodeURIComponent(trackingNumber)}/`
    );
    if (!res.ok) {
      const err = await res.json();
      return alert(err.error || 'Shipment not found');
    }
    const s = await res.json();
    setShipment(s);

    // 2) Use fake coordinates near Zimbabwe for testing
    // Harare: [-17.8292, 31.0522], Bulawayo: [-20.15, 28.5833]
    const originCoord = [-17.8292, 31.0522];    // Harare
    const destCoord   = [-20.15, 28.5833];      // Bulawayo

    setCoords([originCoord, destCoord]);
    setShowModal(true); // Show modal after loading
  };

  // Map center: midpoint of coords
  const midpoint = coords.length === 2
    ? [
        (coords[0][0] + coords[1][0]) / 2,
        (coords[0][1] + coords[1][1]) / 2
      ]
    : [0, 0];

  // Group orders by status
  const groupedOrders = orders.reduce((acc, order) => {
    const status = order.status || 'pending';
    if (!acc[status]) acc[status] = [];
    acc[status].push(order);
    return acc;
  }, {});

  // Get counts for each status
  const statusList = ['confirmed', 'completed', 'cancelled', 'pending'];
  const statusCounts = statusList.map(
    status => ({
      status,
      count: groupedOrders[status]?.length || 0
    })
  );

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Track Your Orders</h2>

      {/* Status summary */}
      <div className="mb-4 d-flex gap-3 justify-content-center">
        {statusCounts.map(({status, count}) => (
          <span key={status} className={`badge bg-${statusColors[status] || 'secondary'}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}: {count}
          </span>
        ))}
      </div>

      {/* Grouped orders by status */}
      {Object.keys(groupedOrders).length > 0 ? (
        Object.entries(groupedOrders).map(([status, orders]) => (
          <div className="mb-4" key={status}>
            <h4>
              {statusBadge(status)}
            </h4>
            <ul className="list-group">
              {orders.map(order => (
                <li key={order.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <strong>Order No:</strong> {order.shipment_obj?.tracking_number}  <small>{statusBadge(order.status)}</small>
                  </span>
                  {order.status === "completed" ? (
                    <span className="text-success fw-bold">Delivered</span>
                  ) : order.status === "cancelled" ? (
                    <span className="text-danger fw-bold">Cancelled</span>
                  ) : (
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleTrack(order.shipment_obj?.tracking_number)}
                      disabled={!order.shipment_obj?.tracking_number}
                    >
                      Track
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <div>No orders found for your account.</div>
      )}

      {loading && <div>Loading orders...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Tracking interface in Modal */}
      {shipment && coords.length === 2 && (
        <div
          className={`modal fade ${showModal ? 'show d-block' : ''}`}
          tabIndex="-1"
          style={{ background: showModal ? 'rgba(0,0,0,0.5)' : 'none' }}
          onClick={() => setShowModal(false)}
        >
          <div className="modal-dialog modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Tracking Map</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <strong>Tracking #:</strong> {shipment.trackingNumber || shipment.tracking_number}<br />
                  <strong>Status:</strong> {shipment.status}<br />
                  <strong>ETA:</strong> {shipment.estimatedDelivery || shipment.estimated_delivery}<br />
                  <strong>Origin:</strong> {shipment.origin_obj ? `${shipment.origin_obj.street}, ${shipment.origin_obj.city}, ${shipment.origin_obj.state}` : ''}<br />
                  <strong>Destination:</strong> {shipment.destination_obj ? `${shipment.destination_obj.street}, ${shipment.destination_obj.city}, ${shipment.destination_obj.state}` : ''}
                </div>
                <TrackingMap
                  coords={coords}
                  shipment={shipment}
                  midpoint={midpoint}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
