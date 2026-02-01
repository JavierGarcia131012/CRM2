import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

const ROLES_CONFIG = [
  { name: "SUPER_ADMIN", description: "Control total del sistema", isSystem: true },
  { name: "ADMIN", description: "Administración del sistema", isSystem: true },
  { name: "FINANCE", description: "Finanzas y contabilidad", isSystem: true },
  { name: "SALES_MANAGER", description: "Gestor de ventas", isSystem: true },
  { name: "CASHIER", description: "Cajero - POS", isSystem: true },
  { name: "WAREHOUSE", description: "Gestión de inventario", isSystem: true },
];

const TEST_USERS = [
  { email: "admin@crm.local", username: "admin", firstName: "Admin", lastName: "System", role: "SUPER_ADMIN" },
  { email: "finanzas@siemprende.com.mx", username: "finanzas", firstName: "Contador", lastName: "Principal", role: "FINANCE" },
  { email: "ventas@siemprende.com.mx", username: "ventas", firstName: "Gerente", lastName: "Ventas", role: "SALES_MANAGER" },
  { email: "caja@siemprende.com.mx", username: "caja", firstName: "Operador", lastName: "Caja", role: "CASHIER" },
];

const PERMISSION_MATRIX = {
  SUPER_ADMIN: [
    { resource: "users", action: "create" },
    { resource: "users", action: "read" },
    { resource: "users", action: "update" },
    { resource: "users", action: "delete" },
    { resource: "roles", action: "create" },
    { resource: "roles", action: "read" },
    { resource: "leads", action: "create" },
    { resource: "leads", action: "read" },
    { resource: "leads", action: "update" },
    { resource: "leads", action: "delete" },
    { resource: "sales", action: "create" },
    { resource: "sales", action: "read" },
    { resource: "accounting", action: "read" },
    { resource: "inventory", action: "read" },
    { resource: "reports", action: "read" },
  ],
  ADMIN: [
    { resource: "users", action: "read" },
    { resource: "leads", action: "read" },
    { resource: "sales", action: "read" },
    { resource: "reports", action: "read" },
  ],
  FINANCE: [
    { resource: "accounting", action: "create" },
    { resource: "accounting", action: "read" },
    { resource: "sales", action: "read" },
    { resource: "reports", action: "read" },
  ],
  SALES_MANAGER: [
    { resource: "leads", action: "create" },
    { resource: "leads", action: "read" },
    { resource: "leads", action: "update" },
    { resource: "sales", action: "create" },
    { resource: "sales", action: "read" },
    { resource: "inventory", action: "read" },
  ],
  CASHIER: [
    { resource: "sales", action: "create" },
    { resource: "sales", action: "read" },
    { resource: "inventory", action: "read" },
  ],
  WAREHOUSE: [
    { resource: "inventory", action: "create" },
    { resource: "inventory", action: "read" },
    { resource: "inventory", action: "update" },
  ],
};

async function main() {
  console.log("🌱 Starting database seed...");

  let organization = await prisma.organization.findFirst();
  if (!organization) {
    organization = await prisma.organization.create({
      data: {
        name: "Siemprende",
        slug: "siemprende",
        email: "info@siemprende.com.mx",
        phone: "+52-55-1234-5678",
        address: "Ciudad de México, México",
        taxId: "XXX123456XXX",
      },
    });
  }
  console.log(`✓ Organization: ${organization.name}`);

  const passwordHash = await bcrypt.hash("Password123!", 10);
  console.log("✓ Password hash generated (Password123!)");

  const createdRoles: Record<string, any> = {};
  for (const roleConfig of ROLES_CONFIG) {
    const role = await prisma.role.upsert({
      where: { organizationId_name: { organizationId: organization.id, name: roleConfig.name } },
      update: { description: roleConfig.description },
      create: {
        name: roleConfig.name,
        description: roleConfig.description,
        isSystem: roleConfig.isSystem,
        organizationId: organization.id,
      },
    });
    createdRoles[roleConfig.name] = role;
    console.log(`✓ Role: ${role.name}`);
  }

  for (const userData of TEST_USERS) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: { firstName: userData.firstName, lastName: userData.lastName, isActive: true },
      create: {
        email: userData.email,
        username: userData.username,
        firstName: userData.firstName,
        lastName: userData.lastName,
        password: passwordHash,
        organizationId: organization.id,
        isActive: true,
      },
    });

    const role = createdRoles[userData.role];
    if (role) {
      await prisma.userRole.upsert({
        where: { userId_roleId: { userId: user.id, roleId: role.id } },
        update: {},
        create: { userId: user.id, roleId: role.id },
      });
      console.log(`✓ User: ${user.email} → ${userData.role}`);
    }
  }

  for (const [roleName, permissions] of Object.entries(PERMISSION_MATRIX)) {
    const role = createdRoles[roleName];
    if (role) {
      for (const perm of permissions) {
        await prisma.permission.upsert({
          where: { roleId_resource_action: { roleId: role.id, resource: perm.resource, action: perm.action } },
          update: {},
          create: { roleId: role.id, resource: perm.resource, action: perm.action },
        });
      }
      console.log(`✓ Permissions for ${roleName}`);
    }
  }

  console.log("\n✅ Seed completed!");
  console.log("📧 Email: admin@crm.local");
  console.log("🔑 Password: Password123!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
