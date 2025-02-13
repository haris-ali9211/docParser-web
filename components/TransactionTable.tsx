export function TransactionTable({ transactions }: { transactions: any[] }) {
    return (
        <table className="w-full border mt-4">
            <thead className="bg-gray-100">
            <tr>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Description</th>
                <th className="p-2 border">Amount</th>
                <th className="p-2 border">Type</th>
            </tr>
            </thead>
            <tbody>
            {transactions.map((txn, index) => (
                <tr key={index} className="text-center">
                    <td className="p-2 border">{txn.date}</td>
                    <td className="p-2 border">{txn.description}</td>
                    <td className="p-2 border">{txn.amount}</td>
                    <td className={`p-2 border ${txn.type === "Credit" ? "text-green-600" : "text-red-600"}`}>
                        {txn.type}
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
