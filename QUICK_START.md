# QUICK START GUIDE

## Project Successfully Created! 🎉

Your complete Invoice Generation System is ready. Follow these steps to run it.

## Prerequisites
✅ Java 17+
✅ Node.js 16+
✅ MySQL 8.0+
✅ Git (optional)

## Step 1: Database Setup (1 minute)

Open MySQL and execute:

```bash
mysql -u root -p < backend/src/main/resources/schema.sql
```

This creates the database and loads sample data (3 estimates pre-populated).

## Step 2: Backend Setup (3 minutes)

```bash
cd backend

# ⚠️ IMPORTANT: Update database credentials
# Edit: src/main/resources/application.properties
# - Change spring.datasource.url if MySQL is on different host/port
# - Change spring.datasource.username & password to match your MySQL

# Build and run
mvn clean install
mvn spring-boot:run
```

✅ Backend runs on: `http://localhost:8080`

You'll see: `Invoice Generation System Started`

## Step 3: Frontend Setup (2 minutes)

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs on: `http://localhost:3000`

## Testing the Application

### 1. Estimate Dashboard
- Go to `http://localhost:3000`
- You'll see 3 sample estimates
- Click "Generate Invoice" on any estimate

### 2. Create Invoice
- Enter email address (e.g., test@example.com)
- Click "Generate Invoice"
- ✅ Invoice generated successfully!
- Download PDF or view all invoices

### 3. Invoice Dashboard
- View all generated invoices
- Search by: invoice number, estimate ID, chain ID, or company name
- 📥 Download PDF
- ✎ Edit email
- 🗑 Delete with confirmation

## Email Configuration (for production)

To actually send emails, update `backend/src/main/resources/application.properties`:

```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password  # NOT your regular password!
```

**Gmail Setup:**
1. Enable 2-Factor Authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use that 16-character password above

For development/testing, emails will fail silently (invoice still saves).

## Troubleshooting

### Backend won't start
```bash
# Check MySQL is running and database created
mysql -u root -p
> SHOW DATABASES;
> USE invoice_generation_system;
> SHOW TABLES;

# Exit MySQL
> EXIT;

# Try again
mvn spring-boot:run
```

### Frontend can't connect
- Ensure backend is running on port 8080
- Check browser console for CORS errors
- Verify `frontend/vite.config.js` proxy settings

### Port already in use
```bash
# Backend (port 8080)
lsof -i :8080
kill -9 <PID>

# Frontend (port 3000)
lsof -i :3000
kill -9 <PID>
```

## Project Structure Created

```
invoice-generation-system/
├── backend/                  # Spring Boot application
│   ├── src/main/java/
│   │   └── com/invoicesystem/
│   │       ├── controller/   # REST Controllers
│   │       ├── service/      # Business Logic
│   │       ├── entity/       # JPA Entities
│   │       ├── repository/   # Database Access
│   │       ├── config/       # Configuration
│   │       ├── util/         # Utilities (PDF, Email)
│   │       └── InvoiceGenerationSystemApplication.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── schema.sql
│   └── pom.xml
│
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Sidebar, Toast, Dialog
│   │   ├── pages/           # Dashboard, Create, Update
│   │   ├── api/             # API services
│   │   ├── context/         # State management
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md                # Full documentation
```

## Key Features Implemented

✅ Automatic invoice generation from estimates
✅ Unique invoice number generation (INV-YYYY-MM-{sequence})
✅ PDF invoice generation and download
✅ Email invoice delivery (when configured)
✅ Search & filter invoices
✅ Edit invoice email only
✅ Delete invoices with confirmation
✅ GST-compliant invoice format
✅ Responsive design (mobile + desktop)
✅ Toast notifications
✅ Error handling
✅ Form validation

## API Endpoints Ready

```
POST   /api/invoices/generate/{estimateId}    # Generate invoice
GET    /api/invoices                          # Get all invoices (searchable)
GET    /api/invoices/{id}                     # Get invoice details
GET    /api/invoices/{id}/pdf                 # Download PDF
PUT    /api/invoices/{id}                     # Update email only
DELETE /api/invoices/{id}                     # Delete invoice
GET    /api/estimates                         # Get all estimates
GET    /api/estimates/{id}                    # Get estimate details
```

## Next Steps (Optional)

1. **Customize Invoice Template**: Edit `PDFGenerator.java`
2. **Add User Authentication**: Implement Spring Security
3. **Cloud Storage**: Integrate AWS S3 or Azure Blob for PDF storage
4. **Advanced Search**: Add date range filters, payment status filters
5. **Reporting**: Add invoice analytics dashboard
6. **Mobile App**: Build React Native version

## Documentation

Full documentation available in `README.md` with:
- Complete feature list
- Database schema details
- Error handling guide
- Security features
- Performance considerations
- Testing procedures

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review application logs (backend terminal)
3. Check browser console (frontend - F12)
4. Ensure ports 8080 and 3000 are available

---

**Ready to start? Run these commands:**

```bash
# Terminal 1: Backend
cd backend
mvn spring-boot:run

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

Then open: `http://localhost:3000` 🚀
