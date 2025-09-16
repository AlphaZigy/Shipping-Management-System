# 🚚 Prince Shipping Management System

<div align="center">
  <img src="client/src/assets/ps-logo.png" alt="Prince Shipping Logo" width="200">
  
  <p><strong>Where Your Cargo Feels Like Royalty</strong></p>
  
  [![Django](https://img.shields.io/badge/Django-5.1-green.svg)](https://www.djangoproject.com/)
  [![React](https://img.shields.io/badge/React-19.0.0--rc.1-blue.svg)](https://reactjs.org/)
  [![Python](https://img.shields.io/badge/Python-3.13-yellow.svg)](https://www.python.org/)
  [![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
</div>

## 📖 About

Shipping Management System is a comprehensive logistics platform that combines a powerful Django REST API backend with a modern React frontend. 

Our platform provides real-time tracking, seamless payment integration, and custom logistics planning to handle everything from single packages to high-volume shipments with climate-controlled handling and dedicated customer support.

## ✨ Features

### 🎯 Core Features
- **Real-time Package Tracking** - Monitor shipments end-to-end with live updates
- **Multi-Service Logistics** - Package delivery, freight forwarding, warehousing, and logistics planning
- **Secure Payment Integration** - PayNow payment gateway with multiple payment methods
- **User Authentication** - JWT-based secure authentication system
- **Order Management** - Complete order lifecycle management
- **Address Management** - Comprehensive address handling for origins and destinations
- **Event Tracking** - Detailed shipment event logging and history

### 🚀 Services Offered
1. **Package Delivery** - Fast door-to-door parcel delivery with real-time updates
2. **Freight Forwarding** - Bulk cargo forwarding via air, sea, and land
3. **Warehousing** - Secure, climate-controlled storage with inventory tracking
4. **Logistics Planning** - Customized logistics strategies for optimized routes

### 💳 Payment Methods
- EcoCash
- OneMoney
- TeleCash
- Credit/Debit Cards
- Integrated with PayNow Zimbabwe payment gateway

## 🛠️ Tech Stack

### Backend
- **Framework**: Django 5.1
- **API**: Django REST Framework
- **Authentication**: JWT (djangorestframework-simplejwt)
- **Database**: SQLite (Development) / MySQL (Production)
- **Payment**: PayNow SDK
- **CORS**: django-cors-headers
- **Image Processing**: Pillow

### Frontend
- **Framework**: React 19.0.0-rc.1
- **Build Tool**: Vite 5.0.0
- **State Management**: Redux Toolkit with Redux Persist
- **Routing**: React Router DOM 6.19.0
- **UI Components**: 
  - Material-UI (MUI) 6.4.8
  - React Bootstrap 2.10.1
  - React Icons 4.12.0
- **Animations**: Framer Motion 11.0.3
- **Maps**: React Leaflet 4.2.1
- **Forms**: Formik with Yup validation
- **Notifications**: React Toastify 11.0.5
- **SEO**: React Helmet Async 2.0.4

### Development Tools
- **Linting**: ESLint with React plugins
- **Authentication**: Auth0 React SDK
- **Payment**: PayNow SDK
- **Carousel**: React Slick
- **Ratings**: React Rating Stars Component

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/AlphaZigy/prince-shipping-management.git
   cd prince-shipping-management
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Linux/macOS
   source venv/bin/activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   SECRET_KEY=your-secret-key
   DEBUG=True
   PAYNOW_INTEGRATION_ID=your-paynow-integration-id
   PAYNOW_INTEGRATION_KEY=your-paynow-integration-key
   PAYNOW_RETURN_URL=http://localhost:5173/payment/return
   PAYNOW_RESULT_URL=http://localhost:8000/api/paynow/result
   ```

5. **Run database migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the Django development server**
   ```bash
   python manage.py runserver
   ```

The API will be available at `http://localhost:8000/api/`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173/`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/token/` - Obtain JWT token
- `POST /api/token/refresh/` - Refresh JWT token

### Core Endpoints
- `GET/POST /api/users/` - User management
- `GET/POST /api/shipments/` - Shipment operations
- `GET /api/shipments/track/{tracking_number}/` - Track specific shipment
- `GET/POST /api/orders/` - Order management
- `GET/POST /api/payments/` - Payment records
- `GET/POST /api/addresses/` - Address management
- `GET/POST /api/shipment-events/` - Shipment event tracking
- `POST /api/paynow/initiate/` - Initiate PayNow payment

### Sample API Request

```javascript
// Track a shipment
const response = await fetch('http://localhost:8000/api/shipments/track/PS123456/', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer your-jwt-token'
  }
});
```

## 🎨 Screenshots

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Tracking System
![Tracking](docs/screenshots/tracking.png)

### Payment Integration
![Payment](docs/screenshots/payment.png)

## 🏗️ Project Structure

```
prince-shipping-management/
├── prince_shipping/          # Django backend
│   ├── models.py            # Database models
│   ├── views.py             # API views
│   ├── serializers.py       # DRF serializers
│   ├── urls.py              # URL routing
│   └── settings.py          # Django settings
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── redux/           # State management
│   │   ├── assets/          # Static assets
│   │   └── constants/       # App constants
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
├── requirements.txt         # Python dependencies
├── manage.py               # Django management script
└── README.md               # This file
```

## 🔧 Available Scripts

### Backend
- `python manage.py runserver` - Start development server
- `python manage.py makemigrations` - Create database migrations
- `python manage.py migrate` - Apply database migrations
- `python manage.py test` - Run tests
- `python manage.py collectstatic` - Collect static files

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Backend Deployment
1. Set `DEBUG=False` in settings
2. Configure allowed hosts
3. Set up production database (MySQL/PostgreSQL)
4. Configure static files serving
5. Use gunicorn or similar WSGI server

### Frontend Deployment
1. Run `npm run build`
2. Deploy the `dist/` folder to your web server
3. Configure environment variables for production API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Bug Reports & Feature Requests

If you encounter any bugs or have feature requests, please create an issue on our [GitHub Issues](https://github.com/AlphaZigy/prince-shipping-management/issues) page.

## 🙏 Acknowledgments

- Django REST Framework team for the excellent API framework
- React team for the amazing frontend library
- PayNow for payment integration
- All contributors and users of this project

---

## 📱 Contact Details

- **📧 Email**: info@dubzig.co.zw
- **🌐 Website**: www.dubzig.co.zw
- **🐙 GitHub**: [@AlphaZigy](https://github.com/AlphaZigy)
- **📱 Phone/WhatsApp**: +263 78 544 7337

---

<div align="center">
  <h3>💖 Support the Project</h3>
  <p>If you find this project helpful, consider supporting its development!</p>
  
  <a href="https://dubzig.co.zw/buymeacoffee/" target="_blank">
    <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" width="200">
  </a>
</div>

---

<div align="center">
  <p>Made with ❤️ by <a href="https://github.com/AlphaZigy">AlphaZigy</a></p>
  <p>© 2025 Prince Shipping Management System. All rights reserved.</p>
</div>