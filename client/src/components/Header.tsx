import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Flower2, Search, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import type { CartItem, Product } from "@shared/schema";
import { SiTelegram } from "react-icons/si";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CartItemWithProduct extends CartItem {
  product: Product;
}

export function Header({ onCartClick }: { onCartClick: () => void }) {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [location] = useLocation();

  const { data: cartItems = [] } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
    enabled: isAuthenticated,
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 -ml-2 rounded-md transition-transform" data-testid="link-home">
          <Flower2 className="h-6 w-6 text-primary" />
          <span className="font-serif text-xl font-semibold text-foreground">FlowerShop</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link 
            href="/" 
            className={`text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-all ${location === "/" ? "text-primary" : "text-muted-foreground"}`}
            data-testid="link-catalog"
          >
            Каталог
          </Link>
          {isAdmin && (
            <Link 
              href="/admin" 
              className={`text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-all ${location === "/admin" ? "text-primary" : "text-muted-foreground"}`}
              data-testid="link-admin"
            >
              Админ-панель
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2">
          {user?.telegramUsername && (
            <Badge variant="secondary" className="gap-1 hidden sm:flex" data-testid="badge-telegram-connected">
              <SiTelegram className="h-3 w-3" />
              <span className="text-xs">@{user.telegramUsername}</span>
            </Badge>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={onCartClick}
            className="relative"
            data-testid="button-cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                data-testid="badge-cart-count"
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-user-menu">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || "User"} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user?.firstName?.[0] || user?.email?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center gap-2 p-2">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || "User"} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user?.firstName?.[0] || user?.email?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="text-sm font-medium" data-testid="text-user-name">
                      {user?.firstName || user?.email}
                    </p>
                    {user?.email && (
                      <p className="text-xs text-muted-foreground" data-testid="text-user-email">{user.email}</p>
                    )}
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
                  <LogOut className="mr-2 h-4 w-4" />
                  Выйти
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={handleLogin} variant="default" size="sm" data-testid="button-login">
              <User className="mr-2 h-4 w-4" />
              Войти
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
