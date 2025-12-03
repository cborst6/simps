// Re-export commonly used Prisma types
export type {
  User,
  UserRole,
  Brand,
  Collection,
  Product,
  Account,
  Store,
  FloorSlot,
  SlotType,
  Presentation,
  PurchaseOrder,
  OrderStatus
} from '@prisma/client'

// Custom types for API responses
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Presentation types
export interface PresentationSlideData {
  id: string
  collectionId: string
  collection: {
    id: string
    name: string
    sku: string
    brandId: string
    heroImageUrl: string | null
    brand: {
      name: string
    }
  }
  products: Array<{
    id: string
    productId: string
    gridPosition: number
    product: {
      id: string
      name: string
      sku: string
      imageUrl: string | null
      width: number | null
      depth: number | null
      height: number | null
      cost: number
    }
  }>
}

// Floor tracking types
export interface SlotProductWithDetails {
  id: string
  productId: string
  retailPrice: number | null
  margin: number | null
  isMainPiece: boolean
  product: {
    id: string
    name: string
    sku: string
    imageUrl: string | null
    cost: number
  }
  velocityData: Array<{
    periodDays: number
    unitsSold: number
    recordDate: Date
  }>
}

// Purchase Order types
export interface CartItem {
  productId: string
  quantity: number
  unitPrice: number
}
