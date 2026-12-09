# SunCom Database Design

## 1. Design principles

- PostgreSQL is the primary database.
- Use UUID primary keys for public-facing entities.
- Use database constraints, not only application validation.
- Store monetary values in integer minor units or exact decimal columns.
- Record every inventory quantity change in an append-only movement ledger.
- Use enum-like status columns only with explicit database constraints or PostgreSQL enums.
- Keep authentication identities separate from business profiles.
- Use transactions for payments, reservations, allocations, and fulfilment.

## 2. Core entities

### Identity and access

- `users`
- `roles`
- `permissions`
- `user_roles`
- `role_permissions`
- `refresh_tokens`
- `auth_sessions`
- `company_profiles`

### Companies

- `companies`
- `company_members`
- `company_addresses`
- `company_documents`

### Catalogue

- `categories`
- `products`
- `product_media`
- `product_specifications`
- `product_prices`
- `company_product_prices`

### Inventory

- `warehouses`
- `inventory_items`
- `inventory_reservations`
- `inventory_movements`

### Commerce

- `carts`
- `cart_items`
- `orders`
- `order_items`
- `payments`
- `invoices`
- `invoice_items`
- `shipments`
- `shipment_items`

### Calculator and installations

- `appliances`
- `energy_calculations`
- `calculation_appliances`
- `recommendations`
- `installation_requests`
- `quotations`
- `quotation_items`
- `installation_projects`
- `project_milestones`
- `project_equipment_allocations`
- `technicians`
- `project_assignments`
- `installation_records`
- `maintenance_records`

### Operations and notifications

- `addresses`
- `notifications`
- `audit_logs`

## 3. Relationships

- A user belongs to one or more companies through `company_members`.
- A registered installation-company user has one company profile, initially pending SunCom approval.
- An authentication session stores only a hash of the opaque session cookie token.
- A company has multiple addresses and documents.
- A company has zero or more internal technicians.
- A product belongs to a category and has many specifications and media records.
- A company may receive company-specific prices for products.
- A warehouse holds inventory items for products.
- An inventory movement references a product, warehouse, movement type, quantity, and optional source entity.
- A cart belongs to a company or approved authenticated company user.
- A cart item references a product and quantity.
- An order belongs to one company and has many order items.
- An order item references a product and unit price captured at purchase.
- A payment belongs to an order or invoice.
- A project belongs to a homeowner request or accepted quotation.
- A quotation has many line items and belongs to a homeowner or company.
- A project may be internally delivered or assigned to an approved external company.
- An equipment allocation belongs to a project and creates an inventory movement.
- A technician may receive many project assignments.

## 4. Key constraints

- One active cart per company.
- Company purchasers must belong to an approved company.
- Cart and order quantities must be positive.
- Stock cannot be reserved beyond available quantity.
- An order cannot be fulfilled while an item is out of stock.
- A stock movement quantity cannot be zero.
- Available stock is derived from total stock, reserved stock, and out-of-service stock.
- An order line unit price is immutable after order placement.
- A payment reference must be unique.
- A quotation may be accepted only while it is valid.
- A project can be assigned only to approved companies or active internal technicians.
- A project milestone cannot regress beyond its allowed workflow state.
- Every project allocation must reference the stock movement that created it.
- One primary address may be assigned per entity.

## 5. Status workflows

### Company

`PENDING -> APPROVED -> SUSPENDED`

`PENDING -> REJECTED`

### Order

`DRAFT -> RESERVED -> PAID -> FULFILLED -> DELIVERED -> COMPLETED`

Cancellation and refund states must be modeled as explicit terminal or compensating transitions.

### Quotation

`DRAFT -> SENT -> ACCEPTED -> CONVERTED`

`SENT -> EXPIRED`

`DRAFT/SENT -> CANCELLED`

### Installation project

`CREATED -> ASSIGNED -> SURVEY_SCHEDULED -> SURVEY_COMPLETED -> EQUIPMENT_ALLOCATED -> IN_PROGRESS -> COMPLETED`

`CANCELLED` and `ON_HOLD` are non-linear operational states.

### Inventory movement

Movement types include receiving, reservation, release, fulfilment, allocation, return, adjustment, damage, and transfer.

## 6. API areas

- `/auth`
- `/users`
- `/companies`
- `/catalogue/categories`
- `/catalogue/products`
- `/inventory`
- `/cart`
- `/orders`
- `/payments`
- `/calculator`
- `/requests`
- `/quotations`
- `/projects`
- `/technicians`
- `/maintenance`
- `/reports`
- `/notifications`

## 7. Initial indexing and uniqueness

- Unique normalized email on users.
- Unique company registration number.
- Unique product SKU.
- Unique category slug.
- Unique inventory item per warehouse and product.
- Unique cart item per cart and product.
- Unique order number.
- Unique invoice number.
- Unique payment reference.
- Unique active company membership per user and company.
- Index orders by company and status.
- Index inventory movements by warehouse, product, and created date.
- Index projects by status and assigned company.
- Index quotations by homeowner and status.
