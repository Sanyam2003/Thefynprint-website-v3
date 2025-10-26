import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageCircle, Eye } from "lucide-react";
import { useState } from "react";

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const allArticles = [
    {
      id: 1,
      category: "Credit card",
      categorySlug: "credit-card",
      title: "Mastering Your Money: Understanding the Real Value of Credit Card Rewards",
      excerpt: "Credit card rewards are perhaps one of the most ignored topics in personal finance, but understanding them can genuinely help you save a lot of money....",
      author: "Vedant Vichare",
      date: "24/10/2025",
      comments: 1,
      views: 125,
      categoryColor: "bg-blue-500"
    },
    {
      id: 2,
      category: "Will and Estate Planning",
      categorySlug: "estate",
      title: "Step-by-Step Guide to Writing a Valid Will in India",
      excerpt: "How to ensure your wishes live on, legally and peacefully. Writing a Will is one of those things most people know they should do yet they delay it for...",
      author: "Bhushan Patil",
      date: "23/10/2025",
      comments: 3,
      views: 378,
      categoryColor: "bg-purple-500"
    },
    {
      id: 3,
      category: "Investment",
      categorySlug: "investment",
      title: "The story of Microcaps: Where the big money often hides",
      excerpt: "Did you know that Titan's market cap was just Rs 200 Crore in 1993? Today it's worth Rs 3.5 Lakh Crore. Understanding microcaps can unlock...",
      author: "Ankit Kanodia",
      date: "23/10/2025",
      comments: 2,
      views: 476,
      categoryColor: "bg-green-500"
    },
    {
      id: 4,
      category: "Taxation",
      categorySlug: "taxation",
      title: "Tax Saving Strategies for Salaried Employees",
      excerpt: "Maximize your tax savings with these proven strategies. Learn about deductions, exemptions, and smart planning techniques...",
      author: "Priya Sharma",
      date: "22/10/2025",
      comments: 5,
      views: 542,
      categoryColor: "bg-orange-500"
    },
    {
      id: 5,
      category: "Employee Provident Fund (EPFO)",
      categorySlug: "epf",
      title: "Understanding Your EPF: A Complete Guide",
      excerpt: "Everything you need to know about Employee Provident Fund - contributions, withdrawals, and maximizing returns...",
      author: "Rahul Mehta",
      date: "21/10/2025",
      comments: 7,
      views: 689,
      categoryColor: "bg-indigo-500"
    },
    {
      id: 6,
      category: "Real Estate",
      categorySlug: "real-estate",
      title: "First Time Home Buyer's Guide",
      excerpt: "Navigate the real estate market with confidence. Learn about home loans, legal checks, and smart buying strategies...",
      author: "Neha Gupta",
      date: "20/10/2025",
      comments: 4,
      views: 423,
      categoryColor: "bg-pink-500"
    }
  ];

  const articles = selectedCategory === "all" 
    ? allArticles 
    : allArticles.filter(article => article.categorySlug === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-accent/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">
                Categories
              </h1>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[180px]" data-testid="select-category">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="credit-card">Credit Card</SelectItem>
                      <SelectItem value="estate">Will & Estate</SelectItem>
                      <SelectItem value="investment">Investment</SelectItem>
                      <SelectItem value="taxation">Taxation</SelectItem>
                      <SelectItem value="epf">EPF</SelectItem>
                      <SelectItem value="real-estate">Real Estate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-sm text-muted-foreground" data-testid="text-article-count">
                  Showing {articles.length} articles
                </p>
              </div>

              <div className="space-y-6">
                {articles.map((article) => (
                  <Card 
                    key={article.id} 
                    className="hover-elevate transition-all duration-200 cursor-pointer"
                    data-testid={`card-article-${article.id}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <Badge 
                            variant="secondary" 
                            className="mb-3"
                            data-testid={`badge-category-${article.id}`}
                          >
                            {article.category}
                          </Badge>
                          
                          <h3 className="text-xl sm:text-2xl font-semibold mb-3 leading-tight hover:text-primary transition-colors">
                            {article.title}
                          </h3>
                          
                          <p className="text-muted-foreground leading-relaxed mb-4">
                            {article.excerpt}
                          </p>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">{article.author}</span>
                            <span>{article.date}</span>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1">
                                <MessageCircle className="w-4 h-4" />
                                <span>{article.comments}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                <span>{article.views}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button variant="outline" size="lg" data-testid="button-load-more">
                  Load More Articles
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
