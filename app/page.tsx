"use client";

import {useState} from "react";
import {useMutation} from "@tanstack/react-query";
import axios from "axios";
import {Heading} from "@/components/ui/heading";
import {Navbar} from "@/components/Navbar";
import {FileUpload} from "@/components/FileUpload";
import {TransactionTable} from "@/components/TransactionTable";
import {Accordion, AccordionItem, AccordionTrigger, AccordionContent} from "@/components/ui/accordion";
import {Loader} from "lucide-react";

const uploadFile = async ({file, fileType}: { file: File; fileType: string }) => {
    let url = "";

    if (fileType === "accountStatement") {
        url = "https://7095-202-47-54-94.ngrok-free.app/extract-transactions";
    } else if (fileType === "salarySlip") {
        url = "https://7095-202-47-54-94.ngrok-free.app/extract-salary";
    } else if (fileType === "aof") {
        url = "https://7095-202-47-54-94.ngrok-free.app/extract-aof";
    }

    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(url, formData, {
        headers: {
            "accept": "application/json",
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

export default function Home() {
    const [uploadedFiles, setUploadedFiles] = useState({
        accountStatement: null as { file: File; data: any } | null,
        aof: null as { file: File; data: any } | null,
        salarySlip: null as { file: File; data: any } | null,
    });

    const mutation = useMutation({
        mutationFn: uploadFile,
        onSuccess: (data, variables) => {
            setUploadedFiles((prev) => ({
                ...prev,
                [variables.fileType]: {file: variables.file, data},
            }));
        },
    });

    const handleFileUpload = (file: File, fileType: "accountStatement" | "salarySlip" | "aof") => {
        mutation.mutate({file, fileType});
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>

            {/* Account Statement Section */}
            <main className="flex-1 flex flex-col sm:flex-row bg-white">
                <section className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center flex flex-col items-center">
                        <Heading className="mb-8">Account Statement</Heading>
                        {mutation.isPending && mutation.variables?.fileType === "accountStatement" ? (
                            <div className="flex items-center">
                                {/* Using the Upload icon with a spin animation */}
                                <Loader className="animate-spin mr-2"/>
                                <span>Loading...</span>
                            </div>
                        ) : !uploadedFiles.accountStatement ? (
                            <FileUpload fileType="accountStatement" onFileUpload={handleFileUpload}/>
                        ) : (
                            <div className="mt-4 p-4 border rounded-md shadow-md w-full max-w-lg">
                                {/* Ensure safe access */}
                                <div className="text-xl font-bold mb-6">
                                    Bank
                                    Name: {uploadedFiles.accountStatement?.data.transactions.account_title || "N/A"}
                                </div>

                                <div className="flex justify-between mb-2">
                                    <strong>Account Title:</strong>
                                    <span>{uploadedFiles.accountStatement?.data?.transactions.account_title || "N/A"}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <strong>Account Number:</strong>
                                    <span>{uploadedFiles.accountStatement?.data?.transactions.account_number || "N/A"}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <strong>Statement Duration:</strong>
                                    <span>
                                        {uploadedFiles.accountStatement?.data?.transactions.statement_duration || "N/A"}
                                    </span>
                                </div>
                                <div className="flex justify-between mb-10">
                                    <strong>Average Balance:</strong>
                                    <span>{uploadedFiles.accountStatement?.data?.transactions?.average_balance || "N/A"}</span>
                                </div>

                                {/* Ensure transactions exist before rendering */}
                                {uploadedFiles.accountStatement?.data?.transactions ? (
                                    <TransactionTable
                                        transactions={uploadedFiles.accountStatement?.data?.transactions?.transactions || []}/>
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
                    <div className="text-center flex flex-col items-center">
                        <Heading className="mb-8">AOF</Heading>
                        {!uploadedFiles.aof ? (
                            <FileUpload fileType="aof" onFileUpload={handleFileUpload}/>
                        ) : (
                            <Accordion type="single" collapsible>
                                {aofData?.map((entry: any, index: number) => (
                                    <AccordionItem key={index} value={`aofDetails${index}`}>
                                        <AccordionTrigger>{entry.title}</AccordionTrigger>
                                        <AccordionContent>
                                            {entry.customerName} - {entry.accountType}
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
                        {mutation.isPending && mutation.variables?.fileType === "salarySlip" ? (
                            <div className="flex items-center">
                                {/* Using the Upload icon with a spin animation */}
                                <Loader className="animate-spin mr-2"/>
                                <span>Loading...</span>
                            </div>
                        ) : !uploadedFiles.salarySlip ? (
                            <FileUpload fileType="salarySlip" onFileUpload={handleFileUpload}/>
                        ) : (
                            <div className="mt-4 p-4 border rounded-md shadow-md w-full max-w-lg">
                                <h3 className="text-lg font-semibold mb-4">Employee Details</h3>

                                {/* Employee Information Grid */}
                                <div className="grid grid-cols-2 w-full">

                                    <strong className="text-left mb-1">Name:</strong>
                                    <span className="text-right">{uploadedFiles.salarySlip?.data?.name || "N/A"}</span>

                                    <strong className="text-left mb-1">Company Name:</strong>
                                    <span
                                        className="text-right">{uploadedFiles.salarySlip?.data?.company_Name || "N/A"}</span>

                                    <strong className="text-left mb-1">Designation:</strong>
                                    <span
                                        className="text-right">{uploadedFiles.salarySlip?.data?.designation || "N/A"}</span>

                                    <strong className="text-left mb-4">Employee Since:</strong>
                                    <span
                                        className="text-right">{uploadedFiles.salarySlip?.data?.employee_since || "N/A"}</span>
                                </div>


                                {/* Salary Information */}
                                <div className="border-t pt-4">
                                    <h3 className="text-lg font-semibold mb-2">Salary Details</h3>
                                    <div className="flex justify-between pt-2">
                                        <strong>Gross Salary:</strong>
                                        <span>{uploadedFiles.salarySlip?.data?.gross_salary || "N/A"}</span>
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
