# Invoice Generation System

A full-stack web application for automatically generating GST-compliant invoices from estimates. This system is part of an Internal Management System (IMS) that reduces manual effort and ensures accuracy.

## Features

- ✅ Automatic invoice generation from estimates
- ✅ Unique invoice number generation (INV-YYYY-MM-{sequence})
- ✅ PDF invoice generation and download
- ✅ Email invoice delivery
- ✅ Search and filter invoices
- ✅ Edit invoice email address
- ✅ Delete invoices with confirmation
- ✅ GST-compliant invoice format
- ✅ Responsive design (mobile + desktop)
- ✅ Real-time toast notifications

## Tech Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios

### Backend
- **Framework**: Spring Boot 3.2
- **Database**: MySQL 8.0
- **PDF Generation**: iText PDF
- **Email Service**: Spring Mail
- **ORM**: JPA/Hibernate

## Project Structure

```
invoice-generation-system/
├── frontend/                    # React application
│   ├── src/
│   │   ├── components/         # Reusable components (Sidebar, Toast, Dialog)
│   │   ├── pages/              # Page components (Dashboard, Create, Update)
│   │   ├── api/                # API service layer
│   │   ├── context/            # Global state management
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/                     # Spring Boot application
    ├── src/main/java/
    │   └── com/invoicesystem/
    │       ├── controller/      # REST endpoints
    │       ├── service/         # Business logic
    │       ├── repository/      # Database access
    │       ├── entity/          # JPA entities
    │       ├── config/          # Configuration
    │       ├── util/            # Utilities (PDF, Email, etc.)
    │       └── InvoiceGenerationSystemApplication.java
    ├── src/main/resources/
    │   ├── application.properties
    │   └── schema.sql
    ├── pom.xml
    └── README.md
```

## Prerequisites

- **Java 17+**
- **Node.js 16+**
- **MySQL 8.0+**
- **Maven 3.6+**

## Installation & Setup

### 1. Database Setup

```bash
# Open MySQL and run the schema file
mysql -u root -p < backend/src/main/resources/schema.sql
```

Or manually create the database:
```sql
CREATE DATABASE invoice_generation_system;
```

### 2. Backend Setup

```bash
cd backend

# Update application.properties with your database credentials
# spring.datasource.url=jdbc:mysql://localhost:3306/invoice_generation_system
# spring.datasource.username=root
# spring.datasource.password=your_password

# Build and run
mvn clean install
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on: `http://localhost:3000`

## API Endpoints

### Estimate Endpoints
- `GET /api/estimates` - Get all estimates
- `GET /api/estimates/{estimateId}` - Get estimate by ID
- `POST /api/estimates` - Create estimate
- `PUT /api/estimates/{estimateId}` - Update estimate
- `DELETE /api/estimates/{estimateId}` - Delete estimate

### Invoice Endpoints
- `POST /api/invoices/generate/{estimateId}?email=...` - Generate invoice from estimate
- `GET /api/invoices` - Get all invoices (supports `?search=term`)
- `GET /api/invoices/{invoiceId}` - Get invoice by ID
- `GET /api/invoices/{invoiceId}/pdf` - Download invoice PDF
- `PUT /api/invoices/{invoiceId}` - Update invoice email
- `DELETE /api/invoices/{invoiceId}` - Delete invoice
- `GET /api/invoices/by-estimate/{estimateId}` - Get invoices for estimate

## Usage Guide

### 1. Estimate Dashboard
- View all available estimates
- Click "Generate Invoice" to create an invoice from an estimate

### 2. Create Invoice
- Pre-filled form with estimate data
- Enter email address (only editable field)
- Review details and confirm invoice generation
- Automatic PDF generation and email delivery

### 3. Invoice Dashboard
- View all generated invoices
- **Search**: Find invoices by invoice number, estimate ID, chain ID, or company name
- **Download**: Download PDF invoice
- **Edit**: Update email address
- **Delete**: Remove invoice with confirmation

### 4. Update Invoice
- Edit only the email address
- To change other details, update the estimate and regenerate the invoice

## Invoice Number Format

Invoices are auto-numbered in format: `INV-YYYY-MM-{sequence}`

Example: `INV-2026-03-00001`

## Database Schema

### Estimates Table
```sql
CREATE TABLE estimates (
  estimate_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  company_name VARCHAR(255),
  chain_id VARCHAR(100),
  gst_number VARCHAR(50),
  services JSON,
  total_amount DECIMAL(15, 2),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Invoices Table
```sql
CREATE TABLE invoices (
  invoice_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  invoice_number VARCHAR(100) UNIQUE,
  estimate_id BIGINT,
  company_name VARCHAR(255),
  chain_id VARCHAR(100),
  gst_number VARCHAR(50),
  services JSON,
  total_amount DECIMAL(15, 2),
  email VARCHAR(255),
  pdf_url VARCHAR(255),
  payment_status VARCHAR(50),
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (estimate_id) REFERENCES estimates(estimate_id)
);
```

## Configuration

### Email Configuration
Update `backend/src/main/resources/application.properties`:

```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

### Database Configuration
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/invoice_generation_system
spring.datasource.username=root
spring.datasource.password=root
```

## Error Handling

The application includes comprehensive error handling:
- **Validation errors** - Invalid email format, required fields
- **Business logic errors** - Estimate not found, invoice generation failure
- **Database errors** - Connection issues, data integrity
- **Email errors** - SMTP failures (invoice still saves)

All errors display as toast notifications to the user.

## Testing

### Backend Testing
```bash
cd backend
mvn test
```

### API Testing with Postman
1. Import API collection from `backend/README.md`
2. Set up environment variables for base URL
3. Test all endpoints with sample data

### Frontend Testing
```bash
cd frontend
npm run build  # Test production build
```

## Performance Considerations

- **Invoice Search**: Indexed columns on `invoice_number`, `chain_id`, `company_name`, `estimate_id`
- **PDF Generation**: Server-side generation reduces client load
- **Email Delivery**: Async email sending (doesn't block invoice creation)
- **File Storage**: PDFs currently stored locally (can be extended to S3/Azure)

## Security Features

- 🔒 CORS configuration for API access control
- 🔒 Email validation (regex pattern matching)
- 🔒 SQL injection prevention (parameterized queries via JPA)
- 🔒 XSS protection (React auto-escapes HTML)

## Future Enhancements

- [ ] Cloud storage integration (AWS S3, Azure Blob)
- [ ] Invoice templates customization
- [ ] Multi-language support
- [ ] Digital signatures
- [ ] Invoice payment tracking
- [ ] Recurring invoices
- [ ] Invoice reminders
- [ ] Advanced reporting and analytics
- [ ] Mobile app (React Native)
- [ ] Two-factor authentication

## Troubleshooting

### Backend won't start
- Ensure MySQL is running: `mysql -u root`
- Check database connection in `application.properties`
- Verify port 8080 is not in use

### Frontend can't connect to backend
- Ensure backend is running on `http://localhost:8080`
- Check CORS configuration in `CorsConfig.java`
- Verify proxy settings in `vite.config.js`

### Email not sending
- Verify Gmail app password is correct
- Enable 2FA on Gmail account
- Check email configuration in `application.properties`

### PDF generation fails
- Ensure iText PDF library is installed
- Check file write permissions
- Verify services JSON format

## License

MITCopyright © 2026 Invoice Generation System

## Support

For issues, questions, or feature requests, please reach out to the development team.

## Author

Created as part of Campus Research Internship - Capstone Project
