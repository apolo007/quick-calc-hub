import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getBlogPostBySlug } from '@/config/blog-posts';
import { getCalculatorBySlug } from '@/lib/calculator-registry';
import { ChevronRight } from 'lucide-react';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug || '');

  if (!post) return <div className="container py-12 text-center">Blog post not found.</div>;

  const related = post.relatedCalculators.map(s => getCalculatorBySlug(s)).filter(Boolean);

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return null; // skip h1, we render it separately
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold mt-8 mb-3">{line.slice(3)}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-semibold mt-6 mb-2">{line.slice(4)}</h3>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 text-muted-foreground">{line.slice(2)}</li>;
      if (line.startsWith('|')) return <p key={i} className="font-mono text-sm text-muted-foreground">{line}</p>;
      if (line.startsWith('**')) return <p key={i} className="font-semibold my-2">{line.replace(/\*\*/g, '')}</p>;
      if (line.trim() === '') return <br key={i} />;
      const rendered = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary hover:underline">$1</a>');
      return <p key={i} className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: rendered }} />;
    });
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | CalcVerse</title>
        <meta name="description" content={post.metaDescription} />
      </Helmet>
      <div className="container py-8 max-w-3xl">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/blog" className="hover:text-foreground">Blog</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground line-clamp-1">{post.title}</span>
        </nav>
        <div className="text-xs text-muted-foreground mb-2">{post.publishedDate}</div>
        <h1 className="text-3xl font-bold mb-6">{post.title}</h1>
        <div className="prose-sm">{renderContent(post.content)}</div>

        {related.length > 0 && (
          <div className="mt-12 pt-8 border-t">
            <h2 className="text-xl font-bold mb-4">Related Calculators</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map(c => c && (
                <Link key={c.slug} to={`/calculator/${c.slug}`} className="border rounded-lg p-4 hover:border-primary/50 transition-colors">
                  <div className="font-medium text-sm">{c.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.description}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
