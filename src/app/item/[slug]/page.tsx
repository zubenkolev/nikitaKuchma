import { PortableText, type SanityDocument } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { client } from "@/sanity/client";
import Title from "@/components/ui/Title";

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
  const post = await client.fetch<SanityDocument>(
    POST_QUERY,
    await params,
    options,
  );

  return (
    <main className="max-w-7xl mx-auto px-8 pt-32">
      <div className="flex flex-col gap-2">
        <Title>{post.title}</Title>
        {post.description && (
          <p className="text-[#c4c4c4] text-lg mb-5 ">{post.description}</p>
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
              className=" mb-4"
            />
          )
        );
      })}
    </main>
  );
}
