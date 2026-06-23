'use client'

import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { Product } from '@/lib/products'

export type CartItem = {
  product: Product
  selectedSize: { label: string; weight: string; price: number }
  quantity: number
}

type CartState = {
  items: CartItem[]
  isOpen: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'REMOVE_ITEM'; productId: string; sizeLabel: string }
  | { type: 'UPDATE_QTY'; productId: string; sizeLabel: string; quantity: number }
  | { type: 'TOGGLE_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'LOAD'; items: CartItem[] }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.findIndex(
        (i) => i.product.id === action.item.product.id && i.selectedSize.label === action.item.selectedSize.label
      )
      if (existing >= 0) {
        const items = [...state.items]
        items[existing] = { ...items[existing], quantity: items[existing].quantity + action.item.quantity }
        return { ...state, items }
      }
      return { ...state, items: [...state.items, action.item] }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && i.selectedSize.label === action.sizeLabel)
        ),
      }
    case 'UPDATE_QTY': {
      const items = state.items.map((i) =>
        i.product.id === action.productId && i.selectedSize.label === action.sizeLabel
          ? { ...i, quantity: action.quantity }
          : i
      )
      return { ...state, items }
    }
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen }
    case 'CLOSE_CART':
      return { ...state, isOpen: false }
    case 'LOAD':
      return { ...state, items: action.items }
    default:
      return state
  }
}

const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
  cartTotal: number
  cartCount: number
} | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false })

  useEffect(() => {
    const saved = localStorage.getItem('lux-cart')
    if (saved) {
      try {
        dispatch({ type: 'LOAD', items: JSON.parse(saved) })
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('lux-cart', JSON.stringify(state.items))
  }, [state.items])

  const cartTotal = state.items.reduce((sum, i) => sum + i.selectedSize.price * i.quantity, 0)
  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0)

  return <CartContext.Provider value={{ state, dispatch, cartTotal, cartCount }}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
