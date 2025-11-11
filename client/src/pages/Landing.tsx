import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ShoppingCart } from "@/components/ShoppingCart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import { ArrowRight, Sparkles, Heart, TrendingUp, Search } from "lucide-react";
import heroImage from "@assets/generated_images/Flower_shop_hero_banner_0e0d7ce6.png";
import floristImage from "@assets/generated_images/Florist_arranging_flowers_craft_22956b35.png";

export default function Landing() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const categories = ["Розы", "Тюльпаны", "Лилии", "Пионы", "Микс", "Сухоцветы"];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header onCartClick={() => setIsCartOpen(true)} />
      
      <main className="flex-1">
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Flower shop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
          </div>
          
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg" data-testid="text-hero-title">
              Свежие цветы с доставкой
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
              Премиум букеты от профессиональных флористов. Качество, свежесть и внимание к деталям в каждой композиции.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="default"
                className="text-lg px-8 bg-primary border-2 border-primary-border backdrop-blur-sm"
                onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-hero-catalog"
              >
                Смотреть каталог
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 bg-background/20 backdrop-blur-sm border-2 text-white hover:bg-background/30"
                data-testid="button-hero-about"
              >
                О нас
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 text-center hover-elevate transition-all">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">Свежесть</h3>
                <p className="text-sm text-muted-foreground">
                  Только свежие цветы от проверенных поставщиков
                </p>
              </Card>
              <Card className="p-8 text-center hover-elevate transition-all">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">С любовью</h3>
                <p className="text-sm text-muted-foreground">
                  Каждый букет создается с особым вниманием к деталям
                </p>
              </Card>
              <Card className="p-8 text-center hover-elevate transition-all">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">Качество</h3>
                <p className="text-sm text-muted-foreground">
                  Профессиональные флористы с многолетним опытом
                </p>
              </Card>
            </div>
          </div>
        </section>

        {featuredProducts.length > 0 && (
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <h2 className="font-serif text-4xl font-bold mb-4">Хиты продаж</h2>
                <p className="text-muted-foreground text-lg">
                  Самые популярные букеты этого месяца
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="catalog" className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-bold mb-4">Наш каталог</h2>
              <p className="text-muted-foreground text-lg">
                Выберите идеальный букет для любого случая
              </p>
            </div>

            <div className="mb-8 space-y-6">
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Поиск по названию..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12"
                  data-testid="input-search"
                />
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                  size="sm"
                  data-testid="button-category-all"
                >
                  Все
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    size="sm"
                    data-testid={`button-category-${category}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <Card key={i} className="overflow-hidden animate-pulse">
                    <div className="aspect-[3/4] bg-muted" />
                    <div className="p-6 space-y-3">
                      <div className="h-6 bg-muted rounded w-3/4" />
                      <div className="h-4 bg-muted rounded w-full" />
                      <div className="h-8 bg-muted rounded w-1/2" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Товары не найдены</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={floristImage}
              alt="Florist"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl font-bold text-white mb-6">
              Профессиональная флористика
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Мы создаем уникальные композиции, которые передают ваши чувства и эмоции. 
              Каждый букет - это произведение искусства, созданное с любовью и вниманием к деталям.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
