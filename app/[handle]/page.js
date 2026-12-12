import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { io } from "next/cache"
import { Suspense } from "react"
import { notFound } from "next/navigation"

export default function Page({ params }) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-purple-400" />}>
            <HandlePage params={params} />
        </Suspense>
    )
}

async function HandlePage({ params }) {
    await io()
    const { handle } = await params
    const client = await clientPromise;
    const db = client.db("bittree")
    const collection = db.collection("link")

    const item = await collection.findOne({ handle })
    if (!item) return notFound()

    const links = Array.isArray(item.links) ? item.links : []

    return <div className="flex min-h-screen w-full min-w-0 items-start justify-center overflow-x-hidden bg-purple-400 px-4 py-10 sm:px-6 lg:overflow-x-visible lg:px-0">
        <div className="photo flex w-full max-w-96 min-w-0 flex-col items-center justify-center gap-4 lg:w-auto lg:min-w-[auto] lg:max-w-none">
            {item.pictureLink && <img className="h-auto max-h-56 max-w-full object-contain lg:max-h-none lg:max-w-none" src={item.pictureLink} alt={`Profile for ${item.handle}`} />}
            <span className="font-bold text-xl">@{item.handle}</span>
            {item.desc && <span className="desc w-80 text-center">{item.desc}</span>}
            <div className="links">
                {links.map((link, index) => (
                    <Link key={index} href={link.link}>
                        <div className="my-3 flex w-[calc(100vw-2rem)] min-w-0 justify-center break-words rounded-md bg-purple-100 px-2 py-4 shadow-lg sm:w-full lg:w-auto lg:min-w-96 lg:break-normal">
                            {link.linktext}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </div>
}