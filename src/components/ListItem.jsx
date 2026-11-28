import React, { useContext } from 'react'
import TransactionContext from '../context/TransactionContext'

const ListItem = ({ transaction }) => {

    const {dispatch } = useContext(TransactionContext)

    return (
        <li className='my-2 relative shadow-xl boprder border-gray-200 p-4 rounded-md'>
            <p className='text-gray-400 my-2'>id: {transaction.id} </p>
            <h1 className='text-4xl font-bold my-2'> {transaction.amount}  </h1>
            <h2 className='text-lg font-semibold'>{transaction.text} </h2>
            <div className='absolute top-5 right-5'>
                <button onClick={()=>dispatch({type:"EDIT",payload:transaction})} className='bg-red-500 hover:bg-red-600 cursor-pointer p-1 text-sm font-bold mx-1 rounded-lg text-white'>Edit</button>
                <button onClick={()=>dispatch({type:"REMOVE",payload:transaction.id})}   className='bg-yellow-500 hover:bg-yellow-600 cursor-pointer p-1 text-sm font-bold mx-1 rounded-lg text-white'>Delete</button>
            </div>
        </li>

    )

}

export default ListItem