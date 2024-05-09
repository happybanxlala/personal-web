import Avatar from "@/components/ui/avatar";
import CoverImage from "@/components/ui/cover-image";
import { getUser } from "@/lib/userApi";
import Link from "next/link";

type Props = {
  title: string;
  coverImage?: string;
  date: string;
  excerpt: string;
  author?: string;
  topic_id: number;
  slug: string;
};

export default function ArticlePreview({
  title,
  topic_id,
  coverImage,
  date,
  author,
  excerpt,
  slug,
}: Props) {

  const user = getUser(author); //avatar
  const url = (topic_id == 1 ? 'taiwan/' : 'articles/') + slug; // HARD

  return (
    <div>
      <div className="mb-5">
        <CoverImage url={url} title={title} src={coverImage} />
      </div>
      <h3 className="text-3xl mb-3 leading-snug">
        <Link href={url} className="hover:underline">
          {title}
        </Link>
      </h3>
      <div className="text-lg mb-4">{date}</div>
      <p className="text-lg leading-relaxed mb-4 whitespace-pre-line">{excerpt}</p>
      <Avatar name={user.name} src={user.iconImg} />
    </div>
  );
}
