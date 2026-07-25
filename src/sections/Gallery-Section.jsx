import React, { useEffect, useState } from 'react';
import { Camera, Loader2 } from 'lucide-react';
import Masonry from '../components/Masonry';

const INSTAGRAM_API_URL = "/api/instagram";
// DONT EVEN TRY TO PEAK NIGGA >:)))

export default function GallerySection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInstagramPosts() {
      try {
        const response = await fetch(INSTAGRAM_API_URL);
        const data = await response.json();

        // Safely extract the posts array (handles Feedframer's root object or raw arrays)
        const postsArray = Array.isArray(data) ? data : (data.posts || []);

        // Map Instagram response to Masonry item format
        const formattedItems = postsArray.map((post, idx) => ({
          id: post.id || `ig-${idx}`,
          // Checks all common image fields returned by Instagram / Feedframer
          img: post.mediaUrl || post.media_url || post.sizes?.['768'] || post.sizes?.['320'] || post.sizes?.full,
          url: post.permalink || "https://www.instagram.com/rexshimura/",
          height: idx % 2 === 0 ? 550 : 400, // Staggered heights for masonry effect
        }));

        setItems(formattedItems);
      } catch (error) {
        console.error("Error fetching Instagram posts:", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    }

    fetchInstagramPosts();
  }, []);

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between border-b border-gray-200/60 dark:border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
            <Camera size={20} />
          </div>
          <div>
            <h2 className="text-base font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Gallery
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono italic">
              @rexshimura • Live Feed
            </p>
          </div>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-500 font-bold">
          {items.length} Posts
        </span>
      </div>

      {/* Dynamic Gallery Content */}
      {loading ? (
        <div className="w-full h-64 flex items-center justify-center gap-2 text-gray-400">
          <Loader2 className="animate-spin" size={18} />
          <span className="text-xs font-mono">Fetching Instagram feed...</span>
        </div>
      ) : items.length > 0 ? (
        <div className="w-full min-h-[600px]">
          <Masonry
            items={items}
            ease="power3.out"
            duration={0.6}
            stagger={0.05}
            animateFrom="bottom"
            scaleOnHover={true}
            hoverScale={0.97}
            blurToFocus={true}
            colorShiftOnHover={false}
          />
        </div>
      ) : (
        <div className="p-8 rounded-2xl border border-dashed border-gray-200 dark:border-white/10 text-center text-xs font-mono text-gray-400">
          No Instagram posts found.
        </div>
      )}
    </section>
  );
}