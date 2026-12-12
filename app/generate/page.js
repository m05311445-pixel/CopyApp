"use client"

import Image from 'next/image'
import { Suspense, useEffect, useState } from 'react'
import {useSearchParams} from 'next/navigation'

const GenerateForm = () => {
    const searchParams = useSearchParams()

    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, setHandle] = useState(searchParams.get('handle') || "")
    const [pictureLink, setPictureLink] = useState("")
    const [submitMessage, setSubmitMessage] = useState("")

    useEffect(() => {
        if (!submitMessage) return

        const timeoutId = window.setTimeout(() => setSubmitMessage(""), 2000)
        return () => window.clearTimeout(timeoutId)
    }, [submitMessage])

    const handleLinkChange = (index, field, value) => {
        setLinks((initialLinks) =>
            initialLinks.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            )
        )
    }

    const addLinks = () => {
        setLinks((initialLinks) => [
            ...initialLinks,
            { link: "", linktext: "" },
        ])
    }
    const submitLinks = async () => {
        setSubmitMessage("")
        try {
            const response = await fetch("/api/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    links,
                    handle,
                    pictureLink,
                }),
            })

            const result = await response.json()
            if (!response.ok) {
                throw new Error(result.error || "Failed to create BitLink")
            }

            setSubmitMessage(`Links saved for @${handle.trim()}.`)
            setLinks([{ link: "", linktext: "" }])
            setPictureLink("")
        } catch (error) {
            console.error(error)
            setSubmitMessage(error.message || "Failed to save BitLink.")
        }
    }

    return (
        <div className='grid w-full min-w-0 grid-cols-1 overflow-x-hidden bg-[#0a5fcf] lg:grid-cols-2 lg:overflow-x-visible'>
            <div className="col1 flex w-full min-w-0 flex-col items-center justify-center gap-2 px-4 py-20 sm:px-8 lg:px-6 lg:py-16 xl:w-auto xl:min-w-[auto] xl:px-0 xl:py-0">
                <h1 className='text-3xl font-bold text-yellow-300'>Create your BitTree</h1>
                <div className="flex w-full max-w-xl flex-col gap-2 lg:max-w-xl xl:w-auto xl:max-w-none">
                    <h2 className="text-xl font-semibold text-yellow-300">Step 1: Choose your handle</h2>
                    <input
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        className='w-full min-w-0 rounded-full border border-gray-300 bg-gray-200 px-6 py-1 text-gray-700 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 xl:w-auto xl:min-w-[auto]'
                        type="text"
                        placeholder="Choose handle"
                    />
                    <h2 className="text-xl font-semibold text-yellow-300">Step 2: Add Links</h2>
                    {links.map((item, index) => (
                        <div key={index} className='mx-0 flex min-w-0 flex-col gap-2 sm:mx-4 lg:flex-row'>
                            <input
                                value={item.linktext}
                                onChange={(e) => handleLinkChange(index, "linktext", e.target.value)}
                                className='w-full min-w-0 rounded-full border border-gray-300 bg-gray-200 px-6 py-1 text-gray-700 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 xl:w-auto xl:min-w-[auto]'
                                type="text"
                                placeholder="Enter your text"
                            />
                            <input
                                value={item.link}
                                onChange={(e) => handleLinkChange(index, "link", e.target.value)}
                                className='w-full min-w-0 rounded-full border border-gray-300 bg-gray-200 px-6 py-1 text-gray-700 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 xl:w-auto xl:min-w-[auto]'
                                type="text"
                                placeholder="Enter link"
                            />
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addLinks}
                        className="mx-0 w-full self-center rounded-full bg-yellow-500 px-2 py-1 font-bold text-sky-800 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 sm:w-auto lg:mx-8 lg:self-center xl:mx-24 xl:self-stretch"
                    >
                        ➕Add Link
                    </button>
                    <h2 className="text-xl font-semibold text-yellow-300">Step 3: Add Picture and Finalize</h2>
                    <input
                        value={pictureLink}
                        onChange={(e) => setPictureLink(e.target.value)}
                        className='w-full min-w-0 rounded-full border border-gray-300 bg-gray-200 px-6 py-1 text-gray-700 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 xl:w-auto xl:min-w-[auto]'
                        type="text"
                        placeholder="Enter link to your picture"
                    />
                    <button
                        type="button"
                        disabled={!handle.trim() || links.length === 0 || links.some(link => !link.linktext.trim() || !link.link.trim())}
                        onClick={submitLinks}
                        className="mx-0 w-full self-center rounded-full bg-yellow-500 px-2 py-1 font-bold text-sky-800 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 sm:w-auto lg:mx-8 lg:self-center xl:mx-24 xl:self-stretch"
                    >
                        Create your BitLink
                    </button>
                    {submitMessage && <p role="status">{submitMessage}</p>}
                </div>
            </div>
            <div className="col2 flex w-full min-w-0 justify-center px-4 pb-10 sm:px-8 lg:items-center lg:px-6 lg:pb-0 xl:block xl:w-[40vw] xl:h-screen xl:ml-30 xl:min-w-[auto] xl:px-0">
                <Image
                    className="mr-0 h-auto w-full max-w-[390px] object-contain pr-0 xl:h-[300px] xl:w-[390px]"
                    src="/rider.avif"
                    width={590}
                    height={500}
                    alt=""
                />
            </div>
        </div>
    )
}

export default function Generate() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a5fcf]" />}>
            <GenerateForm />
        </Suspense>
    )
}
