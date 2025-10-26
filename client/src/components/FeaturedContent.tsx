import { Card, CardContent } from "@/components/ui/card";
import { Eye, ThumbsUp } from "lucide-react";

export default function FeaturedContent() {
  // const articles = [
  //   {
  //     image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&auto=format&fit=crop",
  //     badge: "Credit Card",
  //     title: "Mastering Your Money: Understanding the Real Value of Credit Card Rewards",
  //     description: "Credit card rewards are perhaps one of the most ignored topics in personal finance, but understanding them can genuinely help you save a lot of money...",
  //     likes: 1,
  //     views: 123
  //   },
  //   {
  //     image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop",
  //     badge: "Will & Estate Planning",
  //     title: "Step-by-Step Guide to Writing a Valid Will in India",
  //     description: "How to ensure your wishes live on, legally and peacefully. Writing a Will is one of those things most people know they should do yet they delay it for...",
  //     likes: 3,
  //     views: 374
  //   },
  //   {
  //     image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop",
  //     badge: "Investment",
  //     title: "The story of Microcaps: Where the big money often hides",
  //     description: "Did you know that Titan's market cap was just Rs 200 Crore in 1993? Today it's worth Rs 3.5 Lakh Crore. Understanding microcaps can unlock hidden opportunities...",
  //     likes: 2,
  //     views: 475
  //   }
  // ];

  // return (
    // <section className="py-16 sm:py-20 bg-accent/5">
    //   <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    //     <div className="text-center mb-12">
    //       <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
    //         Start Learning Today
    //       </h2>
    //       <p className="text-lg text-muted-foreground">
    //         Bite-sized content to begin your financial journey
    //       </p>
    //     </div>
    //
    //     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
    //       {articles.map((article, idx) => (
    //         <Card key={idx} className="overflow-hidden hover-elevate transition-all duration-200 cursor-pointer group" data-testid={`card-article-${idx}`}>
    //           <div className="relative overflow-hidden">
    //             <img
    //               src={article.image}
    //               alt={article.title}
    //               className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
    //             />
    //             <div className="absolute top-3 left-3">
    //               <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
    //                 {article.badge}
    //               </span>
    //             </div>
    //           </div>
    //           <CardContent className="p-6">
    //             <h3 className="font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">
    //               {article.title}
    //             </h3>
    //             <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
    //               {article.description}
    //             </p>
    //             <div className="flex items-center gap-4 text-sm text-muted-foreground">
    //               <div className="flex items-center gap-1">
    //                 <ThumbsUp className="w-4 h-4" />
    //                 <span>{article.likes}</span>
    //               </div>
    //               <div className="flex items-center gap-1">
    //                 <Eye className="w-4 h-4" />
    //                 <span>{article.views}</span>
    //               </div>
    //             </div>
    //           </CardContent>
    //         </Card>
    //       ))}
    //     </div>
    //   </div>
    // </section>
    return null;
}
