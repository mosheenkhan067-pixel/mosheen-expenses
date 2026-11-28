import React, { useContext, useEffect, useState } from 'react'
import TransactionContext from '../context/TransactionContext'

const Form = () => {



    const { edit, dispatch } = useContext(TransactionContext)

    const [text, setText] = useState("")
    const [amount, setAmount] = useState("")



    const handleSubmit = (e) => {
        e.preventDefault()
        !edit.isEdit ?
        dispatch({ type: "ADD", payload: { id: crypto.randomUUID(), text: text, amount: Number(amount) } }) :
        dispatch({ type: "UPDATE", payload: { id: edit.transaction.id, text: text, amount: Number(amount) } })
        setText("")
        setAmount("")

    }

    useEffect(() => {
        setText(edit.transaction.text)
        setAmount(edit.transaction.amount)
    }, [edit])


    return (
        <form onSubmit={handleSubmit} className='border border-gray-300 p-4 my-4'>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} className='border border-gray-400 w-full p-2 my-2' type="number" placeholder='Enter Amount' />
            <input value={text} onChange={(e) => setText(e.target.value)} className='border border-gray-400 w-full p-2 my-2' type="text" placeholder='Enter Transaction Details' />
            <button type='submit' className='bg-emerald-600 hover:bg-emerald-700 w-full text-white font-bold p-2 my-2 '>{edit.isEdit ? "Update" : "Save"} Transaction</button>
            <button onClick={() => dispatch({ type: "HANDLE_FORM" })} type='button' className='bg-red-500 hover:bg-red-600 w-full text-white font-bold p-2 my-2 '>Cancel</button>
        </form>
    )
}

export default Form