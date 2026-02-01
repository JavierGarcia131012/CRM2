import { PrismaClient } from "@prisma/client";
import * as bcrypt from "@node-rs/bcrypt";

const prisma = new PrismaClient();

// Faker-like data generators
function generateEmail(prefix: string, index: number) {
  return `${prefix}${index}@siemprende.com.mx`;
}

function generateCustomerName(index: number) {
  const firstNames = ["Juan", "María", "Carlos", "Ana", "Luis", "Laura", "Roberto", "Diana"];
  const lastNames = ["García", "Martínez", "López", "González", "Rodríguez", "Fernández", "Pérez", "Sánchez"];
  return `${firstNames[index % firstNames.length]} ${lastNames[(index + 1) % lastNames.length]}`;
}

function generateCompanyName(index: number) {
  const prefixes = ["Tech", "Global", "Digital", "Smart", "Prime", "Mega", "Ultra", "Power"];
  const suffixes = ["Solutions", "Consulting", "Services", "Group", "Corp", "Systems", "Labs", "Ventures"];
  return `${prefixes[index % prefixes.length]} ${suffixes[(index + 1) % suffixes.length]} ${index}`;
}

function generateProductName(index: number) {
  const types = ["Monitor", "Laptop", "Mouse", "Keyboard", "Headphones", "Webcam", "Router", "Hub"];
  const brands = ["Dell", "HP", "Lenovo", "ASUS", "Corsair", "Razer", "Logitech", "Samsung"];
  return `${brands[index % brands.length]} ${types[(index + 1) % types.length]} PRO-${index}`;
}

