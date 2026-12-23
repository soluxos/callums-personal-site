const ROLES = [
  {
    title: "Senior Product Designer",
    place: "Acquia",
    length: "1 year",
    body: [
      "I’m currently leading two design projects at Acquia. One is to do with AI, the other is about the unification of Acquia’s products. Before these projects I was leading the design of Drupal Canvas, the largest Drupal initiative in years. As a product designer, I create intuitive digital experiences in deeply complex problem spaces.",
    ],
  },
  {
    title: "Senior Software Engineer",
    place: "Acquia",
    length: "6 years, 3 months",
    body: [
      "There’s way more to this story than what I’m about to write. For this role I initially joined as ‘Head of training’ for a low-code site building tool in Drupal. But this was for the startup that was acquired by Acquia. In this role I’ve designed websites, designed new features for our product, pitched to and trained customers, taught design systems, and worked as part of a two man team to migrate a 150k line of code Angular app to React.",
      "There’s also been a couple of insane stories like building a project over a weekend that lead to us being acquired. Building an entire website on stage at Acquia Engage. Or recording me building an entire website in a day to land a new customer.",
    ],
  },
  {
    title: "Front-end Web Designer",
    place: "We Make Websites",
    length: "4 months",
    body: [
      <>
        Okay, it may look like I’ve not stuck at this job long, but it didn’t stop me having a
        brilliant impact. In this job I worked on multiple Shopify websites. I helped design new
        features, and I worked on developing them too. I designed{" "}
        <a
          href="https://unionroasted.com"
          className="text-ink underline decoration-black/20 underline-offset-[0.2em] transition-[text-decoration-color,opacity] duration-150 hover:decoration-current active:opacity-55"
        >
          one of my favourite sites I’ve ever worked on
        </a>{" "}
        and before leaving I was awarded with employee of the month (I still have the trophy to
        prove it).
      </>,
    ],
  },
  {
    title: "UI/UX Designer & Developer",
    place: "Pragmatic",
    length: "1 year, 11 months",
    body: [
      "I moved to this company originally as a developer. I was experienced with WordPress, and I helped create some brilliant websites using PHP, Advanced Custom Fields, and good ol’ front-end development. After doing this for around a year, I moved to the design team, as I worked with design outside of my day job. From here I worked with the likes of Bacardi on some fundamental UX work, still used today on all of their websites.",
    ],
  },
  {
    title: "Web Developer",
    place: "UnitedUS",
    length: "6 years, 3 months",
    body: [
      "My first job out of University! Here I worked on some incredible sites for small and large businesses alike. Here I worked on full-stack WordPress development (not divi builder, don’t worry). Here I was shown how important good design was in making brilliant websites. This was a perfect place to start my career.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="flex flex-col gap-8">
      <h2 className="text-[12px] text-subtle">Experience</h2>
      <ul className="flex flex-col gap-10">
        {ROLES.map(({ title, place, length, body }) => (
          <li key={title} className="grid gap-3 md:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <h3>{title}</h3>
              <p className="text-[12px] text-muted">
                {place}&ensp;·&ensp;{length}
              </p>
            </div>
            <div className="flex max-w-[588px] flex-col gap-4 leading-[1.56] text-muted md:col-span-2">
              {body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
