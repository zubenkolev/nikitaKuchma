import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import Item from "@/components/Item";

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

export default async function IndexPage() {
  const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY, {}, options);

  return (
    <main>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
    </main>
  );
}
