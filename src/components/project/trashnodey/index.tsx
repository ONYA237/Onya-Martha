import { useEffect, useRef } from "react";
import caseStudyHtml from "@/assets/projects/trashnodey/trashnodey-case-study-conversational-update/trashnodey-case-study.html?raw";
import type { ProjectMediaProps } from "../ProjectMedia";
import { applyBlueTheme } from "../caseStudyTheme";

const illustrationUrls = import.meta.glob(
  "/src/assets/projects/trashnodey/trashnodey-case-study-conversational-update/assets/illustrations/*",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const boardUrls = import.meta.glob(
  "/src/assets/projects/trashnodey/payate-behance-project/*",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

let caseStudyDocument = applyBlueTheme(caseStudyHtml);

for (const [path, url] of Object.entries(illustrationUrls)) {
  const fileName = path.split("/").pop();
  if (fileName) {
    caseStudyDocument = caseStudyDocument.replaceAll(
      `assets/illustrations/${fileName}`,
      url,
    );
  }
}

const localBoardUrls = Object.fromEntries(
  Object.entries(boardUrls).map(([path, url]) => [
    path.split("/").pop()?.replace(/\.[^.]+$/, ""),
    url,
  ]),
);

caseStudyDocument = caseStudyDocument.replace(
  /https:\/\/i\.postimg\.cc\/[^/"']+\/((?:0[1-9])|(?:1[0-9])|(?:2[0-3]))\.(?:webp|png|jpg)/g,
  (url, boardNumber: string) => localBoardUrls[boardNumber] ?? url,
);

export default function TrashnodeyCaseStudy(
  _props: ProjectMediaProps,
) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const resize = () => {
      const documentElement = iframe.contentDocument?.documentElement;
      if (documentElement) {
        iframe.style.height = `${documentElement.scrollHeight}px`;
      }
    };

    iframe.addEventListener("load", resize);
    return () => iframe.removeEventListener("load", resize);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      title="Trashnodey UX/UI case study"
      srcDoc={caseStudyDocument}
      className="block h-[2400px] w-full border-0"
      onLoad={() => {
        const documentElement =
          iframeRef.current?.contentDocument?.documentElement;
        if (documentElement) {
          iframeRef.current.style.height = `${documentElement.scrollHeight}px`;
        }
      }}
    />
  );
}
