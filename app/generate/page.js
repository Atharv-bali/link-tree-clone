"use client"
import React from "react";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from "next/navigation";

const Page = () => {

    const searchParams = useSearchParams()
    // const [link, setlink] = useState("")
    // const [linktext, setlinktext] = useState("")
    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, sethandle] = useState(searchParams.get('handle'))
    const [pic, setpic] = useState("")
    const [desc, setdesc] = useState("")

    const addLink = () => {
        setLinks(links.concat([{ link: "", linktext: "" }]))
    }

    const handleChange = (index, link, linktext) => {
        setLinks((initialLinks) => {
            return initialLinks.map((item, i) => {
                if (i == index) {
                    return { link, linktext }
                }
                else {
                    return item
                }
            })
        })
    }

    const submitLinks = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "pic": pic,
            "desc": desc
        });

        console.log(raw)

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        const r = await fetch("http://localhost:3000/api/add", requestOptions)
        const result = await r.json()
        if (result.success) {
            toast.success(result.message)
            setLinks([])
            setpic("")
            sethandle("")
        }
        else {
            toast.error(result.message)
        }


    }

    return (
        <>
            <ToastContainer />
            <div className="min-h-screen flex items-center justify-center">
                <div className="bg-gray-600 flex flex-col md:flex-row w-[90vw] max-w-6xl rounded-3xl shadow-lg overflow-hidden">

                    <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                        <h1 className="text-3xl font-bold text-green-600 mb-6">Create your Bittree </h1>

                        <div className="space-y-6">

                            <div>
                                <h2 className="text-xl font-semibold mb-2">Step 1: Claim your handle</h2>
                                <input value={handle || ""} onChange={e => { sethandle(e.target.value) }}
                                    placeholder="@yourhandle"
                                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                            </div>

                            {links && links.map((item, index) => {
                                return <div key={index}>
                                    <h2 className="text-xl font-semibold mb-2">Step 2: Add links</h2>
                                    <input value={item.link || ""} onChange={e => { handleChange(index, e.target.value, item.linktree) }}
                                        placeholder="Enter link text"
                                        className="w-full p-3 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                                    />
                                    <input value={item.linktext || ""} onChange={e => { handleChange(index, item.link, e.target.value) }}
                                        placeholder="Enter URL"
                                        className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
                                    />
                                </div>
                            })}
                            <button onClick={() => addLink()} className="mt-3 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition duration-200">
                                Add Link
                            </button>

                            <div>
                                <h2 className="text-xl font-semibold mb-2">Step 3: Add picture and finalize</h2>
                                <input value={pic || ""} onChange={e => { setpic(e.target.value) }}
                                    placeholder="Enter image link"
                                    className="w-full p-3 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                                <input value={desc || ""} onChange={e => { setdesc(e.target.value) }}
                                    placeholder="Enter image link"
                                    className="w-full p-3 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                                />
                                <button disabled={pic == "" || handle == "" || links[0].linktext == ""} onClick={() => { submitLinks() }} className="disabled:bg-slate-500 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition duration-200">
                                    Create Bittree
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="hidden md:flex w-1/2 items-center justify-center">
                        <img
                            src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
                            alt="Bittree Preview"
                            className="w-3/4 rounded-2xl shadow-xl border-4 border-white"
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Page;
