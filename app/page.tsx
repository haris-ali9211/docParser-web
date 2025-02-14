"use client"

import {useState} from "react"
import {Heading} from "@/components/ui/heading"
import {Navbar} from "@/components/Navbar"
import {FileUpload} from "@/components/FileUpload"
import {TransactionTable} from "@/components/TransactionTable"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function Home() {
    const [uploadedFiles, setUploadedFiles] = useState({
        accountStatement: null as { file: File; data: any } | null,
        aof: null as { file: File; data: any } | null,
        salarySlip: null as { file: File; data: any } | null,
    });

    // @ts-ignore
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>
            <main className="flex-1 flex flex-col sm:flex-row bg-white">

                {/* Account Statement Section */}
                <section className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center flex flex-col items-center">
                        <Heading className="mb-8">Account Statement</Heading>
                        {!uploadedFiles.accountStatement ? (
                            <FileUpload
                                fileType="accountStatement"
                                onFileUpload={(file, data) =>
                                    setUploadedFiles(prev => ({...prev, accountStatement: {file, data}}))
                                }
                            />
                        ) : (
                            <div className="mt-4 p-4 border rounded-md shadow-md w-full max-w-lg">
                                {/* Ensure safe access */}
                                <div className="text-xl font-bold mb-6">
                                    Bank Name: {uploadedFiles.accountStatement?.data?.bankName || "N/A"}
                                </div>

                                <div className="flex justify-between mb-2">
                                    <strong>Account Title:</strong>
                                    <span>{uploadedFiles.accountStatement?.data?.accountTitle || "N/A"}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <strong>Account Number:</strong>
                                    <span>{uploadedFiles.accountStatement?.data?.accountNumber || "N/A"}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <strong>Statement Duration:</strong>
                                    <span>
                                        {uploadedFiles.accountStatement?.data?.statementFrom || "N/A"} -
                                        {uploadedFiles.accountStatement?.data?.statementTo || "N/A"}
                                    </span>
                                </div>
                                <div className="flex justify-between mb-10">
                                    <strong>Average Balance:</strong>
                                    <span>{uploadedFiles.accountStatement?.data?.averageBalance || "N/A"}</span>
                                </div>

                                {/* Ensure transactions exist before rendering */}
                                {uploadedFiles.accountStatement?.data?.transactions ? (
                                    <TransactionTable transactions={uploadedFiles.accountStatement.data.transactions}/>
                                ) : (
                                    <p className="text-gray-500">No transactions available.</p>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                <div className="w-px bg-gray-200 self-stretch my-4 sm:my-8"/>

                {/* AOF Section */}
                <section className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center flex flex-col items-center w-full max-w-lg">
                        <Heading className="mb-8">AOF</Heading>
                        {!uploadedFiles.aof ? (
                            <FileUpload
                                fileType="aof"
                                onFileUpload={(file, data) =>
                                    setUploadedFiles(prev => ({...prev, aof: {file, data}}))
                                }
                            />
                        ) : (
                            <Accordion type="single" collapsible className="w-full border rounded-md shadow-md">
                                {uploadedFiles.aof?.data?.map((entry, index) => (
                                    <AccordionItem key={index} value={`aofDetails${index}`}>
                                        <AccordionTrigger className="text-lg font-semibold p-4 bg-gray-100 rounded-t-md">
                                            {entry.title}
                                        </AccordionTrigger>
                                        <AccordionContent className="p-4 border-t">
                                            <div className="grid grid-cols-2 gap-2">
                                                <strong className="text-left">Customer Name:</strong>
                                                <span className="text-right">{entry.customerName}</span>
                                                <strong className="text-left">CNIC:</strong>
                                                <span className="text-right">{entry.cnic}</span>
                                                <strong className="text-left">Account Type:</strong>
                                                <span className="text-right">{entry.accountType}</span>
                                                <strong className="text-left">Opening Date:</strong>
                                                <span className="text-right">{entry.openingDate}</span>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>

                        )}
                    </div>
                </section>


                <div className="w-px bg-gray-200 self-stretch my-4 sm:my-8"/>

                {/* Salary Slip Section */}
                <section className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center flex flex-col items-center">
                        <Heading className="mb-8">Salary Slip</Heading>
                        {!uploadedFiles.salarySlip ? (
                            <FileUpload
                                fileType="salarySlip"
                                onFileUpload={(file, data) =>
                                    setUploadedFiles(prev => ({...prev, salarySlip: {file, data}}))
                                }
                            />
                        ) : (
                            <div className="mt-4 p-4 border rounded-md shadow-md w-full max-w-lg">
                                <h3 className="text-lg font-semibold mb-4">Employee Details</h3>

                                {/* Employee Information Grid */}
                                <div className="grid grid-cols-2 w-full">

                                    <strong className="text-left mb-1">Name:</strong>
                                    <span className="text-right">{uploadedFiles.salarySlip?.data?.name || "N/A"}</span>

                                    <strong className="text-left mb-1">Company Name:</strong>
                                    <span
                                        className="text-right">{uploadedFiles.salarySlip?.data?.companyName || "N/A"}</span>

                                    <strong className="text-left mb-1">Designation:</strong>
                                    <span
                                        className="text-right">{uploadedFiles.salarySlip?.data?.designation || "N/A"}</span>

                                    <strong className="text-left mb-4">Employee Since:</strong>
                                    <span
                                        className="text-right">{uploadedFiles.salarySlip?.data?.employeeSince || "N/A"}</span>
                                </div>


                                {/* Salary Information */}
                                <div className="border-t pt-4">
                                    <h3 className="text-lg font-semibold mb-2">Salary Details</h3>
                                    <div className="flex justify-between pt-2">
                                        <strong>Gross Salary:</strong>
                                        <span>{uploadedFiles.salarySlip?.data?.grossSalary || "N/A"}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
