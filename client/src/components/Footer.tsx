import { Flower2, Mail } from "lucide-react";
import { SiTelegram, SiInstagram, SiFacebook } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      toast({
        title: "Неверный email",
        description: "Пожалуйста, введите корректный email адрес",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Успешно!",
      description: "Вы подписались на рассылку новостей",
    });
    setEmail("");
  };

  return (
    <footer className="border-t bg-card mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Flower2 className="h-6 w-6 text-primary" />
              <span className="font-serif text-xl font-semibold">FlowerShop</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Премиум доставка свежих цветов и букетов. Качественные композиции от профессиональных флористов.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-social-telegram">
                <SiTelegram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-instagram">
                <SiInstagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-facebook">
                <SiFacebook className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Категории</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Розы</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Тюльпаны</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Лилии</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Пионы</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Микс букеты</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Информация</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Доставка</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Оплата</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Подписка на новости</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Получайте новости о специальных предложениях и новинках
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="Ваш email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background"
                data-testid="input-newsletter-email"
              />
              <Button type="submit" variant="default" className="w-full" data-testid="button-newsletter-subscribe">
                <Mail className="mr-2 h-4 w-4" />
                Подписаться
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2024 FlowerShop. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
