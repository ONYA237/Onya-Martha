import { useEffect, useRef } from "react";
import caseStudyHtml from "@/assets/images/yummy-case-study/index.html?raw";
import { yummyDetail } from "@/data/projects/yummy";
import type { ProjectMediaProps } from "../ProjectMedia";
import { applyBlueTheme } from "../caseStudyTheme";

const assetUrls = {
  "yummy-3d-hero.png": yummyDetail.image,
  "yummy-home-behance.png": yummyDetail.image,
  "yummy-checkout-behance.png": yummyDetail.image,
};

let caseStudyDocument = applyBlueTheme(caseStudyHtml);

for (const [fileName, url] of Object.entries(assetUrls)) {
  caseStudyDocument = caseStudyDocument.replaceAll(`assets/${fileName}`, url);
}

export default function YummyCaseStudy(_props: ProjectMediaProps) {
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
      title="Yummy UX/UI case study"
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
