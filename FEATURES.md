# APPLICATION FEATURES & USAGE

## Dashboard Features

### Estimate Dashboard
- Display all available estimates in card view
- Shows: Company Name, Chain ID, GST Number, Services, Total Amount
- **Generate Invoice Button**: Creates invoice from estimate
- Pre-loaded with 3 sample estimates for testing

### Create Invoice Page
- Pre-filled form with estimate data (read-only fields)
- Auto-populated: Company Name, Chain ID, GST Number, Services, Total Amount
- Required input: Email Address (only editable field)
- Email validation (regex pattern matching)
- Confirmation dialog before generation
- Success screen with:
  - Generated invoice ID and number
  - Invoice details review
  - PDF download button
  - Navigation to Invoice Dashboard

### Invoice Dashboard
- Display all invoices in table format
- Columns: Invoice Number, Estimate ID, Company, Chain ID, Total Amount, Status, Actions
- **Search Functionality**: Search by invoice number, estimate ID, chain ID, or company name
- **Action Buttons**:
  - 📥 Download PDF
  - ✎ Edit (email only)
  - 🗑 Delete (with confirmation)
- Responsive table on mobile devices
- Payment status badge (PENDING/PAID)

### Update Invoice Page
- Edit email address only
- Other fields are read-only with explanation
- Form validation
- Success notification after update
- Redirect to Invoice Dashboard

## Technical Specifications

### Invoice Number Generation
- Format: `INV-YYYY-MM-{sequence}`
- Example: `INV-2026-03-00001`
- Automatic increment based on count
- Unique constraint in database

### PDF Generation
- Server-side PDF generation using iText
- Includes all invoice details
- Professional formatting with:
  - Invoice header
  - Company details
  - Service table (Name, Quantity, Amount)
  - Total amount and payment status
  - Footer with disclaimer

### Email Functionality
- Automatic: Sends when invoice is generated
- Contains PDF attachment
- Subject: Invoice: {invoice_number}
- Body: Professional template with invoice details
- Non-blocking: Invoice saves even if email fails
- Requires SMTP configuration

### Database Indexes
- `invoice_number`: For quick invoice lookup
- `estimate_id`: For linking to estimates
- `chain_id`: For company/chain filtering
- `company_name`: For company search
- `payment_status`: For status filtering

### Validations
- Email format validation (RFC-style regex)
- Required field validation
- Estimate existence check before invoice generation
- Invoice existence verification for all operations
- Total amount must be positive

### Error Handling
- Toast notifications for all status messages
- Type-specific error messages
- HTTP status code handling:
  - 200: Success
  - 201: Created
  - 400: Bad request (validation errors)
  - 404: Not found
  - 500: Server error
- Database foreign key constraints
- Transaction rollback on failure

### Security Features
- CORS enabled for API endpoints
- Email validation on both client and server
- SQL injection prevention (JPA parameterized queries)
- XSS prevention (React auto-escaping)
- Input sanitization
- No sensitive data in client logs

### Performance Optimizations
- Database indexes on frequently searched columns
- Lazy loading of estimate data
- Async email sending (non-blocking)
- Efficient PDF generation (server-side)
- Pagination-ready (can be added)
- Connection pooling in Spring Boot

## Codebase Quality

### Comments & Documentation
- Class-level JavaDoc in all Java files
- Method-level comments explaining logic
- JSDoc-style comments in JavaScript files
- README with comprehensive documentation
- Quick Start guide for setup
- Inline comments for complex logic

### Code Organization
- MVC pattern strictly followed
- Single Responsibility Principle
- Separation of concerns (controller/service/repository)
- Reusable components in frontend
- Custom hooks for API calls
- Context API for state management

### Error Messages
All error messages are user-friendly:
- "Invalid email format"
- "Estimate not found with ID: {id}"
- "Invoice generated successfully"
- "Failed to load invoices"
- etc.

## Workflow Example

1. **User visits app** → Sees Estimate Dashboard with 3 sample estimates
2. **Clicks "Generate Invoice"** → Redirected to Create Invoice page
3. **Enters email** → Validates real-time
4. **Clicks "Generate"** → Confirmation dialog appears
5. **Confirms** → Backend:
   - Fetches estimate data
   - Creates invoice record
   - Generates PDF
   - Sends email
   - Returns invoice details
6. **Success page appears** → User can:
   - Download PDF
   - View all invoices
   - Return to estimates
7. **Clicks "View All Invoices"** → Sees Invoice Dashboard
8. **Search or edit** → Can modify email, download PDF, or delete

## Sample Test Scenarios

### Scenario 1: Generate Invoice
1. Select "Tech Solutions Ltd" estimate
2. Enter email: test@example.com
3. Click Generate
4. Download PDF
5. Verify email in Invoice Dashboard

### Scenario 2: Search Invoices
1. Go to Invoice Dashboard
2. Search "CHAIN-001"
3. Should show invoices from Tech Solutions
4. Search by company name "Digital"
5. Should show Digital Marketing invoices

### Scenario 3: Edit Invoice
1. Click edit (✎) on any invoice
2. Change email to newemail@example.com
3. Click Update
4. Verify new email in dashboard

### Scenario 4: Delete Invoice
1. Click delete (🗑) on any invoice
2. Confirmation dialog appears
3. Click Delete
4. Invoice removed from list

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Considerations
- Invoice PDF is generated fresh each time (not cached)
- Email configuration required for actual email delivery
- Services data stored as JSON for flexibility
- No duplicate invoice numbers (unique constraint)
- No user authentication in current version
- Single-tenant (no user isolation)
