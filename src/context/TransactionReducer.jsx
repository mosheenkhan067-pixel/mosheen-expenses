
export const TransactionReducer = (state, action) => {

    switch (action.type) {

        case "HANDLE_FORM":
            return {
                ...state,
                showForm: !state.showForm
            };

        case "ADD":
            return {
                ...state,
                transactions: [action.payload, ...state.transactions],
                showForm: false
            };

        case "REMOVE":
            return {
                ...state,
                transactions: state.transactions.filter(
                    transaction => transaction.id !== action.payload
                )
            };

        case "EDIT":
            return {
                ...state,
                edit: {
                    transaction: action.payload,
                    isEdit: true
                },
                showForm: true
            };

        case "UPDATE":
            return {
                ...state,
                transactions: state.transactions.map(
                    transaction =>
                        transaction.id === action.payload.id
                            ? action.payload
                            : transaction
                ),
                edit: {
                    transaction: {},
                    isEdit: false
                },
                showForm: false
            };

        default:
            return state;
    }
};



