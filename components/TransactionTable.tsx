import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Import icons

export function TransactionTable({ transactions }: { transactions: any[] }) {
    const [currentPage, setCurrentPage] = useState(1);
    const transactionsPerPage = 5;

    // Calculate total pages
    const totalPages = Math.ceil(transactions.length / transactionsPerPage);

    // Get transactions for the current page
    const startIndex = (currentPage - 1) * transactionsPerPage;
    const currentTransactions = transactions.slice(startIndex, startIndex + transactionsPerPage);

    return (
        <div className="w-full">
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
                {currentTransactions.map((txn, index) => {
                    const isCredit = txn.credit !== null;
                    const amount = isCredit ? txn.credit : txn.debit;
                    const type = isCredit ? "Credit" : "Debit";

                    return (
                        <tr key={index} className="text-center">
                            <td className="p-2 border">{txn.date}</td>
                            <td className="p-2 border">{txn.particulars}</td>
                            <td className="p-2 border">{amount}</td>
                            <td className={`p-2 border ${isCredit ? "text-green-600" : "text-red-600"}`}>
                                {type}
                            </td>
                        </tr>
                    );
                })}
                </tbody>
            </table>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-4 space-x-4">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-gray-200 rounded flex items-center disabled:opacity-50"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-bold text-lg">{currentPage} / {totalPages}</span>
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 bg-gray-200 rounded flex items-center disabled:opacity-50"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            )}
        </div>
    );
}
