import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

interface ArticleCardProps {
  image: string;
  title: string;
  description: string;
  href: string;
}

function ArticleCard({ image, title, description, href }: ArticleCardProps) {
  return (
    <Link href={href}>
      <Card className="h-full overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={title}
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <CardContent className="p-5">
          <h3 className="text-lg font-semibold text-[#224473] mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-3">
            {description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ArticlesSection() {
  const articles = [
    {
      image: "/images/article1.jpeg",
      title: "How is your car insurance premium calculated?",
      description: "Well its about time that changed, dont you think? Read on to know the components of your car insurance premium, so you can save more, and get smarter along the way!",
      href: "#article1"
    },
    {
      image: "/images/article2.jpeg",
      title: "Going for a vacation. Here are five reasons you need travel insurance",
      description: "That is certainly a nightmare. It is why a travel insurance policy is important. You could be on a domestic or an international holiday. A travel plan will ensure nothing spoils your perfect vacation.",
      href: "#article2"
    },
    {
      image: "/images/article3.jpeg",
      title: "Things To Consider Before Buying Insurance",
      description: "Checkout the list of things that needs to consider before buying insurance to avoid Frauds.",
      href: "#article3"
    }
  ];

  return (
    <section className="py-16 bg-white" id="articles">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#224473] mb-10">
          Related Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <ArticleCard
              key={`article-${index}`}
              image={article.image}
              title={article.title}
              description={article.description}
              href={article.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
