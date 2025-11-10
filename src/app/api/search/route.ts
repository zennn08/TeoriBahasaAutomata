import { NextResponse } from "next/server";

import db from "@/app/db.json";

export async function GET(request: Request) {
  const url = new URL(request.url);

  const query = url.searchParams.get("q");

  if (!query) return NextResponse.json({ status: false }, { status: 400 });

  // Saat querynya cuma huruf
  if (query.length === 1) {
    const kata = db[query.toLocaleLowerCase() as keyof typeof db];
    if (!kata)
      return NextResponse.json(
        { status: false, message: "Not Found" },
        { status: 404 }
      );
    return NextResponse.json({
      status: true,
      result: Object.entries(
        kata[Object.keys(kata)[0] as keyof typeof kata]
      ).map(([key, v]) => {
        return {
          title: key,
          ...(v as object),
        };
      }),
    });
    // Saat cuma 1 kata
  } else if (query.split(" ").length === 1) {
    const list = db[query[0].toLocaleLowerCase() as keyof typeof db];
    if (!list)
      return NextResponse.json(
        { status: false, message: "Not Found" },
        { status: 404 }
      );
    const kata = Object.entries(list).find(
      ([v]) => v.toLocaleLowerCase() === query.toLocaleLowerCase()
    );
    if (kata)
      return NextResponse.json({
        status: true,
        result: Object.entries(kata[1]).map(([key, v]) => {
          return {
            title: key,
            ...(v as object),
          };
        }),
      });
    const listKata = Object.entries(list).filter(([v]) =>
      v.toLocaleLowerCase().startsWith(query.toLocaleLowerCase())
    );

    if (!listKata[0])
      return NextResponse.json(
        { status: false, message: "Not Found" },
        { status: 404 }
      );

    return NextResponse.json({
      status: true,
      result: Object.entries(listKata[0][1]).map(([key, v]) => {
        return {
          title: key,
          ...(v as object),
        };
      }),
    });
    // Saat kalimat
  } else {
    const list = db[query[0].toLocaleLowerCase() as keyof typeof db];
    if (!list)
      return NextResponse.json(
        { status: false, message: "Not Found" },
        { status: 404 }
      );
    const kata = Object.entries(list).find(
      ([v]) => v.toLocaleLowerCase() === query.toLocaleLowerCase().split(" ")[0]
    );
    if (!kata)
      return NextResponse.json(
        { status: false, message: "Not Found" },
        { status: 404 }
      );
    const kalimat = Object.entries(kata[1]).filter(([v]) =>
      v.toLocaleLowerCase().startsWith(query.toLocaleLowerCase())
    );
    return NextResponse.json({
      status: true,
      result: kalimat.map(([key, v]) => {
        return {
          title: key,
          ...(v as object),
        };
      }),
    });
  }
}
