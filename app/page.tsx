"use client"
import Image from "next/image";
import { useState } from "react";
import {useRouter} from "next/navigation"

export default function Home() {
  const [text, settext] = useState("bitTree.ee/")
  const router = useRouter()
  const createTree = () => {
    router.push(`/generate?handle=${text}`)
  }
 
  return (
    <main className="w-full min-w-0 overflow-x-clip">
      <section className="bg-[#1c8003] min-h-screen grid grid-cols-1 lg:min-h-[100vh] lg:grid-cols-2">
        <div className="flex w-full min-w-0 flex-col justify-center items-center gap-4 px-5 pb-10 pt-24 sm:px-8 lg:ml-[10vw] lg:w-auto lg:min-w-[auto] lg:px-0 lg:py-0">
          <p className="text-[#d8fe00] text-4xl sm:text-5xl lg:text-7xl font-bold">The link in bio that grows with you</p>
          <p className="text-[#d8fe00] text-base sm:text-lg lg:text-xl">
            Turn every click into sales, sign-ups and fans. Join 70M+ creators and entrepreneurs using Linktree to make every post count.
          </p>
          <div className="flex w-full max-w-xl flex-col gap-3 px-1 sm:flex-row sm:items-center lg:w-auto lg:max-w-none lg:gap-1 lg:mr-32 lg:px-0">
            <input value={text} onChange={(e) => settext(e.target.value)} className="w-full min-w-0 rounded-lg border border-[#0c0c0c] bg-white p-2 text-[#1c8003] placeholder:text-[#565656] focus:outline-green-800 focus:ring-1 focus:ring-[#145802] sm:flex-1 lg:w-auto lg:flex-initial" type="text" placeholder="enter your handle" />
            <button onClick={() => createTree()} className="w-full whitespace-nowrap rounded-full bg-[#eb95b9] px-4 py-2 font-semibold text-[#135d02] transition duration-300 hover:bg-[#f073c2] sm:w-auto">Claim your Linktree</button>

          </div>
        </div>
        <div className="flex w-full min-w-0 flex-col justify-center items-center gap-4 px-5 pb-10 sm:px-8 lg:mr-[10vw] lg:w-auto lg:min-w-[auto] lg:px-0 lg:py-0">
          <Image className="w-full max-w-[500px] h-auto py-8 sm:py-12 lg:w-[500px] lg:py-16" src="/link.avif" alt="Hero Image" width={900} height={900} />
        </div>
      </section>
      <section className="bg-[#f96c64] min-h-screen px-4 py-10 sm:px-8 lg:px-0 lg:py-0">
       <div className="flex flex-col justify-center items-center gap-4 py-16">
        <img className="rounded-lg mr-0 lg:-mr-40" src="/images.jpg" width={200} height={200} alt="" />
       </div>
      </section>
    </main>
  );
}
