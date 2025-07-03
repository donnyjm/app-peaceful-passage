import { Heart } from "lucide-react";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
}

interface HeaderProps {
  user?: User;
}

export default function Header({ user }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-semibold text-foreground">Peaceful Passage</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <div className="text-sm text-muted-foreground">
                  {user.firstName} {user.lastName}
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user.firstName.charAt(0)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
