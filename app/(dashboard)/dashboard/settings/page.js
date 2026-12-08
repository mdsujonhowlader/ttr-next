import { getImages } from "@/actions/galleryAction";
import { getSiteSettings } from "@/actions/siteSettingsAction";
import SettingsWrapper from "../../_components/settings/SettingsWrapper";

export default async function SettingsPage() {
  const [images, settings] = await Promise.all([
    getImages(),
    getSiteSettings(),
  ]);

  return <SettingsWrapper safeImages={images} initialSettings={settings} />;
}
