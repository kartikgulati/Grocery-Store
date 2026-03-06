"use client";

export function FacebookFeed() {
  const facebookPageUrl =
    process.env.NEXT_PUBLIC_FACEBOOK_PAGE_URL ||
    "https://www.facebook.com/glogowskieurofoods";

  return (
    <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
      {/* Facebook Page Plugin */}
      <div className="w-full min-h-96 flex items-center justify-center bg-gray-50">
        <iframe
          src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
            facebookPageUrl
          )}&tabs=timeline&width=500&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=`}
          width="100%"
          height="500"
          style={{ border: "none", overflow: "hidden" }}
          scrolling="no"
          frameBorder="0"
          allowFullScreen={true}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        />
      </div>

      {/* Fallback Message */}
      <div className="p-6 text-center bg-amber-50 border-t border-gray-200">
        <p className="text-sm text-gray-600 mb-3">
          Follow us on Facebook for the latest updates, special offers, and new
          arrivals.
        </p>
        <a
          href={facebookPageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm"
        >
          Visit Our Facebook Page
        </a>
      </div>
    </div>
  );
}
