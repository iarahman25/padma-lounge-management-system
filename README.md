# Padma Lounge - Restaurant Management System

A full-stack restaurant management system built with Django REST Framework (backend) and React.js (frontend).

## Project Overview

Padma Lounge is a restaurant management system with role-based access control (Customer, Admin, Staff). It includes authentication, menu management, table management, shopping cart, order management, simulated payments, and an admin dashboard with sales reports.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python 3.x, Django 6.1.4, Django REST Framework, SimpleJWT |
| Database | SQLite |
| Frontend | React.js, React Router DOM, Axios, Bootstrap 5 |
| Auth | JWT Authentication (SimpleJWT) |

## Project Structure

```
restaurant_management_system/
├── backend/
│   ├── manage.py
│   ├── padma_lounge_backend/     # Django project config
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── accounts/                  # User auth app
│   │   ├── models.py (Custom User with roles)
│   │   ├── serializers.py
│   │   ├── views.py (register, login, logout, profile)
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── menu/                      # Food categories & items
│   │   ├── models.py (Category, FoodItem)
│   │   ├── serializers.py
│   │   ├── views.py (CRUD for categories & foods)
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── tables/                    # Table management
│   │   ├── models.py (RestaurantTable)
│   │   ├── serializers.py
│   │   ├── views.py (CRUD + status update)
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── cart/                      # Shopping cart
│   │   ├── models.py (Cart, CartItem)
│   │   ├── serializers.py
│   │   ├── views.py (view, add, update, remove, clear)
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── orders/                    # Order management
│   │   ├── models.py (Order, OrderItem)
│   │   ├── serializers.py
│   │   ├── views.py (place, list, detail, status update)
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── payments/                  # Billing & payments
│   │   ├── models.py (Payment)
│   │   ├── serializers.py
│   │   ├── views.py (create, list, detail, bill)
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── dashboard/                 # Reports & stats
│   │   ├── views.py (dashboard statistics)
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── apps.py
│   │   └── tests.py
│   ├── db.sqlite3                 # SQLite database
│   └── frontend/                  # React frontend
│       ├── public/
│       │   └── index.html
│       ├── src/
│       │   ├── index.js
│       │   ├── index.css
│       │   ├── App.js
│       │   ├── components/
│       │   │   ├── Navbar.jsx
│       │   │   └── ProtectedRoute.jsx
│       │   ├── context/
│       │   │   └── AuthContext.js
│       │   ├── services/
│       │   │   └── api.js
│       │   ├── pages/
│       │   │   ├── Customer/
│       │   │   │   ├── Home.jsx
│       │   │   │   ├── Menu.jsx
│       │   │   │   ├── FoodDetails.jsx
│       │   │   │   ├── Cart.jsx
│       │   │   │   ├── Checkout.jsx
│       │   │   │   ├── MyOrders.jsx
│       │   │   │   ├── OrderDetails.jsx
│       │   │   │   ├── Profile.jsx
│       │   │   │   ├── Login.jsx
│       │   │   │   └── Register.jsx
│       │   │   └── Admin/
│       │   │       ├── AdminDashboard.jsx
│       │   │       ├── CategoryMgmt.jsx
│       │   │       ├── FoodMgmt.jsx
│       │   │       ├── TableMgmt.jsx
│       │   │       ├── OrderMgmt.jsx
│       │   │       ├── CustomerMgmt.jsx
│       │   │       ├── PaymentMgmt.jsx
│       │   │       └── SalesReport.jsx
│       │   └── build/             # Production build
│       ├── package.json
│       └── package-lock.json
└── 2026-12-05T12-24-52.748Z-Python-Batch10-Module31-Assignment.pdf
```

## API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register/` | User registration | Public |
| POST | `/api/auth/login/` | User login (JWT) | Public |
| POST | `/api/auth/logout/` | User logout (blacklist refresh token) | Authenticated |
| GET | `/api/auth/profile/` | Get current user profile | Authenticated |

### Categories (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu/categories/` | List all categories |
| POST | `/api/menu/categories/` | Create category |
| GET | `/api/menu/categories/:id/` | Get category details |
| PUT | `/api/menu/categories/:id/` | Update category |
| DELETE | `/api/menu/categories/:id/` | Delete category |

