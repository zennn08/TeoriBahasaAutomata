import axios from "axios";
import { useEffect, useState } from "react";

import Sentences from "./Sentences";

export default function Word({
  words,
  querySearch,
}: {
  words: string[];
  querySearch: string;
}) {
  const [selected, setSelected] = useState<string>("");
  const [sentences, setSentences] = useState<string[]>([]);

  async function fetchSentence(query: string) {
    setSelected(query);
    const { data } = await axios.get("/api/suggest?q=" + query);
    setSentences(data.result);
  }

  useEffect(() => {
    if (querySearch.length) {
      fetchSentence(querySearch.split(" ")[0]);
    }
  }, [querySearch]);

  return words.length ? (
    <div className="flex justify-center">
      <div className="w-full">
        <div className="result-search">
          <div className="mb-5">
            <h6 className="text-lg font-semibold flex mb-3">
              <span className="text-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-blue-600 mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                  />
                </svg>
              </span>
              Hasil&nbsp;<span className="text-blue-500">Kata</span>
            </h6>
            <div className="bg-white shadow rounded border-gray-300">
              <div className="p-2">
                {words.map((v, i) => (
                  <button
                    key={i}
                    className={`border ${
                      selected === v ? "bg-blue-500 text-white" : ""
                    } border-blue-500 text-blue-600 px-4 py-2 rounded mr-2 hover:bg-blue-500 hover:text-white mx-1 my-2`}
                    onClick={() => fetchSentence(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Sentences sentences={sentences} />
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
}
