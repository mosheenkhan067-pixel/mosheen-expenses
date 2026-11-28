import React, { useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const Navbar = ({ theme, changeTheme}) => {

    const{showForm , dispatch} = useContext(TransactionContext)

    return(

        <nav className={theme ? "bg-purple flex items-center justify-between py-4 text-xl px-8" : "bg-purple-800 flex items-center justify-between py-4 text-xl px-8"}>
            <h1 className='font-bold text-white text-xl'>EXPENSE-MANAGER</h1>
            {
              !showForm && <button onClick={() => dispatch({type:"HANDLE_FORM"})} className='bg-white p-1 rounded-md text-sm text-black font-bold cursor-pointer px-2'>Add Transaction</button>
            }
        
        </nav>
    )
}

export default Navbar