import { Heading } from "@/components/ui/heading"
import { Navbar } from "@/components/Navbar"
import { FileUpload } from "@/components/FileUpload"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col sm:flex-row bg-white">
        <section className="flex-1 flex items-center justify-center p-4">
          <div className="text-center flex flex-col items-center">
            <Heading className="mb-8">Account Statement</Heading>
            <FileUpload />
          </div>
        </section>
        <div className="w-px bg-gray-200 self-stretch my-4 sm:my-8" />
        <section className="flex-1 flex items-center justify-center p-4">
          <div className="text-center flex flex-col items-center">
            <Heading className="mb-8">AOF</Heading>
            <FileUpload />
          </div>
        </section>
        <div className="w-px bg-gray-200 self-stretch my-4 sm:my-8" />
        <section className="flex-1 flex items-center justify-center p-4">
          <div className="text-center flex flex-col items-center">
            <Heading className="mb-8">Salary Slip</Heading>
            <FileUpload />
          </div>
        </section>
      </main>
    </div>
  )
}

