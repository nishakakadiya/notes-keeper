import React from 'react'
import Notes from './components/Notes'
import Header from './components/Header'
import Footer from './components/Footer'
const onDelete = (id) => {
  console.log(id + "taskdeleted")
}
const App = () => {
  return (
    <div className="container">
      <Header />
      <Notes onDelete= {onDelete} />
      <Footer />
    </div>
  )
}

export default App
