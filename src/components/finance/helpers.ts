export type CardDetail = {
    cardNumber: string;
    validThru: string;
    name: string;
    balance: string;
}
export const cardDetails: CardDetail[] = [
    {
        cardNumber: '•••• 7093',
        validThru: '08/27',
        name: 'Emmanuel Israel',
        balance: '$3,048.00',
    },
]

export const dummyTransactions = [
    {
        title: 'Transfer to Ruth',
        date: 'Fri, Apr 18, 2025',
        amount: '-$7.64',
        type: 'outgoing',
    },
    {
        title: 'Transfer from Tobi',
        date: 'Sat, Mar 2, 2025',
        amount: '$3.00',
        type: 'incoming',
    },

    {
        title: 'Wallet to wallet',
        date: 'Sat, Mar 2, 2025',
        amount: '-$10.53',
        type: 'internal',
    },
]

export type TransactionType = 'outgoing' | 'incoming' | 'internal';