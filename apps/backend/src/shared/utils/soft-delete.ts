import { Prisma } from '@prisma/client';

/**
 * Helper para agregar el filtro de soft delete a las queries
 * 
 * Uso:
 *   const users = await prisma.user.findMany({
 *     where: {
 *       ...userWhere,
 *       ...getNotDeletedFilter(),
 *     }
 *   });
 */
export function getNotDeletedFilter(): Prisma.UserWhereInput {
  return {
    deletedAt: null,
  };
}

/**
 * Marcar como eliminado (soft delete)
 * 
 * Uso:
 *   await prisma.user.update({
 *     where: { id: userId },
 *     data: getSoftDeleteData(),
 *   });
 */
export function getSoftDeleteData() {
  return {
    deletedAt: new Date(),
  };
}

/**
 * Restaurar registro eliminado
 * 
 * Uso:
 *   await prisma.user.update({
 *     where: { id: userId },
 *     data: getRestoreData(),
 *   });
 */
export function getRestoreData() {
  return {
    deletedAt: null,
  };
}
