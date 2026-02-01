import { useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import CashMovementModal from './CashMovementModal';
import { CashRegister, CashMovement } from './cashRegister.types';
import { useCashRegisterList } from './useCashRegisterList';

export default function CashRegisterPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedRegister, setSelectedRegister] = useState<CashRegister | null>(null);
  const [movements, setMovements] = useState<CashMovement[]>([]);
  const [loadingMovements, setLoadingMovements] = useState(false);
  const { items: registers, loading } = useCashRegisterList();

  const handleSelectRegister = async (register: CashRegister) => {
    setSelectedRegister(register);
    setLoadingMovements(true);
    try {
      const res = await api.get(`/cash-register/${register.id}/movements`);
      setMovements(res.data.data || []);
    } catch (error) {
      toast.error('Error al cargar movimientos');
    } finally {
      setLoadingMovements(false);
    }
  };

  const handleDeleteMovement = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este movimiento?')) return;
    try {
      await api.delete(`/cash-register/movements/${id}`);
      toast.success('Movimiento eliminado');
      if (selectedRegister) {
        handleSelectRegister(selectedRegister);
      }
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const totalIncome = movements
    .filter(m => m.type === 'IN')
    .reduce((sum, m) => sum + (typeof m.amount === 'number' ? m.amount : 0), 0);

  const totalExpense = movements
    .filter(m => m.type === 'OUT')
    .reduce((sum, m) => sum + (typeof m.amount === 'number' ? m.amount : 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cajas Registradoras</h1>
          <p className="text-gray-600 mt-1">Gestiona tus cajas y movimientos de efectivo</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cajas */}
        <div className="card">
          <div className="card-body">
            <h2 className="text-xl font-bold mb-4">Cajas Disponibles</h2>
            {loading ? (
              <p className="text-gray-500">Cargando...</p>
            ) : registers.length === 0 ? (
              <p className="text-gray-500">No hay cajas registradas</p>
            ) : (
              <div className="space-y-2">
                {registers.map(register => (
                  <button
                    key={register.id}
                    onClick={() => handleSelectRegister(register)}
                    className={`w-full p-4 rounded-lg border-2 transition text-left ${
                      selectedRegister?.id === register.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold text-gray-900">{register.name}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Saldo: ${register.currentBalance?.toLocaleString() || '0'}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Resumen */}
        {selectedRegister && (
          <div className="space-y-6">
            <div className="card">
              <div className="card-body">
                <h2 className="text-xl font-bold mb-4">{selectedRegister.name}</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Saldo Actual</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ${selectedRegister.currentBalance?.toLocaleString() || '0'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="text-gray-600">Ingresos</span>
                    </div>
                    <span className="font-bold text-green-600">${totalIncome.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-red-600" />
                      <span className="text-gray-600">Egresos</span>
                    </div>
                    <span className="font-bold text-red-600">-${totalExpense.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary w-full"
                  >
                    <Plus className="w-5 h-5" />
                    Nuevo Movimiento
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Movimientos */}
      {selectedRegister && (
        <div className="card">
          <div className="card-body">
            <h2 className="text-xl font-bold mb-4">Movimientos de {selectedRegister.name}</h2>
            
            {loadingMovements ? (
              <p className="text-gray-500">Cargando...</p>
            ) : movements.length === 0 ? (
              <p className="text-gray-500">No hay movimientos registrados</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Fecha</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Concepto</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tipo</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Monto</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {movements.map(movement => (
                      <tr key={movement.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm">
                          {movement.createdAt ? new Date(movement.createdAt).toLocaleDateString() : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm">{movement.concept}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            movement.type === 'IN'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {movement.type === 'IN' ? 'Ingreso' : 'Egreso'}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-semibold">
                          <span className={movement.type === 'IN' ? 'text-green-600' : 'text-red-600'}>
                            {movement.type === 'IN' ? '+' : '-'}${movement.amount?.toLocaleString() || '0'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleDeleteMovement(movement.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {selectedRegister && (
        <CashMovementModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          cashRegisterId={selectedRegister.id}
          onSuccess={() => {
            handleSelectRegister(selectedRegister);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}
