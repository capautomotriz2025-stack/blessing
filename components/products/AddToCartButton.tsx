'use client';

import { Product } from '@/types/product';
import { Button, ButtonProps } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';

interface AddToCartButtonProps extends Omit<ButtonProps, 'onClick'> {
  product: Product;
}

export function AddToCartButton({ product, className, ...props }: AddToCartButtonProps) {
  const { addItem, setIsOpen } = useCart();

  const handleClick = () => {
    addItem(product, 1);
    setIsOpen(true);
  };

  return (
    <Button
      onClick={handleClick}
      disabled={product.stock === 0}
      className={className}
      {...props}
    >
      <ShoppingCart className="mr-2 h-5 w-5" />
      Agregar al Carrito
    </Button>
  );
}
