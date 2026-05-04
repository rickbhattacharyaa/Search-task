"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function Search(){
    const searchParams = useSearchParams()
    const router = useRouter()
    const [searchInput, setSearchInput] = useState(searchParams.get("search") || [])
    const sort = searchParams.get("sort") || "asc";

    useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams);

      if (searchInput) {
        params.set("search", searchInput);
      } else {
        params.delete("search");
      }

      router.push(`/users?${params.toString()}`);
    }, 500); 

    return () => clearTimeout(timeout);  
  }, [searchInput]);

  const toggleSort = () => {
    const params = new URLSearchParams(searchParams.toString());

    const newSort = sort === "asc" ? "desc" : "asc";
    params.set("sort", newSort);

    router.push(`/users?${params.toString()}`);
  };
    
    return(
 <div className="p-6 space-y-4">

  <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
    <div className="relative w-full sm:max-w-md">
      <input
        type="text"
        placeholder="Search users by name..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
      />
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </span>
    </div>


     <button
        onClick={toggleSort}
        className="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
      >
        Sort: {sort === "asc" ? "Ascending ↑" : "Descending ↓"}
      </button>
  </div>


</div>
    )
}