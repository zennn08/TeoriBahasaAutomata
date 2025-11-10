"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import Word from "./Word";

export default function Search() {
  const [search, setSearch] = useState<string>("");
  const [querySearch, setQuerySearch] = useState<string>("");
  const [suggest, setSuggest] = useState<string[]>([]);
  const [words, setWords] = useState<string[]>([]);

  useEffect(() => {
    async function fetchSuggest() {
      const { data } = await axios.get("/api/suggest?q=" + search);
      setSuggest(data.result);
    }

    if (search.length) fetchSuggest();
    else setSuggest([]);
  }, [search]);

  async function fetchWord(kata: string) {
    setSuggest([]);
    const { data } = await axios.get("/api/suggest?q=" + kata[0]);
    setWords(data.result);
    setQuerySearch(kata);
  }

  return (
    <div className="flex justify-center">
      <div className="w-full lg:w-1/2">
        <div className="relative mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input w-full px-4 py-3 pr-16 border border-gray-300 rounded-l focus:outline-none focus:border-blue-500"
          />
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 absolute inset-y-0 right-0 flex items-center rounded-r cursor-pointer"
            onClick={() => fetchWord(search)}
          >
            Search&nbsp;
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
          {suggest.length ? (
            <div className="absolute mt-0 w-full overflow-hidden rounded-md z-50">
              {suggest.map((v, i) => (
                <div
                  key={i}
                  className="cursor-pointer py-3 px-4 bg-white hover:bg-slate-100 border border-blue-100"
                  onClick={() => {
                    fetchWord(v);
                  }}
                >
                  <span className="text-sm font-medium text-gray-600">{v}</span>
                </div>
              ))}
            </div>
          ) : (
            <></>
          )}
        </div>

        <Word words={words} querySearch={querySearch} />
      </div>
    </div>
  );
}
