import React, { useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector }   from 'react-redux';
import { addToCart }                  from '../redux/cart';
import AddShoppingCartIcon            from '@mui/icons-material/AddShoppingCart';
import ShoppingCartIcon               from '@mui/icons-material/ShoppingCart';
import { Helmet }                     from 'react-helmet-async';
import { services }                   from '../constants';

const Product = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const cartItems = useSelector(state => state.ps.products ?? []);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const user = useSelector(state => state.auth.user);
  const { id }    = useParams();

  const service = services.find(s => s._id === Number(id));
  if (!service) return <div>Service not found.</div>;

  // ─── FORM STATE ──────────────────────────────────────────────────
  // Package Delivery
  const [pickup, setPickup]     = useState('');
  const [delivery, setDelivery] = useState('');
  const [pkgWeight, setPkgWeight] = useState(0);
  const [length, setLength]       = useState(0);
  const [width, setWidth]         = useState(0);
  const [height, setHeight]       = useState(0);

  // Freight Forwarding
  const [origin, setOrigin]           = useState('');
  const [destination, setDestination] = useState('');
  const [cargoWeight, setCargoWeight] = useState(0);
  const [mode, setMode]               = useState('air');

  // Warehousing
  const [storageDuration, setStorageDuration] = useState(1);
  const [units, setUnits]                     = useState(1);

  // Logistics Planning
  const [startLoc, setStartLoc] = useState('');
  const [endLoc, setEndLoc]     = useState('');
  const [volume, setVolume]     = useState(0);

  // ─── COST CALCULATION ──────────────────────────────────────────────
  const cost = useMemo(() => {
    switch (service.serviceName) {
      case 'Package Delivery': {
        const base        = 5;
        const weightChg   = 2 * pkgWeight;
        const volumeCm3   = length * width * height;
        const volumeChg   = 0.001 * volumeCm3;
        return (base + weightChg + volumeChg).toFixed(2);
      }
      case 'Freight Forwarding': {
        const base      = 50;
        const weightChg = 1.5 * cargoWeight;
        return (base + weightChg).toFixed(2);
      }
      case 'Warehousing': {
        const rate = 2; // $ per unit per day
        return (units * storageDuration * rate).toFixed(2);
      }
      case 'Logistics Planning': {
        const base  = 100;
        const volChg = 0.5 * volume;
        return (base + volChg).toFixed(2);
      }
      default:
        return '0.00';
    }
  }, [
    service.serviceName,
    pkgWeight, length, width, height,
    cargoWeight,
    units, storageDuration,
    volume
  ]);

  // ─── VALIDATION ───────────────────────────────────────────────────
  const isDisabled = useMemo(() => {
    switch (service.serviceName) {
      case 'Package Delivery':
        return (
          !pickup ||
          !delivery ||
          pkgWeight <= 0 ||
          length <= 0 ||
          width <= 0 ||
          height <= 0
        );
      case 'Freight Forwarding':
        return !origin || !destination || cargoWeight <= 0;
      case 'Warehousing':
        return storageDuration <= 0 || units <= 0;
      case 'Logistics Planning':
        return !startLoc || !endLoc || volume <= 0;
      default:
        return true;
    }
  }, [
    service.serviceName,
    pickup, delivery,
    pkgWeight, length, width, height,
    origin, destination, cargoWeight,
    storageDuration, units,
    startLoc, endLoc, volume
  ]);

  // ─── ADD TO CART ──────────────────────────────────────────────────
  const handleAdd = () => {
    if (!isAuthenticated || !user) {
      navigate('/sign-in');
      return;
    }

    let details = {};
    switch (service.serviceName) {
      case 'Package Delivery':
        details = {
          pickup,
          delivery,
          weight: pkgWeight,
          dimensions: { length, width, height },
        };
        break;
      case 'Freight Forwarding':
        details = { origin, destination, cargoWeight, mode };
        break;
      case 'Warehousing':
        details = { storageDuration, units };
        break;
      case 'Logistics Planning':
        details = { startLoc, endLoc, volume };
        break;
      default:
        break;
    }

    dispatch(addToCart({
      _id: `${service._id}-${Date.now()}`, // unique per item
      name: service.serviceName,
      quantity: 1,
      image: service.img,
      details,
      price: Number(cost),
    }));
  };

  // ─── RENDER ───────────────────────────────────────────────────────
  return (
    <>
      <Helmet>
        <title>{service.serviceName} – Prince Shipping</title>
      </Helmet>

      <div className="container my-5">
        <div className="row product-detail">
          <div className="col-lg-4 mb-4">
            <img
              src={service.img}
              alt={service.serviceName}
              className="img-fluid single-prod rounded-4"
            />
          </div>

          <div className="col-lg-8 mb-4">
            <h2>{service.serviceName}</h2>
            <hr />
            <p>{service.des}</p>

            <div className="package-form mt-4">
              {service.serviceName === 'Package Delivery' && (
                <>
                  <div className="mb-3">
                    <label>Pickup Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={pickup}
                      onChange={e => setPickup(e.target.value)}
                      placeholder="e.g. 123 Main St"
                    />
                  </div>
                  <div className="mb-3">
                    <label>Delivery Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={delivery}
                      onChange={e => setDelivery(e.target.value)}
                      placeholder="e.g. 456 Elm Rd"
                    />
                  </div>
                  <div className="row">
                    <div className="col-sm-4 mb-3">
                      <label>Weight (kg)</label>
                      <input
                        type="number"
                        className="form-control"
                        min="0"
                        value={pkgWeight}
                        onChange={e => setPkgWeight(Number(e.target.value))}
                      />
                    </div>
                    <div className="col-sm-4 mb-3">
                      <label>Length (cm)</label>
                      <input
                        type="number"
                        className="form-control"
                        min="0"
                        value={length}
                        onChange={e => setLength(Number(e.target.value))}
                      />
                    </div>
                    <div className="col-sm-4 mb-3">
                      <label>Width (cm)</label>
                      <input
                        type="number"
                        className="form-control"
                        min="0"
                        value={width}
                        onChange={e => setWidth(Number(e.target.value))}
                      />
                    </div>
                    <div className="col-sm-4 mb-3">
                      <label>Height (cm)</label>
                      <input
                        type="number"
                        className="form-control"
                        min="0"
                        value={height}
                        onChange={e => setHeight(Number(e.target.value))}
                      />
                    </div>
                  </div>
                </>
              )}

              {service.serviceName === 'Freight Forwarding' && (
                <>
                  <div className="mb-3">
                    <label>Origin</label>
                    <input
                      type="text"
                      className="form-control"
                      value={origin}
                      onChange={e => setOrigin(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Destination</label>
                    <input
                      type="text"
                      className="form-control"
                      value={destination}
                      onChange={e => setDestination(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Cargo Weight (kg)</label>
                    <input
                      type="number"
                      className="form-control"
                      min="0"
                      value={cargoWeight}
                      onChange={e => setCargoWeight(Number(e.target.value))}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Mode</label>
                    <select
                      className="form-select"
                      value={mode}
                      onChange={e => setMode(e.target.value)}
                    >
                      <option value="air">Air</option>
                      <option value="sea">Sea</option>
                      <option value="land">Land</option>
                    </select>
                  </div>
                </>
              )}

              {service.serviceName === 'Warehousing' && (
                <>
                  <div className="mb-3">
                    <label>Duration (days)</label>
                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      value={storageDuration}
                      onChange={e => setStorageDuration(Number(e.target.value))}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Units</label>
                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      value={units}
                      onChange={e => setUnits(Number(e.target.value))}
                    />
                  </div>
                </>
              )}

              {service.serviceName === 'Logistics Planning' && (
                <>
                  <div className="mb-3">
                    <label>Start Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={startLoc}
                      onChange={e => setStartLoc(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label>End Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={endLoc}
                      onChange={e => setEndLoc(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Volume (m³)</label>
                    <input
                      type="number"
                      className="form-control"
                      min="0"
                      value={volume}
                      onChange={e => setVolume(Number(e.target.value))}
                    />
                  </div>
                </>
              )}

              <div className="mt-3">
                <strong>Estimated Cost: ${cost}</strong>
              </div>
            </div>

            <div className="actions mt-4">
              <button
                className="btn-omni"
                disabled={isDisabled}
                onClick={handleAdd}
              >
                <AddShoppingCartIcon style={{ marginRight: 8 }} />
                Add To Cart
              </button>

              {cartItems.length > 0 && (
                <Link to="/cart" className="btn-omni-outline ms-3">
                  <ShoppingCartIcon style={{ marginRight: 8 }} />
                  View Cart
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
