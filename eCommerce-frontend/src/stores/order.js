import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const parsePrice = (price) => {
  if (typeof price === 'number') {
    return Number.isFinite(price) ? price : 0
  }

  if (typeof price === 'string') {
    const normalizedPrice = Number(price.replace(/[^\d.-]/g, ''))
    return Number.isFinite(normalizedPrice) ? normalizedPrice : 0
  }

  return 0
}

const calculateOrderTotal = (items) =>
  items.reduce((sum, item) => sum + parsePrice(item.Price) * Number(item.quantity ?? 0), 0)

export const useOrderStore = defineStore('order', () => {
  const items = ref([])
  const orderId = ref('')
  const totalPrice = ref(null)
  const payStatus = ref(0)
  const isSubmitted = ref(false)

  const hasItems = computed(() => items.value.length > 0)

  function setItems(nextItems) {
    items.value = nextItems.map((item) => ({ ...item }))
    orderId.value = ''
    totalPrice.value = calculateOrderTotal(items.value)
    payStatus.value = 0
    isSubmitted.value = false
  }

  function setOrderSummary(order) {
    orderId.value = order.orderId ?? ''
    const backendTotal = Number(order.price)
    totalPrice.value = Number.isFinite(backendTotal) ? backendTotal : totalPrice.value
    payStatus.value = order.payStatus ?? 0
    isSubmitted.value = true
  }

  function clearItems() {
    items.value = []
    orderId.value = ''
    totalPrice.value = null
    payStatus.value = 0
    isSubmitted.value = false
  }

  return {
    items,
    orderId,
    totalPrice,
    payStatus,
    isSubmitted,
    hasItems,
    setItems,
    setOrderSummary,
    clearItems,
  }
})
