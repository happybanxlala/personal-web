type Props = {
  content: string;
};

export function ArticleBody({ content }: Props) {
  return (
    <div className="max-w-2xl mx-auto whitespace-pre-line">
      <div
        // className={markdownStyles["markdown"]}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}