### Food Items
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/menu/foods/` | List available foods (customer) / all (admin) | Authenticated |
| POST | `/api/menu/foods/` | Create food item | Admin |
| GET | `/api/menu/foods/:id/` | Get food details | Authenticated |
| PUT | `/api/menu/foods/:id/` | Update food item | Admin |
| DELETE | `/api/menu/foods/:id/` | Delete food item | Admin |

### Tables (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tables/tables/` | List all tables |
| POST | `/api/tables/tables/` | Create table |
| GET | `/api/tables/tables/:id/` | Get table details |
| PUT | `/api/tables/tables/:id/` | Update table |
| PATCH | `/api/tables/tables/:id/` | Partial update (status) |
| DELETE | `/api/tables/tables/:id/` | Delete table |

### Cart (Customer)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart/` | View cart |
| POST | `/api/cart/items/` | Add item to cart |
| PUT | `/api/cart/items/:id/` | Update quantity |
| DELETE | `/api/cart/items/:id/` | Remove item |
| DELETE | `/api/cart/clear/` | Clear cart |

### Orders
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/orders/place/` | Place order from cart | Customer |
| GET | `/api/orders/` | My orders (customer) / All orders (admin) | Authenticated |
| GET | `/api/orders/:id/` | Order details | Authenticated |
| PATCH | `/api/orders/:id/status/` | Update order status | Admin/Staff |

### Payments
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/payments/` | Process payment (simulated) | Customer |
| GET | `/api/payments/list/` | List payments | Authenticated |
| GET | `/api/payments/:id/` | Payment details | Authenticated |
| GET | `/api/payments/bill/:order_id/` | Generate order bill | Authenticated |

### Dashboard (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/` | Dashboard statistics |

## Key Business Rules

- Only authenticated customers can place orders
- Only admins can manage categories, foods, tables
- Customers cannot order unavailable foods
- Customers see only their own orders
- Order totals calculated on backend (never trust frontend prices)
- Food prices stored in OrderItem at time of purchase (price snapshot)
- Order quantities must be > 0
- Customers cannot change order status
- Cancelled orders excluded from sales reports
- Payment amount must match order total
- Only one payment per order

## Setup Instructions

### Backend

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv venv
   venv\Scripts\activate    # Windows
   source venv/bin/activate  # Linux/Mac
   ```

3. **Install dependencies:**
   ```bash
   pip install django djangorestframework djangorestframework-simplejwt django-cors-headers
   ```

4. **Apply migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create a superuser (optional, for Django admin):**
   ```bash
   python manage.py createsuperuser
   ```

6. **Run the development server:**
   ```bash
   python manage.py runserver
   ```
   The API will be available at `http://127.0.0.1:8000/api/`

### Frontend

1. **Navigate to the frontend directory:**
   ```bash
   cd backend/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## User Roles

| Role | Capabilities |
|------|-------------|
| Customer | Browse menu, add to cart, place orders, make payments, view own orders, view profile |
| Staff | View all orders, update order status |
| Admin | All customer capabilities + manage categories, foods, tables, view dashboard, view all payments |

## Testing

Run the integration test suite:
```bash
cd backend
python test_integration.py
```

This tests the complete flow across all phases: authentication, menu, tables, cart, orders, payments, and dashboard.

## Implementation Phases

1. **Phase 1**: Backend Setup & Authentication - Django project, custom user model with roles, JWT auth
2. **Phase 2**: Menu & Category Management - Category/FoodItem models, CRUD APIs, availability filtering
3. **Phase 3**: Table Management - RestaurantTable model, CRUD APIs, status management
4. **Phase 4**: Shopping Cart - Cart/CartItem models, add/update/remove items, backend price calculation
5. **Phase 5**: Order Management - Order/OrderItem models, price snapshot, status workflow
6. **Phase 6**: Payments - Payment model, simulated payment process, bill generation
7. **Phase 7**: Dashboard & Reports - Statistics endpoint (total items, categories, customers, orders, sales)
8. **Phase 8**: Frontend - Customer Interface - React app with customer-facing pages
9. **Phase 9**: Frontend - Admin Interface - React app with admin management pages
10. **Phase 10**: Integration, Testing & Deployment - End-to-end testing, bug fixes, documentation
