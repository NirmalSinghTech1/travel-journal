// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Entry from './components/Entry'
import data from './data.js'

function App() {
  const entries = data.map( item => {
    return (
      <Entry 
        key={item.id}
        {...item} 
      />
    )
  })

  return (
    <div className='main-container'>
      <Header />
      <main>
        {entries}
      </main>
    </div>
  )
}

export default App
