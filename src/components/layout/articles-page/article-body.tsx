import markdownStyles from "@/components/css/markdown-styles.module.css";

type Props = {
  content: string;
};

export function ArticleBody({ content }: Props) {
  return (
    <div className="prose dark:prose-dark prose-2xl mx-auto">
      <div
        className={markdownStyles["markdown"]}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}
