import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  TestTube,
  Leaf,
  Sprout,
  FileText,
  MapPin,
  MessageSquare,
  Calendar,
  CloudSun,
  Award,
  LogOut,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { logout, getStoredUser } from '@/services/authApi';
import { Button } from '@/components/ui/button';

const Sidebar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const user = getStoredUser();

  const menuItems = [
    { icon: LayoutDashboard, label: t('nav.dashboard'), path: '/dashboard' },
    { icon: TestTube, label: t('nav.soilAnalysis'), path: '/soil-analysis' },
    { icon: Leaf, label: t('nav.plantHealth'), path: '/plant-health' },
    { icon: Sprout, label: t('nav.cropRecommendations'), path: '/crop-recommendations' },
    { icon: Calendar, label: t('nav.calendar'), path: '/calendar' },
    { icon: CloudSun, label: 'Smart Calendar', path: '/smart-calendar' }, // NEW ITEM
    { icon: Award, label: t('nav.sustainability'), path: '/sustainability' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if API call fails
      navigate('/login');
    }
  };

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="bg-sidebar text-sidebar-foreground w-64 min-h-screen p-4 hidden lg:block border-r border-sidebar-border flex flex-col"
    >
      {/* User Info Section */}
      {user && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 pb-4 border-b border-sidebar-border"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-sidebar-accent/50 rounded-lg">
            <div className="p-2 bg-primary/10 rounded-full">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.email}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Navigation Menu */}
      <nav className="space-y-2 flex-1">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <motion.div
              key={item.path}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  isActive && 'bg-sidebar-accent text-sidebar-accent-foreground font-medium shadow-md'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Logout Button at Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-auto pt-4 border-t border-sidebar-border"
      >
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <LogOut className="h-5 w-5" />
          <span className="text-sm">{t('nav.logout')}</span>
        </Button>
      </motion.div>
    </motion.aside>
  );
};

export default Sidebar;