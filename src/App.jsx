import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Dashbord from './components/Dashbord'
import ListGrop from './components/ListGroup'
import Form from './components/Form'
import { useContext } from 'react'
import TransactionContext from './context/TransactionContext'

const App = () => {

  const {showForm} = useContext(TransactionContext)


  const[theme,setTheme]=useState(false)


  const changeTheme = () => {
    setTheme(!theme)
  }


  return(
    <>
      <Navbar theme={theme} changeTheme={changeTheme} />
      <div className={theme ? "min-h-screen p-8 bg-gray-800 text-gray-300" : "min-h-screen p-8"}>
       {
        showForm && <Form />
       }
       <Dashbord />
       <ListGrop />
       <button onClick={() =>changeTheme()} className='bg-gray-600 px-2 py-1 text-white text-sm font-bold hover:bg-red-700 rounded-md cursor-pointer '>changeTheme</button>
      </div>
    </>
  )
}

export default App