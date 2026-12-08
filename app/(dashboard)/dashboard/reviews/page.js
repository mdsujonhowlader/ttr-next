import { getImages } from "@/actions/galleryAction";
import { getReviews } from "@/actions/reviewAction";
import ReviewsManager from "./_components/ReviewsManager";

export default async function DashboardReviewsPage() {
  const [reviews, images] = await Promise.all([getReviews(), getImages()]);
  return <ReviewsManager initialReviews={reviews} safeImages={images} />;
}
