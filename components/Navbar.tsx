import Image from "next/image"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md">
      <div className="container mx-auto px-4 py-2 flex justify-center">
        <Link href="/" className="flex items-center">
            <Image src="/images/meezanBank.png" alt="Logo" width={200} height={200} />
        </Link>
      </div>
    </nav>
  )
}

