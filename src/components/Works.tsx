import React from "react";
import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import Item from "@/components/Item";
import Title from "./ui/Title";

async function Works() {
  const POSTS_QUERY = `*[
    _type == "post" 
    && defined(slug.current)
    && defined(images)
  ]|order(publishedAt desc)[0...12]{_id, title, slug, publishedAt, images}`;

  const { projectId, dataset } = client.config();
  const urlFor = (source: SanityImageSource) =>
    projectId && dataset
      ? imageUrlBuilder({ projectId, dataset }).image(source)
      : null;

  const options = { next: { revalidate: 30 } };
  const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY, {}, options);

  return (
    <section className="bg-[#181817] w-full py-16 sm:py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 py-10 md:py-16">
          <div className="w-full md:w-1/2">
            <Title>Recent Works</Title>
          </div>

          <div className="w-full md:w-1/2 md:flex md:justify-end">
            <p className="text-[#8e8e8d] text-base sm:text-lg md:text-xl">
              2022–2026
            </p>
          </div>
        </div>

        <ul
          className="grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          gap-4 sm:gap-5 md:gap-6
        "
        >
          {posts.map((post) => {
            const postImageUrl = post.images?.[0]
              ? urlFor(post.images[0])?.url()
              : null;

            return (
              <Item
                key={post._id}
                link={post.slug.current}
                title={post.title}
                img={postImageUrl}
              />
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Works;
