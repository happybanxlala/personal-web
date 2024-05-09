import Avatar from "@/components/ui/avatar";
import CoverImage from "@/components/ui/cover-image";
import { getUser } from "@/lib/userApi";

type Props = {
  title: string;
  coverImage?: string;
  date: string;
  author?: string;
};

export function ArticleHeader({ title, coverImage, date, author }: Props) {

  const user = getUser(author);//avatar

  return (
    <>
      <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight md:leading-none mb-12 text-center md:text-left">
        {title}
      </h2>
      <div className="hidden md:block md:mb-12">
        <Avatar name={user.name} src={user.iconImg} />
      </div>
      <div className="mb-8 md:mb-16 sm:mx-0">
        <CoverImage title={title} src={coverImage} />
      </div>
      <div className="max-w-2xl mx-auto">
        <div className="block md:hidden mb-6">
          <Avatar name={user.name} src={user.iconImg} />
        </div>
        <div className="mb-6 text-lg">{date}</div>
      </div>
    </>
  );
}
