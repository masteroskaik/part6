const App = ({ store }) => {
  const { good, ok, bad } = store.getState()
  const total = good + ok + bad
  const average = total === 0 ? 0 : (good - bad) / total
  const positive = total === 0 ? 0 : (good / total) * 100

  return (
    <div>
      <h2>give feedback</h2>
      <button onClick={() => store.dispatch({ type: 'GOOD' })}>good</button>
      <button onClick={() => store.dispatch({ type: 'OK' })}>ok</button>
      <button onClick={() => store.dispatch({ type: 'BAD' })}>bad</button>
      <button onClick={() => store.dispatch({ type: 'ZERO' })}>reset all</button>
      <h2>statistics</h2>
      {total === 0 ? <p>No feedback given</p> :
        <table><tbody>
          <tr><td>good</td><td>{good}</td></tr>
          <tr><td>ok</td><td>{ok}</td></tr>
          <tr><td>bad</td><td>{bad}</td></tr>
          <tr><td>total</td><td>{total}</td></tr>
          <tr><td>average</td><td>{average.toFixed(1)}</td></tr>
          <tr><td>positive</td><td>{positive.toFixed(1)} %</td></tr>
        </tbody></table>
      }
    </div>
  )
}

export default App