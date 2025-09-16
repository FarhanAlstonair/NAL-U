import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, ArrowRight, TrendingUp, BookOpen } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";

export function KnowledgeHub() {
  const navigate = useNavigate();
  const blogPosts = [
    {
      id: 1,
      title: "Complete Guide to Home Loans in 2024",
      excerpt: "Everything you need to know about getting the best home loan rates and terms in the current market.",
      image: "https://images.unsplash.com/photo-1664892798972-079f15663b16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY3OTY5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Finance",
      readTime: "8 min read",
      publishedAt: "2 days ago",
      trending: true,
    },
    {
      id: 2,
      title: "Real Estate Investment Strategies for Beginners",
      excerpt: "Learn the fundamentals of real estate investment and how to build a profitable property portfolio.",
      image: "https://images.unsplash.com/photo-1635108199395-8cd24af60af1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwcHJvcGVydHklMjBleHRlcmlvcnxlbnwxfHx8fDE3NTY3OTY5ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Investment",
      readTime: "12 min read",
      publishedAt: "1 week ago",
      trending: false,
    },
    {
      id: 3,
      title: "Top 10 Localities in Mumbai for First-time Buyers",
      excerpt: "Discover the best neighborhoods in Mumbai that offer great value for money for first-time homebuyers.",
      image: "https://images.unsplash.com/photo-1754797007288-cfa09b51b056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBidWlsZGluZyUyMHNreWxpbmUlMjBjaXR5fGVufDF8fHx8MTc1Njc5Njk4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Location Guide",
      readTime: "6 min read",
      publishedAt: "3 days ago",
      trending: true,
    },
    {
      id: 4,
      title: "Legal Checklist for Property Purchase",
      excerpt: "Essential legal documents and verification steps to ensure a safe property transaction.",
      image: "https://images.unsplash.com/photo-1668911494481-1643ee3e1235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwaG9tZSUyMHByb3BlcnR5fGVufDF8fHx8MTc1Njc5Njk4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Legal",
      readTime: "10 min read",
      publishedAt: "5 days ago",
      trending: false,
    },
  ];

  return (
    <section className="py-16 bg-[#F5F5F5]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Blogs</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay informed with expert insights, market trends, and comprehensive guides from real estate professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post) => (
            <Card key={post.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge className="bg-[#0056D2] text-white text-xs">{post.category}</Badge>
                  {post.trending && (
                    <Badge className="bg-[#00BFA6] text-white text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                </div>
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {post.readTime}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {post.publishedAt}
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full group" onClick={() => navigate(`/blog/${post.id}`)}>
                  Read More
                  <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}