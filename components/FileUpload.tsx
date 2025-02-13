"use client"

import type React from "react"
import { useState } from "react"
import { Upload } from "lucide-react"

export function FileUpload({
                               onFileUpload,
                               fileType
                           }: {
    onFileUpload: (file: File, data?: any) => void,
    fileType: "accountStatement" | "salarySlip"
}) {
    const [isDragging, setIsDragging] = useState(false)

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        e.stopPropagation()
    }

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        const files = Array.from(e.dataTransfer.files)
        if (files.length > 0) {
            processFile(files[0])
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (files && files.length > 0) {
            processFile(files[0])
        }
    }

    // Function to process file based on the section
    const processFile = (file: File) => {
        let extractedData;

        if (fileType === "accountStatement") {
            extractedData = {
                bankName: "ABC Bank",
                accountTitle: "John Doe",
                accountNumber: "1234567890",
                statementFrom: "2024-01-01",
                statementTo: "2024-01-31",
                averageBalance: "$10,000",
                transactions: [
                    { date: "2024-01-01", description: "Salary Credit", amount: "$5,000", type: "Credit" },
                    { date: "2024-01-05", description: "Grocery Shopping", amount: "$100", type: "Debit" },
                    { date: "2024-01-10", description: "Rent Payment", amount: "$1,500", type: "Debit" },
                ]
            };
        } else if (fileType === "salarySlip") {
            extractedData = {
                name: "John Doe",
                companyName: "ABC Corp",
                designation: "Software Engineer",
                employeeSince: "2019-06-15",
                grossSalary: "$5,000",
            };
        }

        // Pass the file and extracted data to the parent component
        onFileUpload(file, extractedData);
    }

    return (
        <div
            className={`w-64 h-64 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${
                isDragging ? "border-primary bg-primary/10" : "border-gray-300 hover:border-primary"
            }`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <input type="file" className="hidden" onChange={handleFileChange} id="fileInput" />
            <label htmlFor="fileInput" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-12 h-12 text-gray-400 mb-2" />
                <p className="text-sm text-gray-500 text-center px-4">
                    Drag your file here or click to select
                </p>
            </label>
        </div>
    )
}
