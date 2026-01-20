'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/components/cart/CartContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const formSchema = z.object({
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  celular: z.string().min(8, 'Número de celular inválido'),
  rtn: z.string().optional(),
  formaPago: z.enum(['efectivo', 'transferencia', 'mi-pos', 'compra-click']),
  direccion: z.string().min(10, 'La dirección debe tener al menos 10 caracteres'),
  detallarISV: z.boolean(),
  marca: z.string().min(1, 'Selecciona la marca del vehículo'),
  modelo: z.string().min(1, 'Ingresa el modelo del vehículo'),
  ano: z.string().min(4, 'Ingresa el año del vehículo'),
  opcion: z.enum(['repuesto', 'servicio', 'ambos']),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
});

type FormData = z.infer<typeof formSchema>;

export default function CotizacionPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      detallarISV: false,
      formaPago: 'efectivo',
      opcion: 'repuesto',
    },
  });

  const formaPago = watch('formaPago');
  const opcion = watch('opcion');
  const detallarISV = watch('detallarISV');

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/cotizacion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          productos: items.map((item) => ({
            nombre: item.product.name,
            cantidad: item.quantity,
            precio: item.product.price,
          })),
          total: getTotalPrice(),
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        clearCart();
        setTimeout(() => {
          router.push('/');
        }, 3000);
      } else {
        alert('Error al enviar la cotización. Por favor, intenta nuevamente.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al enviar la cotización. Por favor, intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-HN', {
      style: 'currency',
      currency: 'HNL',
      minimumFractionDigits: 2,
    }).format(price);
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-blessing-gray-50 py-16">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl border-blessing-gray-200">
            <CardContent className="p-12 text-center">
              <div className="mb-6 text-6xl">✅</div>
              <h2 className="mb-4 text-3xl font-black text-blessing-gray-900">
                ¡Cotización Enviada!
              </h2>
              <p className="mb-6 text-lg text-blessing-gray-600">
                Tu solicitud de cotización ha sido enviada exitosamente. Nos pondremos en contacto contigo pronto.
              </p>
              <Button asChild>
                <a href="/">Volver al Inicio</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blessing-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-black text-blessing-gray-900">
            Solicitar <span className="text-blessing-red-600">Cotización</span>
          </h1>
          <p className="text-blessing-gray-600">
            Completa el formulario y nos pondremos en contacto contigo
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Formulario */}
          <div className="lg:col-span-2">
            <Card className="border-blessing-gray-200">
              <CardHeader>
                <CardTitle>Información de Contacto</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="nombre">Nombre *</Label>
                      <Input
                        id="nombre"
                        {...register('nombre')}
                        className={errors.nombre ? 'border-blessing-red-600' : ''}
                      />
                      {errors.nombre && (
                        <p className="mt-1 text-sm text-blessing-red-600">
                          {errors.nombre.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register('email')}
                        className={errors.email ? 'border-blessing-red-600' : ''}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-blessing-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="celular">Celular *</Label>
                      <Input
                        id="celular"
                        {...register('celular')}
                        className={errors.celular ? 'border-blessing-red-600' : ''}
                      />
                      {errors.celular && (
                        <p className="mt-1 text-sm text-blessing-red-600">
                          {errors.celular.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="rtn">RTN (Opcional)</Label>
                      <Input
                        id="rtn"
                        {...register('rtn')}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="formaPago">Forma de Pago *</Label>
                    <Select value={formaPago} onValueChange={(value) => setValue('formaPago', value as any)}>
                      <SelectTrigger id="formaPago">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="efectivo">Efectivo</SelectItem>
                        <SelectItem value="transferencia">Transferencia</SelectItem>
                        <SelectItem value="mi-pos">Mi Pos</SelectItem>
                        <SelectItem value="compra-click">Compra Click</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="direccion">Dirección *</Label>
                    <Textarea
                      id="direccion"
                      {...register('direccion')}
                      className={errors.direccion ? 'border-blessing-red-600' : ''}
                      rows={3}
                    />
                    {errors.direccion && (
                      <p className="mt-1 text-sm text-blessing-red-600">
                        {errors.direccion.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="detallarISV"
                      {...register('detallarISV')}
                      className="h-4 w-4 rounded border-blessing-gray-300 text-blessing-red-600"
                    />
                    <Label htmlFor="detallarISV" className="cursor-pointer">
                      Detallar I.S.V. en la cotización
                    </Label>
                  </div>

                  <div className="border-t border-blessing-gray-200 pt-6">
                    <h3 className="mb-4 text-xl font-bold text-blessing-gray-900">
                      Información del Vehículo
                    </h3>

                    <div className="grid gap-6 md:grid-cols-3">
                      <div>
                        <Label htmlFor="marca">Marca *</Label>
                        <Input
                          id="marca"
                          {...register('marca')}
                          placeholder="Ej: Toyota"
                          className={errors.marca ? 'border-blessing-red-600' : ''}
                        />
                        {errors.marca && (
                          <p className="mt-1 text-sm text-blessing-red-600">
                            {errors.marca.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="modelo">Modelo *</Label>
                        <Input
                          id="modelo"
                          {...register('modelo')}
                          placeholder="Ej: Corolla"
                          className={errors.modelo ? 'border-blessing-red-600' : ''}
                        />
                        {errors.modelo && (
                          <p className="mt-1 text-sm text-blessing-red-600">
                            {errors.modelo.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="ano">Año *</Label>
                        <Input
                          id="ano"
                          {...register('ano')}
                          placeholder="Ej: 2020"
                          className={errors.ano ? 'border-blessing-red-600' : ''}
                        />
                        {errors.ano && (
                          <p className="mt-1 text-sm text-blessing-red-600">
                            {errors.ano.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Opción *</Label>
                    <div className="mt-2 space-y-2">
                      {[
                        { value: 'repuesto', label: 'Repuesto' },
                        { value: 'servicio', label: 'Servicio' },
                        { value: 'ambos', label: 'Ambos' },
                      ].map((option) => (
                        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value={option.value}
                            checked={opcion === option.value}
                            onChange={(e) => setValue('opcion', e.target.value as any)}
                            className="h-4 w-4 text-blessing-red-600"
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="descripcion">Descripción *</Label>
                    <Textarea
                      id="descripcion"
                      {...register('descripcion')}
                      className={errors.descripcion ? 'border-blessing-red-600' : ''}
                      rows={5}
                      placeholder="Describe qué necesitas..."
                    />
                    {errors.descripcion && (
                      <p className="mt-1 text-sm text-blessing-red-600">
                        {errors.descripcion.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar Cotización'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Resumen del Carrito */}
          <div className="lg:col-span-1">
            <Card className="border-blessing-gray-200 sticky top-4">
              <CardHeader>
                <CardTitle>Resumen</CardTitle>
              </CardHeader>
              <CardContent>
                {items.length === 0 ? (
                  <p className="text-blessing-gray-600">
                    No hay productos en el carrito
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.product.id} className="flex justify-between text-sm">
                          <span className="text-blessing-gray-700">
                            {item.product.name} x {item.quantity}
                          </span>
                          <span className="font-semibold">
                            {formatPrice(
                              (item.product.onSale && item.product.discount
                                ? item.product.price * (1 - item.product.discount / 100)
                                : item.product.price) * item.quantity
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-blessing-gray-200 pt-4">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total:</span>
                        <span className="text-blessing-red-600">
                          {formatPrice(getTotalPrice())}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
