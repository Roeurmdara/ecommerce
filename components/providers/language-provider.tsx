"use client"

import type * as React from "react"
import { createContext, useContext, useEffect, useState } from "react"

export type Language = "en" | "es" | "fr" | "de" | "ar"

type LanguageProviderProps = {
  children: React.ReactNode
  defaultLanguage?: Language
  storageKey?: string
}

type LanguageProviderState = {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
}

const LanguageProviderContext = createContext<LanguageProviderState | undefined>(undefined)

export function LanguageProvider({
  children,
  defaultLanguage = "en",
  storageKey = "shophub-language",
  ...props
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(defaultLanguage)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem(storageKey) as Language | null
    if (stored) {
      setLanguage(stored)
    }
  }, [storageKey])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem(storageKey, language)
    document.documentElement.lang = language
    // Set direction for RTL languages
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
  }, [language, storageKey, mounted])

  const t = (key: string): string => {
    const translations = getTranslations(language)
    return translations[key] || key
  }

  const value = {
    language,
    setLanguage,
    t,
  }

  return (
    <LanguageProviderContext.Provider {...props} value={value}>
      {children}
    </LanguageProviderContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageProviderContext)

  if (context === undefined) throw new Error("useLanguage must be used within a LanguageProvider")

  return context
}

