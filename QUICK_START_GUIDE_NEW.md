# 📖 CRM System - Quick Start Guide

## 🚀 Getting Started

### 1. Start the System
```bash
# Navigate to project
cd d:\Github\CRM

# Start all containers
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# Verify all containers are running
docker ps
```

### 2. Access the Application
- **Frontend:** http://127.0.0.1:5173
- **Backend API:** http://localhost:3000/api
- **Database Admin:** pgAdmin at localhost:5050 (if configured)

### 3. Login Credentials
```
Email:    admin@demo-empresa.com
Password: Admin123!
```

---

## 📦 Inventory Module

### View Products
1. Navigate to **Inventory** from sidebar
2. See all 5 sample products with:
   - SKU, Category, Price, Stock Level
   - Stock indicators (Green = Good, Yellow = Low, Red = Out)
   - Total inventory value

### Add New Product
1. Click **"Nuevo Producto"** button
2. Fill in form:
   - SKU (required)
   - Product name (required)
   - Description
   - Category
   - Cost price & Sale price
   - Stock levels (current, minimum, maximum)
   - Unit (PZA, KG, LTR, etc.)
3. Click **"Guardar"**

### Edit Product
1. Click **Edit icon** (pencil) on any product row
2. Modify fields
3. Click **"Actualizar"**

### Delete Product
1. Click **Delete icon** (trash) on any product row
2. Confirm deletion

### Search Products
- Use search box to filter by name or SKU
- Results update in real-time

---

## 🎯 Leads Module (Sales Pipeline)

### View Leads by Status
1. Navigate to **Leads**
2. Click status button to filter:
   - **Nuevo** (New leads just added)
   - **Contactado** (Initial contact made)
   - **Calificado** (Qualified opportunity)
   - **Propuesta** (Proposal sent)
   - **Ganado** (Closed won)
   - **Perdido** (Closed lost)

### Add New Lead
1. Click **"Nuevo Lead"** button
2. Fill in form:
   - Contact name (required)
   - Email & Phone
   - Company name
   - Source (Direct, Referral, Marketing, etc.)
   - Status (NEW, CONTACTED, QUALIFIED, etc.)
   - Priority (Low, Medium, High, Urgent)
   - Estimated value
   - Notes
3. Click **"Guardar"**

### Track Pipeline Progress
1. View lead count by status in header buttons
2. Click on status to see leads at that stage
3. Edit lead to move it through pipeline

### Search Leads
- Filter by name, email, or phone number

---

## 👥 Customers Module

### View All Customers
1. Navigate to **Customers**
2. See customer count by type:
   - **Personas** (Individuals)
   - **Empresas** (Businesses)

### Filter by Type
1. Click **"Personas"** to see individuals only
2. Click **"Empresas"** to see businesses only
3. Click **"Todos"** to see all customers

### Add Individual Customer
1. Click **"Nuevo Cliente"**
2. Select **"Persona Física"** type
3. Fill in:
   - First & Last Name (required)
   - Email & Phone
   - Address, City, State, Country
   - Tax ID (RFC for Mexico)
   - Credit limit
4. Click **"Guardar"**

### Add Business Customer
1. Click **"Nuevo Cliente"**
2. Select **"Empresa"** type
3. Fill in:
   - Company name (required)
   - Contact person name
   - Email & Phone
   - Business registration/Tax ID
   - Credit limit
4. Click **"Guardar"**

### Track Credit Usage
- **Crédito** column shows credit limit
- **Saldo** column shows current balance (Red = owing money)

### Search Customers
- Filter by name, company, or email

---

## 💰 Cash Register Module

### Select Cash Register
1. Navigate to **Cash Register**
2. Click on register in left panel:
   - Shows current balance
   - Shows all income/expense movements

### Record Cash Movement
1. Select a cash register
2. Click **"Nuevo Movimiento"**
3. Select type:
   - **Ingreso** (Cash in)
   - **Egreso** (Cash out)
4. Enter amount
5. Select method (CASH, CARD, CHECK, etc.)
6. Add notes/concept
7. Click **"Guardar"**

### View Movements History
1. Select a cash register
2. Scroll down to see all movements table:
   - Date, Concept, Type, Amount
   - Running total shown as "Saldo Actual"

### Monitor Balance
- Current balance shown at top
- Income total (green)
- Expense total (red)
- All movements tracked with timestamps

---

## 📊 Accounting Module

### View Chart of Accounts
1. Navigate to **Accounting**
2. See complete account structure:
   - Assets (1000-1999)
   - Liabilities (2000-2999)
   - Equity (3000-3999)
   - Income (4000-4999)
   - Expenses (5000-5999)

### Generate Balance Sheet
1. Select period (Month/Quarter/Year)
2. Click **"Balance Sheet"** tab
3. View:
   - Total Assets
   - Total Liabilities
   - Total Equity

### Generate Income Statement
1. Select period
2. Click **"Income Statement"** tab
3. View:
   - Total Income
   - Total Expenses
   - Net Profit/Loss

### Export Reports
(Coming soon - reports can be printed/exported to PDF)

---

## 🛒 POS Module (Coming Soon)
Quick point-of-sale transaction processing

## 📈 Dashboard (Coming Soon)
Overview of key metrics and business KPIs

---

## ⚙️ Common Tasks

### Change User Password
(User profile settings - coming soon)

### Switch Between Organizations
(Multi-tenant support - coming soon)

### Generate Reports
(Advanced reporting - coming soon)

### Set User Permissions
(Role management - coming soon)

---

## 🔒 Security

- Your session expires after **24 hours**
- Always logout when done
- Don't share login credentials
- All data is encrypted in transit (HTTPS in production)

---

## 🆘 Troubleshooting

### "Connection refused" error
- Check if containers are running: `docker ps`
- Restart containers: `docker-compose down && docker-compose up -d`

### Forms won't submit
- Verify all required fields (marked with *)
- Check browser console for errors
- Clear browser cache and refresh

### Data not saving
- Check if backend is running
- Verify API is accessible: http://localhost:3000/api/health
- Check network tab in browser developer tools

### Products/Leads not showing
- Try refreshing the page (F5)
- Check if API returned data (network tab)
- Verify you're logged in with correct credentials

---

## 📱 Tips & Tricks

### Keyboard Shortcuts
- `Enter` - Submit form
- `Escape` - Close modal
- `Ctrl+F` - Search page
- `Ctrl+A` - Select all (in search box)

### Data Entry Tips
- Currency fields accept numbers only
- Phone numbers can include spaces/dashes
- Email validation enforces valid format
- Required fields marked with asterisk (*)

### Performance
- Inventory search filters locally for speed
- Leads and customers paginate for efficiency
- Large reports may take a moment to generate

---

## 📞 Support

For issues or questions:
1. Check the [SYSTEM_COMPLETE_REPORT.md](./SYSTEM_COMPLETE_REPORT.md)
2. Review API documentation
3. Check browser console for errors

---

**Last Updated:** January 27, 2026  
**Version:** 2.0.0  
**Status:** Production Ready ✅
