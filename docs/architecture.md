# SunCom Architecture

## Technology

- Next.js for web interfaces.
- NestJS modular monolith for application services.
- PostgreSQL for system of record.
- TypeORM for migrations and persistence.
- Redis for caching and short-lived operational data when required.
- Object storage for product media and installation evidence.

## Backend modules

- Authentication
- Users
- Companies
- Catalogue
- Inventory
- Shopping
- Orders
- Payments
- Calculator
- Quotations
- Installation projects
- Technicians
- Maintenance
- Notifications
- Reports

## Transaction boundaries

- Checkout reserves inventory and creates the order atomically.
- Payment verification updates payment and order state atomically.
- Fulfilment releases reserved stock and records stock movements atomically.
- Project equipment allocation creates the allocation and movement atomically.
- Quotation acceptance and project creation use one transaction.
