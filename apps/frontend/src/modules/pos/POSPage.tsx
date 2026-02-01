import { useState, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  DollarSign,
  CreditCard,
  Banknote,
  Barcode,
  RotateCcw,
  Check,
} from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import { StatsCard } from '@/shared/components/PremiumComponents';

interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  salePrice: number;
  costPrice: number;
  currentStock: number;
  taxRate: number;
  category?: string;
  imageUrl?: string;
}

interface CartItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  discount: number;
  total: number;
}

export default function POSPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'CARD' | 'TRANSFER'>('CASH');
  const [paidAmount, setPaidAmount] = useState<string>('');
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [search]);

  const fetchProducts = async () => {
    try {
      const response = await api.get(`/inventory/products?search=${search}&limit=20`);
      setProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id);
    
    if (existing) {
      if (existing.quantity >= product.currentStock) {
        toast.error(`Stock insuficiente. Disponible: ${product.currentStock}`);
        return;
      }
      setCart(cart.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.unitPrice }
          : item
      ));
    } else {
      if (product.currentStock < 1) {
        toast.error('Producto sin stock');
        return;
      }
      setCart([
        ...cart,
        {
          productId: product.id,
          name: product.name,
          quantity: 1,
          unitPrice: product.salePrice,
          unitCost: product.costPrice,
          discount: 0,
          total: product.salePrice,
        },
      ]);
    }
    toast.success(`${product.name} agregado al carrito`);
  };

  const updateQuantity = (index: number, delta: number) => {
    const item = cart[index];
    const product = products.find(p => p.id === item.productId);
    const newQuantity = item.quantity + delta;

    if (newQuantity < 1) {
      removeFromCart(index);
      return;
    }

    if (product && newQuantity > product.currentStock) {
      toast.error(`Stock insuficiente. Disponible: ${product.currentStock}`);
      return;
    }

    setCart(cart.map((item, i) =>
      i === index
        ? { ...item, quantity: newQuantity, total: newQuantity * item.unitPrice }
        : item
    ));
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
    setPaidAmount('');
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.16; // IVA 16%
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const processSale = async () => {
    if (cart.length === 0) {
      toast.error('El carrito está vacío');
      return;
    }

    const { total } = calculateTotals();
    const paid = parseFloat(paidAmount) || 0;

    if (paymentMethod === 'CASH' && paid < total) {
      toast.error('El monto pagado es insuficiente');
      return;
    }

    setProcessingPayment(true);

    try {
      const response = await api.post('/pos/sales', {
        items: cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discount: item.discount,
        })),
        paymentMethod,
        paidAmount: paymentMethod === 'CASH' ? paid : total,
      });

      toast.success('¡Venta registrada exitosamente!');
      clearCart();
      
      // Opcional: Imprimir ticket
      console.log('Venta:', response.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al procesar la venta');
    } finally {
      setProcessingPayment(false);
    }
  };

  const { subtotal, tax, total } = calculateTotals();
  const change = paymentMethod === 'CASH' ? Math.max(0, (parseFloat(paidAmount) || 0) - total) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Punto de Venta (POS)</h1>
          <p className="text-gray-600 mt-1">Gestiona ventas rápidas y eficientemente</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Sesión activa</p>
          <p className="text-lg font-bold text-primary-600">{new Date().toLocaleDateString('es-MX')}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          icon={<ShoppingCart className="w-5 h-5" />}
          title="Total en Carrito"
          value={cart.length}
          change={0}
          color="primary"
        />
        <StatsCard
          icon={<DollarSign className="w-5 h-5" />}
          title="Total a Pagar"
          value={`$${calculateTotals().total.toLocaleString('es-MX', { maximumFractionDigits: 2 })}`}
          change={0}
          color="success"
        />
        <StatsCard
          icon={<Check className="w-5 h-5" />}
          title="Productos Disponibles"
          value={products.length}
          change={0}
          color="warning"
        />
      </div>

      {/* Main POS Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-350px)]">
        {/* Products Section */}
        <div className="lg:col-span-2 flex flex-col card overflow-hidden">
          {/* Search Bar */}
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-purple-50">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="🔍 Buscar producto por nombre, SKU o código..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm placeholder-gray-400"
                autoFocus
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            {products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-max">
                {products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => addToCart(product)}
                    className="group relative bg-white rounded-xl border border-gray-200 p-4 hover:shadow-xl hover:border-primary-300 transition-all transform hover:-translate-y-1 overflow-hidden"
                  >
                    {/* Stock Badge */}
                    <div className={`absolute top-2 right-2 text-xs font-bold px-2 py-1 rounded-full ${
                      product.currentStock > 10
                        ? 'bg-success-100 text-success-700'
                        : product.currentStock > 0
                        ? 'bg-warning-100 text-warning-700'
                        : 'bg-danger-100 text-danger-700'
                    }`}>
                      {product.currentStock}
                    </div>

                    {/* Product Image */}
                    <div className="aspect-square bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <Barcode className="w-12 h-12 text-indigo-400 group-hover:scale-110 transition-transform" />
                      )}
                    </div>

                    {/* Product Info */}
                    <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-3">SKU: {product.sku}</p>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        ${product.salePrice.toLocaleString()}
                      </span>
                      <Plus className="w-4 h-4 text-primary-600 group-hover:scale-125 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full">
                <Search className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg font-medium">No se encontraron productos</p>
                <p className="text-sm text-gray-400">Intenta con una búsqueda diferente</p>
              </div>
            )}
          </div>
        </div>

        {/* Cart Section */}
        <div className="flex flex-col card overflow-hidden bg-gradient-to-b from-white to-gray-50">
          {/* Cart Header */}
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-6 h-6" />
                <div>
                  <h2 className="text-lg font-bold">Carrito</h2>
                  <p className="text-sm text-indigo-100">{cart.length} {cart.length === 1 ? 'producto' : 'productos'} en carrito</p>
                </div>
              </div>
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  title="Limpiar carrito"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length > 0 ? (
              <div className="space-y-3">
                {cart.map((item, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.name}</h3>
                        <p className="text-xs text-gray-600">${item.unitPrice.toLocaleString()} c/u</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-danger-600 hover:bg-danger-50 p-1 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-bold text-primary-600 text-sm">
                        ${item.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full">
                <ShoppingCart className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-500 font-medium">Carrito vacío</p>
                <p className="text-xs text-gray-400 mt-1">Agrega productos para comenzar</p>
              </div>
            )}
          </div>

        {/* Totals & Payment */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4 bg-white">
            {/* Totals */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm text-gray-700">
                <span className="font-medium">Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-700">
                <span className="font-medium">IVA (16%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-indigo-200">
                <span>Total:</span>
                <span className="text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Método de Pago</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { method: 'CASH', icon: Banknote, label: 'Efectivo' },
                  { method: 'CARD', icon: CreditCard, label: 'Tarjeta' },
                  { method: 'TRANSFER', icon: DollarSign, label: 'Transferencia' },
                ].map(({ method, icon: Icon, label }) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method as any)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      paymentMethod === method
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-1 ${
                      paymentMethod === method ? 'text-primary-600' : 'text-gray-400'
                    }`} />
                    <span className={`text-xs font-semibold block ${
                      paymentMethod === method ? 'text-primary-600' : 'text-gray-600'
                    }`}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Cash Payment */}
            {paymentMethod === 'CASH' && (
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Monto Recibido</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="number"
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    step="0.01"
                  />
                </div>
                {change > 0 && (
                  <p className="mt-2 text-sm bg-success-50 p-2 rounded-lg">
                    <span className="text-gray-700">Cambio: </span>
                    <span className="font-bold text-success-600">${change.toFixed(2)}</span>
                  </p>
                )}
              </div>
            )}

            {/* Process Button */}
            <button
              onClick={processSale}
              disabled={processingPayment || cart.length === 0}
              className="btn btn-primary w-full text-lg py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {processingPayment ? (
                <>
                  <span className="spinner w-4 h-4"></span>
                  Procesando...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  Cobrar ${total.toFixed(2)}
                </>
              )}
            </button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
