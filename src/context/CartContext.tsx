import React, { createContext, useContext, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { CartItem, Product } from '../types';

interface DirectCodItem {
  product: Product;
  flavor: string;
  size: string;
  price: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  wishlistIds: string[];
  isDrawerOpen: boolean;
  isCodModalOpen: boolean;
  directCodItem: DirectCodItem | null;
  subtotal: number;
  shippingFee: number;
  total: number;
  freeShippingProgress: number;
  remainingForFreeShipping: number;
  totalItems: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  openCodModal: (directItem?: DirectCodItem) => void;
  closeCodModal: () => void;
  addToCart: (product: Product, flavor?: string, size?: string, price?: number, quantity?: number) => void;
  updateQuantity: (productId: string, flavor: string, size: string, delta: number) => void;
  removeItem: (productId: string, flavor: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = 'proteinstore_maroc_cart_v1';
const WISHLIST_STORAGE_KEY = 'proteinstore_maroc_wishlist_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCodModalOpen, setIsCodModalOpen] = useState(false);
  const [directCodItem, setDirectCodItem] = useState<DirectCodItem | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsedWish = JSON.parse(savedWishlist);
        if (Array.isArray(parsedWish)) setWishlistIds(parsedWish);
      }
    } catch {
      // Ignore storage parsing errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds, hydrated]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const freeShippingThreshold = SITE_CONFIG.freeShippingThreshold;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : SITE_CONFIG.standardShippingFee;
  const total = subtotal + shippingFee;

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const openCodModal = (directItem?: DirectCodItem) => {
    setDirectCodItem(directItem ?? null);
    setIsDrawerOpen(false);
    setIsCodModalOpen(true);
  };

  const closeCodModal = () => {
    setIsCodModalOpen(false);
    setDirectCodItem(null);
  };

  const addToCart = (
    product: Product,
    flavor?: string,
    size?: string,
    price?: number,
    quantity = 1
  ) => {
    const selectedFlavor = flavor || product.flavors[0] || 'Standard';
    const selectedSize = size || product.defaultSize;
    const selectedPrice = price ?? product.price;

    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.flavor === selectedFlavor && i.size === selectedSize
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.shortName,
          brand: product.brand,
          image: product.image,
          flavor: selectedFlavor,
          size: selectedSize,
          price: selectedPrice,
          quantity,
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId: string, flavor: string, size: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.flavor === flavor && item.size === size) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string, flavor: string, size: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.flavor === flavor && item.size === size)
      )
    );
  };

  const clearCart = () => setItems([]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  return (
    <CartContext.Provider
      value={{
        items,
        wishlistIds,
        isDrawerOpen,
        isCodModalOpen,
        directCodItem,
        subtotal,
        shippingFee,
        total,
        freeShippingProgress,
        remainingForFreeShipping,
        totalItems,
        openDrawer,
        closeDrawer,
        openCodModal,
        closeCodModal,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
