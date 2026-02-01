import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const org = await prisma.organization.upsert({
    where: { slug: 'demo-empresa' },
    update: {},
    create: {
      name: 'Demo Empresa SRL',
      slug: 'demo-empresa',
      taxId: '20-12345678-9',
      email: 'admin@demo.com',
      phone: '+52 55 1234 5678',
      address: 'Av. Principal 123, CDMX',
    },
  });
  console.log('✅ Organización creada:', org.name);

  const hashedPassword = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      username: 'admin',
      password: hashedPassword,
      firstName: 'Administrador',
      lastName: 'Sistema',
      role: 'ADMIN',
      organizationId: org.id,
    },
  });
  console.log('✅ Usuario admin creado:', admin.email);

  const accounts = [
    { code: '1000', name: 'ACTIVO', type: 'ASSET', category: 'CURRENT_ASSET', parent: null },
    { code: '1100', name: 'Activo Circulante', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1000' },
    { code: '1101', name: 'Caja', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    { code: '1102', name: 'Bancos', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    { code: '1104', name: 'Inventario', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    { code: '2000', name: 'PASIVO', type: 'LIABILITY', category: 'CURRENT_LIABILITY', parent: null },
    { code: '2102', name: 'IVA por Pagar', type: 'LIABILITY', category: 'CURRENT_LIABILITY', parent: '2000' },
    { code: '3000', name: 'CAPITAL', type: 'EQUITY', category: 'EQUITY', parent: null },
    { code: '4000', name: 'INGRESOS', type: 'REVENUE', category: 'OPERATING_REVENUE', parent: null },
    { code: '4101', name: 'Ventas', type: 'REVENUE', category: 'OPERATING_REVENUE', parent: '4000' },
    { code: '5000', name: 'COSTO DE VENTAS', type: 'EXPENSE', category: 'COST_OF_GOODS_SOLD', parent: null },
    { code: '5101', name: 'Costo de Mercancía Vendida', type: 'EXPENSE', category: 'COST_OF_GOODS_SOLD', parent: '5000' },
  ];

  const createdAccounts: Record<string, any> = {};
  for (const acc of accounts) {
    const parentId = acc.parent ? createdAccounts[acc.parent]?.id : null;
    const account = await prisma.account.upsert({
      where: { organizationId_code: { organizationId: org.id, code: acc.code } },
      update: {},
      create: { organizationId: org.id, code: acc.code, name: acc.name, type: acc.type as any, category: acc.category as any, parentId },
    });
    createdAccounts[acc.code] = account;
  }
  console.log('✅ Plan contable creado');

  const cashRegister = await prisma.cashRegister.upsert({
    where: { organizationId_code: { organizationId: org.id, code: 'CAJA-01' } },
    update: {},
    create: {
      organizationId: org.id,
      name: 'Caja Principal',
      code: 'CAJA-01',
      location: 'Sucursal Centro',
      cashAccountId: createdAccounts['1101'].id,
    },
  });
  console.log('✅ Caja registradora creada');

  const products = [
    { sku: 'PROD-001', barcode: '7501234567890', name: 'Laptop Dell Inspiron 15', category: 'Electrónica', brand: 'Dell', costPrice: 8500, salePrice: 12999, currentStock: 15, minStock: 5 },
    { sku: 'PROD-002', barcode: '7501234567891', name: 'Mouse Logitech M185', category: 'Accesorios', brand: 'Logitech', costPrice: 150, salePrice: 299, currentStock: 50, minStock: 10 },
    { sku: 'PROD-003', barcode: '7501234567892', name: 'Teclado Mecánico RGB', category: 'Accesorios', brand: 'Redragon', costPrice: 550, salePrice: 899, currentStock: 30, minStock: 10 },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { organizationId_sku: { organizationId: org.id, sku: p.sku } },
      update: {},
      create: { organizationId: org.id, ...p, inventoryAccountId: createdAccounts['1104'].id, cogsAccountId: createdAccounts['5101'].id, revenueAccountId: createdAccounts['4101'].id },
    });
  }
  console.log('✅ Productos creados');
  console.log('\n🎉 Seeding completa!');
  console.log('\n📝 Credenciales:');
  console.log('   Email: admin@demo.com');
  console.log('   Password: Admin123!');
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
