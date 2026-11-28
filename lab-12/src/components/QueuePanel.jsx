import { useState } from 'react'
import HistoryButtons from './HistoryButtons.jsx'
import OrderBoard from './OrderBoard.jsx'
import OrderDetails from './OrderDetails.jsx'

/**
 * Частина сторінки з чергою: кнопки історії, «Деталі замовлення» й дошка.
 * Зберігає id замовлення, відкритого в «Деталях».
 */
export default function QueuePanel() {
  const [openedId, setOpenedId] = useState(null)

  return (
    <main className="queue">
      <HistoryButtons />
      <OrderDetails orderId={openedId} onClose={() => setOpenedId(null)} />
      <OrderBoard onOpen={(order) => setOpenedId(order.id)} />
    </main>
  )
}
