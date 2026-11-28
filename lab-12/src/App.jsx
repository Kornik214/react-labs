import OrderComposer from './components/OrderComposer.jsx'
import QueuePanel from './components/QueuePanel.jsx'
import StopListPanel from './components/StopListPanel.jsx'
import QueueProvider from './model/QueueProvider.jsx'
import StopListProvider from './model/StopListProvider.jsx'

export default function App() {
  return (
    <QueueProvider>
      <StopListProvider>
        <div className="app">
          <header className="app-header">
            <h1>Черга замовлень</h1>
            <p className="lead">
              Нове замовлення приймають у формі, а далі воно йде колонками зліва
              направо.
            </p>
            <StopListPanel />
          </header>
          <div className="workspace">
            <OrderComposer />
            <QueuePanel />
          </div>
        </div>
      </StopListProvider>
    </QueueProvider>
  )
}
