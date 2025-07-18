import { PortableText, type SanityDocument } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { client } from "@/sanity/client";

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]`;

const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? imageUrlBuilder({ projectId, dataset }).image(source)
    : null;

const options = { next: { revalidate: 30 } };

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await client.fetch<SanityDocument>(POST_QUERY, await params, options);

  return (
    <main>  
      <div>
        <p className="text-neutral-200 text-xl mb-1 ">{post.title}</p>
        {post.description && ( 
          <p className="text-neutral-300 text-base mb-5 ">{post.description}</p>
        )}
      </div>
      {post.images?.map((image: SanityImageSource, index: number) => {
        const postImageUrl = urlFor(image)?.url();
        return (
          postImageUrl && (
            <img
              key={index}
              src={postImageUrl}
              alt={`Image ${index + 1} of ${post.title}`}
              className="aspect-video mb-4"
            />
          )
        );
      })}
    </main>
  );
}
