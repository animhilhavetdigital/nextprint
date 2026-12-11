import Link from "next/link";
import { demos } from "../../lib/myhd-demos.js";
import { BriefAssistant } from "./brief-assistant.jsx";
import { SelectedWork } from "../../components/selected-work";
import { MyHDExamplesGallery } from "../../components/myhd-examples-gallery";
import { MyHDImagesExpand } from "../../components/myhd-images-expand";
import { MyHDAccessShowcase } from "../../components/myhd-access-showcase";
import { MyHDCaseStudy } from "../../components/myhd-case-study";
export const metadata = { title: "MyHD, la plateforme Web-to-Print" };
export const dynamic = "force-dynamic";

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export default function MyHD() {
  const loginUrl = httpsUrl(process.env.MYHD_LOGIN_URL) || "https://newmyhd.hdcontenu.com/login";
  const signupUrl = httpsUrl(process.env.MYHD_SIGNUP_URL) || "https://newmyhd.hdcontenu.com/inscription";
  const aiEnabled = process.env.NODE_ENV === "development" && process.env.MYHD_ASSISTANT_ENABLED === "1"
    && Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_MODEL);
  return <><SelectedWork />
  <MyHDImagesExpand demos={demos} />
  <MyHDAccessShowcase signupUrl={signupUrl} loginUrl={loginUrl} />
  <div className="assistant-band">
    <BriefAssistant aiEnabled={aiEnabled} />
  </div>
  <section className="examples-band" aria-labelledby="usage-title">
    <MyHDExamplesGallery />
    <div className="wrap section">
    <MyHDCaseStudy />
  </div></section></>;
}
