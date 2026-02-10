import { motion } from 'motion/react';
import { ArrowRight, TrendingUp, Shield, Clock, LogOut } from 'lucide-react';
import { useAuthStore } from '../state/authStore';
import { useTransactionStore } from '../state/transactionStore';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { user, logout } = useAuthStore();
  const { reset } = useTransactionStore();

  const handlePayClick = () => {
    reset(); // Reset transaction state
    onNavigate('pay');
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-2xl tracking-wide">
          Welcome back, <span className="text-blue-400">{user?.name || 'User'}</span>
        </h1>
        <p className="text-sm text-blue-300/60 tracking-wide">
          Your transactions are protected by DeepBlue AI
        </p>
      </div>

      {/* Quick Action - Pay */}
      <motion.button
        onClick={handlePayClick}
        className="w-full p-6 rounded-xl glass-light flex items-center justify-between group"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-left">
            <h3 className="text-lg tracking-wide">Send Money</h3>
            <p className="text-xs text-blue-300/60 tracking-wide">
              Make a secure UPI payment
            </p>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-blue-400 transition-transform group-hover:translate-x-1" />
      </motion.button>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <motion.div
          className="glass-light rounded-lg p-4 space-y-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <p className="text-xs text-blue-300/60 tracking-wide">This Month</p>
            <p className="text-lg tracking-wide">$0</p>
          </div>
        </motion.div>

        <motion.div
          className="glass-light rounded-lg p-4 space-y-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
            <Shield className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-blue-300/60 tracking-wide">Protected</p>
            <p className="text-lg tracking-wide">100%</p>
          </div>
        </motion.div>

        <motion.div
          className="glass-light rounded-lg p-4 space-y-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-blue-300/60 tracking-wide">Avg Time</p>
            <p className="text-lg tracking-wide">3s</p>
          </div>
        </motion.div>
      </div>

      {/* Security Status */}
      <motion.div
        className="glass-light rounded-lg p-4 space-y-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm tracking-wide">Security Status</h3>
          <span className="text-xs text-green-400 tracking-wide">Active</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-blue-300/60 tracking-wide">AI Protection</span>
            <span className="text-green-400">✓ Enabled</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-blue-300/60 tracking-wide">PIN Security</span>
            <span className="text-green-400">✓ Active</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-blue-300/60 tracking-wide">Behavioral Analysis</span>
            <span className="text-green-400">✓ Running</span>
          </div>
        </div>
      </motion.div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          onClick={() => onNavigate('history')}
          className="glass-light rounded-lg p-4 text-left space-y-1"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <p className="text-sm tracking-wide">Transaction History</p>
          <p className="text-xs text-blue-300/60 tracking-wide">View all payments</p>
        </motion.button>

        <motion.button
          onClick={() => onNavigate('profile')}
          className="glass-light rounded-lg p-4 text-left space-y-1"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <p className="text-sm tracking-wide">Profile & Settings</p>
          <p className="text-xs text-blue-300/60 tracking-wide">Manage account</p>
        </motion.button>
      </div>

      {/* Logout Button */}
      <motion.button
        onClick={handleLogout}
        className="w-full glass-light rounded-lg p-4 flex items-center justify-center gap-2 text-red-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <LogOut className="w-5 h-5" />
        <span className="tracking-wide">Logout</span>
      </motion.button>
    </motion.div>
  );
}
