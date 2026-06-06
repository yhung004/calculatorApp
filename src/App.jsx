
import { useState } from 'react'
import './App.css'

const BUTTONS = [
  ['CE', 'ST', '%', '^'],
  ['7', '8', '9', '/'],
  ['4', '5', '6', '*'],
  ['1', '2', '3', '-'],
  ['0', '.', '=', '+'],
]

const sanitizeExpression = (expression) => expression.replace(/\^/g, '**')

const CalculatorButton = ({ label, onPress, variant = 'number' }) => {
  return (
    <button
      type="button"
      className={`calc-btn calc-btn-${variant}`}
      onClick={() => onPress(label)}
    >
      {label}
    </button>
  )
}

const App = () => {
  const [expression, setExpression] = useState('')
  const [answer, setAnswer] = useState('0')
  const [error, setError] = useState('')

  const appendValue = (value) => {
    setError('')
    setExpression((prev) => `${prev}${value}`)
  }

  const clearAll = () => {
    setExpression('')
    setAnswer('0')
    setError('')
  }

  const backspace = () => {
    setError('')
    setExpression((prev) => prev.slice(0, -1))
  }

  const useStoredAnswer = () => {
    setError('')
    setExpression((prev) => `${prev}${answer}`)
  }

  const evaluate = () => {
    if (!expression.trim()) {
      return
    }

    try {
      const parsed = sanitizeExpression(expression)
      const result = Function(`"use strict"; return (${parsed})`)()

      if (!Number.isFinite(result)) {
        throw new Error('Invalid math result')
      }

      const formatted = Number(result.toFixed(10)).toString()
      setAnswer(formatted)
      setExpression(formatted)
      setError('')
    } catch {
      setError('Invalid expression')
    }
  }

  const handlePress = (label) => {
    if (label === '=') {
      evaluate()
      return
    }

    if (label === 'CE') {
      clearAll()
      return
    }

    if (label === 'ST') {
      useStoredAnswer()
      return
    }

    if (label === '%') {
      appendValue('/100')
      return
    }

    appendValue(label)
  }

  const getVariant = (label) => {
    if (label === '=') return 'equals'
    if (label === 'CE') return 'danger'
    if (label === 'ST') return 'accent'
    if (['+', '-', '*', '/', '^', '%'].includes(label)) return 'operator'
    return 'number'
  }

  return (
    <main className="calc-page">
      <section className="calc-shell">
        <header className="calc-header">
          <p className="calc-kicker">YHUNG LABS</p>
          <h1>Calculator</h1>
          <p className="calc-subtitle">Fast math with stored answer recall.</p>
        </header>

        <div className="calc-screen-wrap">
          <input
            className="calc-input"
            type="text"
            value={expression || '0'}
            readOnly
            aria-label="Expression"
          />
          <div className="calc-meta-row">
            <div className="calc-answer" aria-live="polite">
              ANS: {answer}
            </div>
            <button type="button" className="calc-mini-btn" onClick={backspace}>
              DEL
            </button>
          </div>
          {error ? <p className="calc-error">{error}</p> : null}
        </div>

        <div className="calc-grid">
          {BUTTONS.flat().map((label) => (
            <CalculatorButton
              key={label}
              label={label}
              onPress={handlePress}
              variant={getVariant(label)}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
