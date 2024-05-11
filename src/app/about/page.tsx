// TODO
import Link from "next/link";

export default function About() {
  return (
    <>
      <div className="prose max-w-none dark:prose-dark lg:prose-lg">
        {/*<p>*/}
        {/*  Hi, my name is <b>Zhou Zihang</b>. I'm a computer science student now.*/}
        {/*</p>*/}

        <h2>Travel Journey</h2>
        <p>
          I love traveling.
          <br />
          You can find my photo travelogues, as well as VLOGs, under my
          {` `}
          <Link href="/circel-trek/taiwan">Travel Tag.</Link>
        </p>

        <h2>My Shelf</h2>
        <b>Books & Movies</b>
        <p>
          I watch and read all kinds of stuff.
          <br />
          You can see what I'm watching or reading recently at{` `}
          <Link href="/library">Library Page.</Link>
        </p>
        <b>Music</b>
        <p>
          I listen to music all the time.
          <br />
          You can see what I'm listening recently at{` `}
          <Link href="/music">Music Page.</Link>
        </p>

        <h2>About This Site</h2>
        <div>
          <div>
            It's hosted on <a href="https://vercel.com">Vercel</a> and built with{' '}
            <a href="https://nextjs.org">
              <i className="inline-block">
              </i>
            </a>{' '}
            and{' '}
            <a href="https://tailwindcss.com">
              <i className="inline-block">
              </i>
            </a>
            <br />I started it with my previous{' '}
            <a href="https://github.com/acsoto/soto-blog-gatsby">Gatsby version</a> and{' '}
            <a href="https://github.com/timlrx/tailwind-nextjs-starter-blog">
              Tailwind Nextjs Starter Blog
            </a>
            .
            <br />
            If you are finding inspiration, you can see my these 2 posts about this site.
            <ul>
              <li>
                <Link href="posts/202301/front-end-learning-and-gatsby">About Gatsby</Link>
              </li>
              <li>
                <Link href="posts/202301/moving-to-nextjs">About NextJS</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}