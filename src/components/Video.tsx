import dynamic from "next/dynamic";
const Plyr = dynamic(() => import("plyr-react"), { ssr: false });

import "plyr-react/plyr.css";

export default function Video({ src }: { src: string }) {
  return (
    <Plyr
      source={{
        sources: [
          {
            src,
          },
        ],
        type: "video",
      }}
      playsInline
    />
  );
}
