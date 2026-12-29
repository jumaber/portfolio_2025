import { Reveal } from "../other/Reveal";

export function About({
  aboutTitle,
  aboutDescription,
  aboutPortrait,
}) {
  return (
    <section id="about" className="flex flex-col w-full pt-20 md:pt-02 ">
      <Reveal>
        <div className="text-h2 blue pb-4 md:pb-6">{aboutTitle}</div>
      </Reveal>
      <div className="flex flex-col items-start w-full md:flex-row gap-10">
        <Reveal className="paragraph lg:max-w-[600px]">
          {aboutDescription?.blocks?.map((block, index) => {
            switch (block.type) {
              case "paragraph":
                return (
                  <p
                    key={index}
                    dangerouslySetInnerHTML={{ __html: block.data.text }}
                    className="paragraph pt-4"
                  />
                );
              case "header":
                return (
                  <h2 key={index} className="text-h2 pt-4">
                    {block.data.text}
                  </h2>
                );
              default:
                return null;
            }
          })}
        </Reveal>
        <Reveal delay={150} className="portrait w-full md:w-72 md:shrink-0 md:sticky md:top-24 mt-7">
        <img
          src={aboutPortrait}
          alt="Julia Mari Bernaus"
          className="w-full h-auto object-contain"
        />
        </Reveal>
      </div>
    </section>
  );
}
