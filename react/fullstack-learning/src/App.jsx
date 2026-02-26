const App = () => {

  let date = new Date()
  console.log(date)

  return (
    <div>
      <p>Hello world</p>
      <h1>{date.toLocaleTimeString()}</h1>
    </div>
  )
}

export default App