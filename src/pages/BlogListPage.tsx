import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogPosts } from '@/config/blog-posts';
import { Card, CardContent } from '@/components/ui/card';

export default function BlogListPage() {
  return (
    <>
      <Helmet>
        <title>Calculator Blog — Guides & Tips | CalcVerse</title>
        <meta name="description" content="Learn about EMI calculation, SIP investment, GST in India and more. Expert guides and tips for financial planning." />
      </Helmet>
      <div className="container py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Blog</h1>
        <div className="grid gap-4">
          {blogPosts.map(post => (
            <Link key={post.slug} to={`/blog/${post.slug}`}>
              <Card className="hover:border-primary/50 hover:shadow-md transition-all">
                <CardContent className="p-5">
                  <div className="text-xs text-muted-foreground mb-1">{post.publishedDate} · {post.category}</div>
                  <h2 className="font-semibold text-lg mb-1">{post.title}</h2>
                  <p className="text-sm text-muted-foreground">{post.metaDescription}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
