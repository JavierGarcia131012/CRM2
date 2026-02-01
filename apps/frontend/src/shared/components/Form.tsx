import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'password' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'time' | 'tel';
  required?: boolean;
  placeholder?: string;
  value?: string | number | boolean;
  error?: string;
  helperText?: string;
  options?: { value: string | number; label: string }[];
  rows?: number;
  maxLength?: number;
  pattern?: string;
  disabled?: boolean;
}

interface FormProps {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void;
  submitButtonLabel?: string;
  cancelButtonLabel?: string;
  onCancel?: () => void;
  loading?: boolean;
  layout?: 'vertical' | 'horizontal' | 'grid';
  columns?: 1 | 2 | 3;
}

export const Form: React.FC<FormProps> = ({
  fields,
  onSubmit,
  submitButtonLabel = 'Enviar',
  cancelButtonLabel = 'Cancelar',
  onCancel,
  loading = false,
  layout = 'vertical',
  columns = 2,
}) => {
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    fields.forEach((field) => {
      initial[field.name] = field.value ?? '';
    });
    return initial;
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (field: FormField, value: any): string | null => {
    if (field.required && !value) {
      return `${field.label} es requerido`;
    }

    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Email inválido';
      }
    }

    if (field.type === 'tel' && value) {
      const telRegex = /^[\d\s\-\+\(\)]+$/;
      if (!telRegex.test(value)) {
        return 'Teléfono inválido';
      }
    }

    if (field.pattern && value) {
      const regex = new RegExp(field.pattern);
      if (!regex.test(value)) {
        return `${field.label} no tiene el formato correcto`;
      }
    }

    return null;
  };

  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    const field = fields.find((f) => f.name === name);
    if (field) {
      const error = validateField(field, value);
      setErrors((prev) => ({
        ...prev,
        [name]: error || '',
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const error = validateField(field, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  const containerClass =
    layout === 'grid'
      ? `grid grid-cols-${columns} gap-6`
      : layout === 'horizontal'
      ? 'flex flex-wrap gap-4'
      : 'space-y-4';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className={containerClass}>
        {fields.map((field) => (
          <FormField
            key={field.name}
            field={field}
            value={formData[field.name]}
            error={errors[field.name]}
            onChange={(value) => handleChange(field.name, value)}
            disabled={loading || field.disabled}
          />
        ))}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
          >
            {cancelButtonLabel}
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Procesando...
            </>
          ) : (
            submitButtonLabel
          )}
        </button>
      </div>
    </form>
  );
};

interface FormFieldProps {
  field: FormField;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  disabled?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({ field, value, error, onChange, disabled }) => {
  return (
    <div className="space-y-2">
      {field.type !== 'checkbox' && (
        <label className="block text-sm font-medium text-gray-700">
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {field.type === 'select' ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500 ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">{field.placeholder || 'Seleccionar...'}</option>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={field.rows || 4}
          maxLength={field.maxLength}
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500 resize-none ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
          }`}
        />
      ) : field.type === 'checkbox' ? (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
            className="rounded border-gray-300 cursor-pointer"
          />
          <label className="text-sm font-medium text-gray-700 cursor-pointer">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        </div>
      ) : field.type === 'radio' ? (
        <div className="space-y-2">
          {field.options?.map((opt) => (
            <div key={opt.value} className="flex items-center gap-2">
              <input
                type="radio"
                id={`${field.name}-${opt.value}`}
                name={field.name}
                value={opt.value}
                checked={value === opt.value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                className="cursor-pointer"
              />
              <label htmlFor={`${field.name}-${opt.value}`} className="text-sm text-gray-700 cursor-pointer">
                {opt.label}
              </label>
            </div>
          ))}
        </div>
      ) : (
        <input
          type={field.type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          pattern={field.pattern}
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500 ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
          }`}
        />
      )}

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      {field.helperText && !error && (
        <p className="text-sm text-gray-500">{field.helperText}</p>
      )}
    </div>
  );
};
