import { useState } from 'react';
import { ZodSchema } from 'zod';

/**
 * Hook para manejar validación de formularios con Zod
 * 
 * Uso:
 *   const { errors, validate, clearErrors } = useFormValidation(CreateLeadSchema);
 *   
 *   const handleSubmit = async (formData) => {
 *     if (!validate(formData)) return;
 *     // procesar formulario
 *   };
 */

export function useFormValidation<T>(schema: ZodSchema) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: unknown): data is T => {
    try {
      schema.parse(data);
      setErrors({});
      return true;
    } catch (error: any) {
      const newErrors: Record<string, string> = {};
      
      if (error.errors && Array.isArray(error.errors)) {
        error.errors.forEach((err: any) => {
          const path = err.path.join('.');
          newErrors[path] = err.message;
        });
      }
      
      setErrors(newErrors);
      return false;
    }
  };

  const clearErrors = () => setErrors({});

  const getFieldError = (fieldName: string): string | undefined => {
    return errors[fieldName];
  };

  return { errors, validate, clearErrors, getFieldError };
}
