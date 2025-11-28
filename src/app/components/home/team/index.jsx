import Link from 'next/link';
import Image from 'next/image';

export default function Index() {
  const cards = [
    {
      image: 'https://api.dicebear.com/8.x/lorelei/svg?&backgroundColor=38bdf8',
      title: 'Michael Jackson',
      position: 'CEO',
      content:
        'Donec consequat tortor risus, at auctor felis consequat a. Donec quis dolor sem. Sed sollicitudin magna in hendrerit pulvinar. Vestibulum non quam velit.',
    },
    {
      image: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Baby&backgroundColor=38bdf8',
      title: 'Oprah Winfrey',
      position: 'Head of Development',
      content:
        'Donec consequat tortor risus, at auctor felis consequat a. Donec quis dolor sem. Sed sollicitudin magna in hendrerit pulvinar. Vestibulum non quam velit.',
    },
    {
      image: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Charlie&backgroundColor=38bdf8',
      title: 'Leonardo',
      position: 'Head of Operations',
      content:
        'Donec consequat tortor risus, at auctor felis consequat a. Donec quis dolor sem. Sed sollicitudin magna in hendrerit pulvinar. Vestibulum non quam velit.',
    },
    {
      image: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Pepper&backgroundColor=38bdf8',
      title: 'Jerry Seinfeld',
      position: 'Head of Development',
      content:
        'Donec consequat tortor risus, at auctor felis consequat a. Donec quis dolor sem. Sed sollicitudin magna in hendrerit pulvinar. Vestibulum non quam velit.',
    },
  ];

  return (
    <section className="bg-gray-50 py-20 dark:bg-slate-900 dark:text-slate-100">
      <div className="container mx-auto xl:max-w-[1200px]">
        <div className="mx-auto mb-12 max-w-lg text-center">
          <span className="inline-block rounded-xl bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
            Our Team
          </span>
          <h2 className="font-heading mb-4 mt-2 text-3xl font-bold md:text-4xl">
            Meet our awesome team
          </h2>
          <p className="leading-loose text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed luctus
            eget justo et iaculis.
          </p>
        </div>

        <div className="flex flex-wrap">
          {cards.map((card, index) => (
            <div key={index} className="w-full py-5 md:w-1/2 md:px-5">
              <div className="rounded bg-white px-6 py-10 shadow dark:bg-slate-800">
                <div className="mb-4 flex items-center">
                  <Image
                    className="h-16 w-16 rounded-full object-cover"
                    src={card.image}
                    alt={card.title}
                    width={64}
                    height={64}
                  />
                  <div className="pl-4">
                    <p className="text-lg font-bold">{card.title}</p>
                    <p className="text-blue-600">{card.position}</p>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-loose text-gray-400">
                  {card.content}
                </p>
                <div className="flex space-x-2">
                  <Link href="/">
                    <Image src="/img/home/icons/facebook-blue.svg" alt="Facebook" width={20} height={20} />
                  </Link>
                  <Link href="/">
                    <Image src="/img/home/icons/instagram-blue.svg" alt="Instagram" width={20} height={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}