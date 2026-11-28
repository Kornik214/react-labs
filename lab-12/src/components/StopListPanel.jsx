import { stopListOptions } from '../data/menu.js'
import { useStopList } from '../model/stopListContext.js'

/**
 * Панель «Стоп-лист»: відмітка для кожного напою, молока й сиропу. Відмічене
 * закінчилося, і його не можна додати до нового замовлення.
 *
 * Показує стоп-лист і перемикає його значення через контекст.
 */
export default function StopListPanel() {
  const { stopped, toggle } = useStopList()

  return (
    <fieldset className="stop-list">
      <legend>Стоп-лист</legend>
      {stopListOptions.map(({ legend, names }) => (
        <fieldset key={legend} className="choice">
          <legend>{legend}</legend>
          {names.map((name) => (
            <label key={name}>
              <input
                type="checkbox"
                checked={stopped.includes(name)}
                onChange={() => toggle(name)}
              />
              {name}
            </label>
          ))}
        </fieldset>
      ))}
    </fieldset>
  )
}
