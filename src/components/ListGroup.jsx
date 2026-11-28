

import React, { useContext } from 'react';
import ListItem from './ListItem';
import TransactionContext from '../context/TransactionContext';

const ListGrop = () => {

    const context = useContext(TransactionContext);

    if (!context) {
        return <p>TransactionProvider not found!</p>;
    }

    const { transactions = [] } = context;

    return (
        <ul className="my-4">
            {transactions.map(transaction => (
                <ListItem
                    key={transaction.id}
                    transaction={transaction}
                />
            ))}
        </ul>
    );
};

export default ListGrop;
