import caseStudyHtml from "@/assets/images/afrikredit-case-study/index.html?raw";
import accountImage from "@/assets/images/afrikredit-case-study/assets/account.png";
import dashboardImage from "@/assets/images/afrikredit-case-study/assets/dashboard.png";
import guarantorsImage from "@/assets/images/afrikredit-case-study/assets/guarantors.png";
import loanOfficerImage from "@/assets/images/afrikredit-case-study/assets/loan-officer.png";
import loanReportImage from "@/assets/images/afrikredit-case-study/assets/loan-report.png";
import notificationsImage from "@/assets/images/afrikredit-case-study/assets/notifications.png";
import referralShareImage from "@/assets/images/afrikredit-case-study/assets/referral-share.png";
import referralsImage from "@/assets/images/afrikredit-case-study/assets/referrals.png";
import settingsImage from "@/assets/images/afrikredit-case-study/assets/settings.png";
import type { ProjectMediaProps } from "../ProjectMedia";
import { applyBlueTheme } from "../caseStudyTheme";

const assetUrls = {
  "account.png": accountImage,
  "dashboard.png": dashboardImage,
  "guarantors.png": guarantorsImage,
  "loan-officer.png": loanOfficerImage,
  "loan-report.png": loanReportImage,
  "notifications.png": notificationsImage,
  "referral-share.png": referralShareImage,
  "referrals.png": referralsImage,
  "settings.png": settingsImage,
};

const styleMatch = caseStudyHtml.match(/<style>([\s\S]*?)<\/style>/);
const bodyMatch = caseStudyHtml.match(/<body>([\s\S]*?)<\/body>/);

if (!styleMatch?.[1] || !bodyMatch?.[1]) {
  throw new Error("The AfriKredit case-study HTML is missing its style or body.");
}

const caseStudyStyle = applyBlueTheme(styleMatch[1])
  .replace(":root", ".afrikredit-case-study")
  .replace("*{", ".afrikredit-case-study *{")
  .replace("html{", ".afrikredit-case-study{")
  .replace("body{", ".afrikredit-case-study{");

let caseStudyBody = applyBlueTheme(bodyMatch[1]);

for (const [fileName, url] of Object.entries(assetUrls)) {
  caseStudyBody = caseStudyBody.replaceAll(`assets/${fileName}`, url);
}

export default function AfricoreCaseStudy(_props: ProjectMediaProps) {
  return (
    <div className="afrikredit-case-study">
      <style>{caseStudyStyle}</style>
      <div dangerouslySetInnerHTML={{ __html: caseStudyBody }} />
    </div>
  );
}