async function main() {
  try {
    console.log("🌱 Iniciando seed expandido con 100+ registros por módulo...");

    // Get organization
    let organization = await prisma.organization.findFirst();
    if (!organization) {
      organization = await prisma.organization.create({
        data: {
          name: "Siemprende",
          slug: "siemprende",
          email: "info@siemprende.com.mx",
          phone: "+52-55-1234-5678",
          address: "Mexico City, Mexico",
          taxId: "XXX123456XXX",
        },
      });
    }
    console.log(`✓ Organización: ${organization.name}`);

    // Get or create roles - MUST match the roles expected in routes
    const roleNames = ["SUPER_ADMIN", "ADMIN", "MANAGER", "SALES", "FINANCE", "CASHIER", "WAREHOUSE", "SUPPORT", "ACCOUNTANT", "SELLER"];
    const roles: Record<string, any> = {};
    
    for (const roleName of roleNames) {
      let role = await prisma.role.findFirst({
        where: { organizationId: organization.id, name: roleName },
      });
      if (!role) {
        role = await prisma.role.create({
          data: {
            organizationId: organization.id,
            name: roleName,
            description: `${roleName} role`,
            isSystem: true,
            isActive: true,
          },
        });
      }
      roles[roleName] = role;
    }
    console.log(`✓ ${Object.keys(roles).length} roles configurados`);

    // Hash password
    const passwordHash = await bcrypt.hash("Test123!", 10);

    // Generar usuarios adicionales (100+)
    console.log("\n👥 Generando 110 usuarios...");
    const users: Record<string, any> = {};
    
    // Super admin y users principales
    const mainUsers = [
      { email: "superadmin@siemprende.com.mx", username: "superadmin", role: "SUPER_ADMIN" },
      { email: "admin@siemprende.com.mx", username: "admin", role: "ADMIN" },
      { email: "accountant@siemprende.com.mx", username: "accountant", role: "ACCOUNTANT" },
      { email: "seller@siemprende.com.mx", username: "seller", role: "SELLER" },
      { email: "warehouse@siemprende.com.mx", username: "warehouse", role: "WAREHOUSE" },
    ];

    for (const userData of mainUsers) {
      const user = await prisma.user.upsert({
        where: { email: userData.email },
        update: {},
        create: {
          email: userData.email,
          username: userData.username,
          firstName: userData.username.charAt(0).toUpperCase() + userData.username.slice(1),
          lastName: "Usuario",
          password: passwordHash,
          organizationId: organization.id,
          isActive: true,
        },
      });

      await prisma.userRole.upsert({
        where: { userId_roleId: { userId: user.id, roleId: roles[userData.role].id } },
        update: {},
        create: { userId: user.id, roleId: roles[userData.role].id },
      });
      users[userData.email] = user;
    }

    // 100 usuarios adicionales (vendedores, operarios, etc)
    for (let i = 1; i <= 100; i++) {
      const email = generateEmail("user", i);
      const user = await prisma.user.create({
        data: {
          email,
          username: `user${i}`,
          firstName: `User`,
          lastName: `#${i}`,
          password: passwordHash,
          organizationId: organization.id,
          isActive: true,
        },
      });

      // Asignar rol aleatorio
      const randomRole = ["SALES", "CASHIER", "WAREHOUSE"][i % 3];
      await prisma.userRole.create({
        data: { userId: user.id, roleId: roles[randomRole].id },
      });
      users[email] = user;
    }
    console.log(`✓ 110 usuarios creados`);

    // Generar 100 clientes
    console.log("\n👥 Generando 100 clientes...");
    const customers = [];
    for (let i = 1; i <= 100; i++) {
      const customer = await prisma.customer.create({
        data: {
          organizationId: organization.id,
          type: i % 3 === 0 ? "BUSINESS" : "INDIVIDUAL",
          firstName: i % 3 === 0 ? undefined : generateCustomerName(i).split(" ")[0],
          lastName: i % 3 === 0 ? undefined : generateCustomerName(i).split(" ")[1],
          companyName: i % 3 === 0 ? generateCompanyName(i) : undefined,
          email: `customer${i}@example.com`,
          phone: `+52-${555 + (i % 100)}-${1000 + i}`,
          address: `Calle ${i}, Mexico City`,
          city: "Mexico City",
          state: "CDMX",
          country: "MX",
          creditLimit: Math.random() * 50000,
          currentBalance: 0,
          isActive: true,
        },
      });
      customers.push(customer);
    }
    console.log(`✓ 100 clientes creados`);

    // Generar 100 productos
    console.log("\n📦 Generando 100 productos...");
    const products = [];
    for (let i = 1; i <= 100; i++) {
      const product = await prisma.product.create({
        data: {
          organizationId: organization.id,
          sku: `SKU-${String(i).padStart(5, "0")}`,
          barcode: `BAR-${String(i).padStart(8, "0")}`,
          name: generateProductName(i),
          description: `Producto de calidad #${i} con características avanzadas`,
          category: ["Electronics", "Computers", "Accessories", "Peripherals"][i % 4],
          brand: ["Dell", "HP", "Lenovo", "ASUS", "Corsair"][i % 5],
          costPrice: 100 + Math.random() * 1000,
          salePrice: 200 + Math.random() * 1500,
          wholeSalePrice: 150 + Math.random() * 1200,
          currentStock: Math.floor(Math.random() * 500),
          minStock: 10,
          maxStock: 500,
          unit: "PZA",
          taxRate: 16,
          isActive: true,
        },
      });
      products.push(product);
    }
    console.log(`✓ 100 productos creados`);

    // Generar 100 leads
    console.log("\n🎯 Generando 100 leads...");
    const superAdminUser = users["superadmin@siemprende.com.mx"];
    for (let i = 1; i <= 100; i++) {
      const randomCustomer = customers[Math.floor(Math.random() * customers.length)];
      await prisma.lead.create({
        data: {
          organizationId: organization.id,
          customerId: randomCustomer.id,
          source: ["Phone", "Email", "Social", "Referral", "Web"][i % 5],
          status: ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL"][i % 4],
          priority: ["LOW", "MEDIUM", "HIGH", "URGENT"][i % 4],
          contactName: generateCustomerName(i),
          contactEmail: `lead${i}@example.com`,
          contactPhone: `+52-${555 + (i % 100)}-${2000 + i}`,
          companyName: generateCompanyName(i),
          estimatedValue: 10000 + Math.random() * 100000,
          notes: `Lead importante con potencial de venta #${i}`,
          assignedToId: superAdminUser.id,
        },
      });
    }
    console.log(`✓ 100 leads creados`);

    // Generar 100 ventas
    console.log("\n💰 Generando 100 ventas...");
    for (let i = 1; i <= 100; i++) {
      const saleItems = [];
      const numItems = Math.floor(Math.random() * 5) + 1;
      let subtotal = 0;

      for (let j = 0; j < numItems; j++) {
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 10) + 1;
        const unitPrice = product.salePrice;
        const itemSubtotal = quantity * unitPrice;
        subtotal += itemSubtotal;
        saleItems.push({ product, quantity, unitPrice, itemSubtotal });
      }

      const tax = subtotal * 0.16;
      const total = subtotal + tax;
      const randomCustomer = customers[Math.floor(Math.random() * customers.length)];
      const randomUser = Object.values(users)[Math.floor(Math.random() * Object.values(users).length)];

      const sale = await prisma.sale.create({
        data: {
          organizationId: organization.id,
          saleNumber: `SALE-${String(i).padStart(6, "0")}`,
          invoiceNumber: `INV-${String(i).padStart(6, "0")}`,
          customerId: randomCustomer.id,
          subtotal,
          tax,
          discount: Math.random() * 1000,
          total: total - Math.random() * 1000,
          paymentMethod: ["CASH", "CARD", "TRANSFER", "CHECK"][i % 4],
          paymentStatus: ["PAID", "PENDING"][i % 2],
          paidAmount: total,
          changeAmount: 0,
          sellerId: randomUser.id,
        },
      });

      // Crear items de venta
      for (const item of saleItems) {
        await prisma.saleItem.create({
          data: {
            saleId: sale.id,
            productId: item.product.id,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            unitCost: item.product.costPrice,
            discount: 0,
            taxRate: 16,
            taxAmount: (item.itemSubtotal * 16) / 100,
            subtotal: item.itemSubtotal,
            total: item.itemSubtotal * 1.16,
          },
        });
      }
    }
    console.log(`✓ 100 ventas creadas con items asociados`);

    // Generar 100 movimientos de inventario
    console.log("\n📊 Generando 100 movimientos de inventario...");
    const movementTypes = ["PURCHASE", "SALE", "ADJUSTMENT_IN", "ADJUSTMENT_OUT", "RETURN"];
    for (let i = 1; i <= 100; i++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const movementType = movementTypes[i % movementTypes.length];
      const quantity = Math.floor(Math.random() * 50) + 1;

      await prisma.stockMovement.create({
        data: {
          organizationId: organization.id,
          productId: product.id,
          type: movementType,
          quantity,
          previousStock: product.currentStock,
          newStock: product.currentStock + (movementType === "ADJUSTMENT_IN" ? quantity : -quantity),
          costPerUnit: product.costPrice,
          totalCost: product.costPrice * quantity,
          reference: `REF-${String(i).padStart(6, "0")}`,
          referenceType: movementType,
          notes: `Movimiento de ${movementType} #${i}`,
        },
      });
    }
    console.log(`✓ 100 movimientos de inventario creados`);

    // Generar cuentas contables (plan de cuentas)
    console.log("\n📑 Generando plan de cuentas...");
    const accountsData = [
      { code: "1000", name: "Caja", type: "ASSET" },
      { code: "1010", name: "Banco", type: "ASSET" },
      { code: "1020", name: "Inventario", type: "ASSET" },
      { code: "2000", name: "Cuentas por Pagar", type: "LIABILITY" },
      { code: "3000", name: "Capital", type: "EQUITY" },
      { code: "4000", name: "Ventas", type: "REVENUE" },
      { code: "5000", name: "Costo de Ventas", type: "EXPENSE" },
      { code: "6000", name: "Gastos Operativos", type: "EXPENSE" },
    ];

    for (const accData of accountsData) {
      await prisma.account.upsert({
        where: { organizationId_code: { organizationId: organization.id, code: accData.code } },
        update: {},
        create: {
          organizationId: organization.id,
          code: accData.code,
          name: accData.name,
          type: accData.type,
          description: `Cuenta ${accData.name}`,
          balance: 0,
          isActive: true,
        },
      });
    }
    console.log(`✓ Plan de cuentas creado (8 cuentas principales)`);

    // Generar 100 asientos contables
    console.log("\n📝 Generando 100 asientos contables...");
    const accounts = await prisma.account.findMany({ where: { organizationId: organization.id } });
    for (let i = 1; i <= 100; i++) {
      const account = accounts[i % accounts.length];
      const amount = (100 + Math.random() * 10000);

      await prisma.accountingEntry.create({
        data: {
          organizationId: organization.id,
          accountId: account.id,
          type: i % 2 === 0 ? "DEBIT" : "CREDIT",
          amount,
          description: `Asiento contable #${i} - ${account.name}`,
          referenceType: ["SALE", "PURCHASE", "ADJUSTMENT"][i % 3],
          referenceId: `REF-${String(i).padStart(6, "0")}`,
          date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        },
      });
    }
    console.log(`✓ 100 asientos contables creados`);

    console.log("\n✅ Seed expandido completado!");
    console.log("\n📊 Resumen de datos generados:");
    console.log(`   • Usuarios: 110 (5 principales + 100 adicionales + super admin)`);
    console.log(`   • Clientes: 100`);
    console.log(`   • Productos: 100`);
    console.log(`   • Leads: 100`);
    console.log(`   • Ventas: 100 (con items asociados)`);
    console.log(`   • Movimientos de inventario: 100`);
    console.log(`   • Cuentas contables: 8`);
    console.log(`   • Asientos contables: 100`);
    console.log(`\n🔐 Acceso SUPER_ADMIN:`);
    console.log(`   Email: superadmin@siemprende.com.mx`);
    console.log(`   Password: Test123!`);
    console.log(`   Acceso: ✅ TOTAL a todos los módulos\n`);
  } catch (error) {
    console.error("❌ Seed error:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main();
