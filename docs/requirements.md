# SunCom Software Requirements Specification

## 1. Product overview

SunCom is a Nigeria-focused solar commerce and installation management platform owned and operated by the SunCom company.

The platform serves:

- Registered installation companies that buy solar equipment.
- Homeowners that calculate energy needs and request installations.
- SunCom staff that manage products, inventory, orders, installations, and technicians.

## 2. Business rules

- SunCom owns the catalogue, prices, inventory, orders, quotations, and installation operations.
- Installation companies cannot list or sell products on the platform.
- Only approved registered installation companies can purchase products online.
- Homeowners cannot purchase products through the initial online store.
- SunCom manages one central warehouse and one inventory ledger.
- SunCom supports internal installations and externally delivered installations managed through approved companies.
- Nigeria is the initial market.

## 3. User roles

### Visitor

- View the public website.
- Browse the public product catalogue.
- Use the solar calculator.
- View educational content.
- Register or request company approval.
- Create an account with a password of at least 12 characters.
- Remain unable to purchase until an installation-company account is approved.

### Homeowner

- Calculate energy requirements.
- Save calculations.
- Request an installation.
- Review and approve a quotation.
- Track installation progress.
- View maintenance records and support requests.

### Installation company user

- Register and wait for approval.
- Manage company members and roles.
- Browse approved company products and prices.
- Maintain a shopping cart and place orders.
- Track payments, invoices, fulfilment, and deliveries.
- Create installation projects.
- Allocate purchased inventory to projects.
- Assign or remove technicians.
- Record installations and maintenance work.

### SunCom staff

- Manage users and company approvals.
- Manage product catalogue and specifications.
- Manage central inventory and stock movements.
- Process payments and fulfil orders.
- Create quotations.
- Manage internal and external installation projects.
- Assign internal technicians.
- View operational reports.

### Technician

- View assigned tasks.
- Update task and project progress.
- Upload evidence and installation records.

## 4. Core modules

### Public website

- Homepage and company information.
- Product catalogue and product details.
- Solar education and guides.
- Solar calculator.
- Registration and sign-in.

### Solar calculator

- Capture appliance quantities, wattage, and daily operating hours.
- Estimate daily energy consumption.
- Account for inverter efficiency, battery depth of discharge, system losses, surge requirements, and location-based solar conditions.
- Recommend panel capacity, battery capacity, inverter capacity, and suitable products.
- Save anonymous or authenticated calculations.
- Clearly label estimates as not guarantees of installation suitability.

### Products and catalogue

- Categories and product specifications.
- Public product views.
- Company-only purchasing prices.
- Availability and low-stock indicators.
- Product media and documentation.

### Central inventory

- One central warehouse.
- Stock balances and available quantities.
- Reserved quantities for pending orders and projects.
- Traceable stock movements.
- Receiving, allocation, fulfilment, return, adjustment, and damage records.
- Low-stock alerts.

### Company accounts and approval

- Company registration.
- Regulatory and contact information.
- Approval workflow.
- Company membership and role management.
- Approved, suspended, and rejected states.

### Shopping and orders

- Company-only cart and checkout.
- Stock validation and reservation.
- Payment verification.
- Order, invoice, and fulfilment records.
- Purchase history and delivery status.

### Quotations and homeowner installations

- Generate quotations from calculator results or site requirements.
- Capture customer approvals and expiry dates.
- Convert accepted quotations into projects.
- Track internal and external installation delivery.

### Installation operations

- Create, assign, and monitor installation projects.
- Support internal technicians and external company personnel.
- Track milestones, evidence, documents, equipment allocations, and completion.
- Record defects and maintenance work.

### Reporting and notifications

- Sales, inventory, order, and installation reports.
- Low-stock, approval, payment, order, and project notifications.
- Email and in-app notification channels.

## 5. Primary workflows

### Company registration

1. A company user submits registration information.
2. SunCom staff review the company.
3. The company is approved, rejected, or suspended.
4. Approved company users receive purchasing access.

### Company purchase

1. Approved company user adds products to the cart.
2. SunCom validates availability and calculates pricing.
3. Checkout reserves stock.
4. Payment is submitted or verified.
5. SunCom fulfils the order and records a stock movement.
6. The order is delivered and completed.

### Homeowner installation

1. A homeowner enters energy requirements.
2. SunCom returns an estimated solar configuration.
3. The homeowner requests an installation.
4. SunCom creates or associates a quotation.
5. The homeowner approves the quotation.
6. A project is created and assigned internally or to an approved company.
7. Equipment is allocated and installation milestones are completed.

## 6. Non-functional requirements

- PostgreSQL is the primary database.
- Next.js is used for public and authenticated web interfaces.
- NestJS is used for the modular backend.
- The backend is organized as a modular monolith.
- All financial and inventory mutations must use database transactions.
- Sensitive operations require role-based authorization.
- API responses must use consistent error structures.
- Records must use audit timestamps and soft deletion where appropriate.
- The system must support responsive desktop and mobile layouts.
- Production secrets must not be committed to source control.
- Every inventory quantity change must create an inventory movement.

## 7. Implementation roadmap

1. Project foundation and environments.
2. Authentication and business accounts.
3. Products and central inventory.
4. Company-only shopping and orders.
5. Calculator and homeowner services.
6. Quotations and installation operations.
7. Maintenance, monitoring, notifications, and reporting.