// Translation helper
function getTranslations(language: Language): Record<string, string> {
  const translations: Record<Language, Record<string, string>> = {
    en: {
      home: "Home",
      products: "Products",
      cart: "Cart",
      checkout: "Checkout",
      search: "Search products...",
      addToCart: "Add to Cart",
      viewCart: "View Cart",
      total: "Total",
      subtotal: "Subtotal",
      shipping: "Shipping",
      tax: "Tax",
      quantity: "Quantity",
      price: "Price",
      category: "Category",
      allCategories: "All Categories",
      sortBy: "Sort By",
      priceRange: "Price Range",
      filters: "Filters",
      clearFilters: "Clear Filters",
      noProducts: "No products found",
      loading: "Loading...",
      error: "Error loading products",
      productDetails: "Product Details",
      reviews: "Reviews",
      specifications: "Specifications",
      description: "Description",
      relatedProducts: "Related Products",
      proceedToCheckout: "Proceed to Checkout",
      continueShopping: "Continue Shopping",
      emptyCart: "Your cart is empty",
      shippingInfo: "Shipping Information",
      paymentInfo: "Payment Information",
      placeOrder: "Place Order",
      orderSuccess: "Order placed successfully!",
      thankYou: "Thank you for your purchase",
      featured: "Featured Products",
      newArrivals: "New Arrivals",
      bestSellers: "Best Sellers",
    },
    es: {
      home: "Inicio",
      products: "Productos",
      cart: "Carrito",
      checkout: "Pagar",
      search: "Buscar productos...",
      addToCart: "Añadir al Carrito",
      viewCart: "Ver Carrito",
      total: "Total",
      subtotal: "Subtotal",
      shipping: "Envío",
      tax: "Impuesto",
      quantity: "Cantidad",
      price: "Precio",
      category: "Categoría",
      allCategories: "Todas las Categorías",
      sortBy: "Ordenar Por",
      priceRange: "Rango de Precio",
      filters: "Filtros",
      clearFilters: "Limpiar Filtros",
      noProducts: "No se encontraron productos",
      loading: "Cargando...",
      error: "Error al cargar productos",
      productDetails: "Detalles del Producto",
      reviews: "Reseñas",
      specifications: "Especificaciones",
      description: "Descripción",
      relatedProducts: "Productos Relacionados",
      proceedToCheckout: "Proceder al Pago",
      continueShopping: "Continuar Comprando",
      emptyCart: "Tu carrito está vacío",
      shippingInfo: "Información de Envío",
      paymentInfo: "Información de Pago",
      placeOrder: "Realizar Pedido",
      orderSuccess: "¡Pedido realizado con éxito!",
      thankYou: "Gracias por tu compra",
      featured: "Productos Destacados",
      newArrivals: "Nuevos Productos",
      bestSellers: "Más Vendidos",
    },
    fr: {
      home: "Accueil",
      products: "Produits",
      cart: "Panier",
      checkout: "Commander",
      search: "Rechercher des produits...",
      addToCart: "Ajouter au Panier",
      viewCart: "Voir le Panier",
      total: "Total",
      subtotal: "Sous-total",
      shipping: "Livraison",
      tax: "Taxe",
      quantity: "Quantité",
      price: "Prix",
      category: "Catégorie",
      allCategories: "Toutes les Catégories",
      sortBy: "Trier Par",
      priceRange: "Gamme de Prix",
      filters: "Filtres",
      clearFilters: "Effacer les Filtres",
      noProducts: "Aucun produit trouvé",
      loading: "Chargement...",
      error: "Erreur de chargement des produits",
      productDetails: "Détails du Produit",
      reviews: "Avis",
      specifications: "Spécifications",
      description: "Description",
      relatedProducts: "Produits Connexes",
      proceedToCheckout: "Passer à la Caisse",
      continueShopping: "Continuer les Achats",
      emptyCart: "Votre panier est vide",
      shippingInfo: "Informations de Livraison",
      paymentInfo: "Informations de Paiement",
      placeOrder: "Passer la Commande",
      orderSuccess: "Commande passée avec succès!",
      thankYou: "Merci pour votre achat",
      featured: "Produits en Vedette",
      newArrivals: "Nouveautés",
      bestSellers: "Meilleures Ventes",
    },
    de: {
      home: "Startseite",
      products: "Produkte",
      cart: "Warenkorb",
      checkout: "Kasse",
      search: "Produkte suchen...",
      addToCart: "In den Warenkorb",
      viewCart: "Warenkorb Ansehen",
      total: "Gesamt",
      subtotal: "Zwischensumme",
      shipping: "Versand",
      tax: "Steuer",
      quantity: "Menge",
      price: "Preis",
      category: "Kategorie",
      allCategories: "Alle Kategorien",
      sortBy: "Sortieren Nach",
      priceRange: "Preisspanne",
      filters: "Filter",
      clearFilters: "Filter Löschen",
      noProducts: "Keine Produkte gefunden",
      loading: "Laden...",
      error: "Fehler beim Laden der Produkte",
      productDetails: "Produktdetails",
      reviews: "Bewertungen",
      specifications: "Spezifikationen",
      description: "Beschreibung",
      relatedProducts: "Ähnliche Produkte",
      proceedToCheckout: "Zur Kasse Gehen",
      continueShopping: "Weiter Einkaufen",
      emptyCart: "Ihr Warenkorb ist leer",
      shippingInfo: "Versandinformationen",
      paymentInfo: "Zahlungsinformationen",
      placeOrder: "Bestellung Aufgeben",
      orderSuccess: "Bestellung erfolgreich aufgegeben!",
      thankYou: "Vielen Dank für Ihren Einkauf",
      featured: "Empfohlene Produkte",
      newArrivals: "Neuankömmlinge",
      bestSellers: "Bestseller",
    },
    ar: {
      home: "الرئيسية",
      products: "المنتجات",
      cart: "السلة",
      checkout: "الدفع",
      search: "البحث عن المنتجات...",
      addToCart: "أضف إلى السلة",
      viewCart: "عرض السلة",
      total: "المجموع",
      subtotal: "المجموع الفرعي",
      shipping: "الشحن",
      tax: "الضريبة",
      quantity: "الكمية",
      price: "السعر",
      category: "الفئة",
      allCategories: "جميع الفئات",
      sortBy: "ترتيب حسب",
      priceRange: "نطاق السعر",
      filters: "الفلاتر",
      clearFilters: "مسح الفلاتر",
      noProducts: "لم يتم العثور على منتجات",
      loading: "جاري التحميل...",
      error: "خطأ في تحميل المنتجات",
      productDetails: "تفاصيل المنتج",
      reviews: "التقييمات",
      specifications: "المواصفات",
      description: "الوصف",
      relatedProducts: "منتجات ذات صلة",
      proceedToCheckout: "المتابعة للدفع",
      continueShopping: "متابعة التسوق",
      emptyCart: "سلتك فارغة",
      shippingInfo: "معلومات الشحن",
      paymentInfo: "معلومات الدفع",
      placeOrder: "تقديم الطلب",
      orderSuccess: "تم تقديم الطلب بنجاح!",
      thankYou: "شكراً لك على الشراء",
      featured: "منتجات مميزة",
      newArrivals: "وصل حديثاً",
      bestSellers: "الأكثر مبيعاً",
    },
  }

  return translations[language] || translations.en
}
