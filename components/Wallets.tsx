
import React, { useState, useEffect } from 'react';
import { useFinance, WalletWithBalance } from '../store/FinanceContext';
import { GlassCard } from './ui/GlassCard';
import { HolographicCard } from './ui/HolographicCard';
import { WalletStack } from './dashboard/WalletStack'; // New Import
import { ICON_MAP } from '../constants';
import { Plus, CreditCard, Landmark, Smartphone, Coins, Edit3, Trash2, ArrowLeftRight, Link2, TrendingDown, ChevronRight, Layers, LayoutGrid, TrendingUp, Eye } from 'lucide-react';
import WalletForm from './WalletForm';
import WalletDetail from './WalletDetail';
import { Wallet } from '../types';
import DynamicDeleteModal from './modals/DynamicDeleteModal';

const Wallets: React.FC = () => {
  const { walletsWithBalances, deleteWallet, formatCurrency, selectedWalletId, setSelectedWalletId, channelTypes, settings } = useFinance();
  const isBN = settings.language === 'BN';
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack');
  const [editingWallet, setEditingWallet] = useState<Wallet | undefined>(undefined);
  const [selectedWallet, setSelectedWallet] = useState<WalletWithBalance | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [activeMobileWalletId, setActiveMobileWalletId] = useState<string | null>(null);

  // Sync internal selection with context
  React.useEffect(() => {
    if (selectedWalletId) {
      const wallet = walletsWithBalances.find(w => w.id === selectedWalletId);
      if (wallet) setSelectedWallet(wallet);
    } else {
      setSelectedWallet(null);
    }
  }, [selectedWalletId, walletsWithBalances]);

  const handleWalletSelect = (wallet: WalletWithBalance) => {
    setSelectedWalletId(wallet.id);
  };

  const handleCloseDetail = () => {
    setSelectedWalletId(null);
  };

  // Automatically open form when editingWallet is set (e.g. from Stack View)
  useEffect(() => {
    if (editingWallet) {
      setShowForm(true);
    }
  }, [editingWallet]);

  const getChannelIcon = (type: string) => {
    const config = channelTypes.find(c => c.id === type);
    if (!config) return <Coins size={16} />;

    // Map specific icons based on the config name
    switch (config.iconName) {
      case 'Landmark': return <Landmark size={16} />;
      case 'CreditCard': return <CreditCard size={16} />;
      case 'Smartphone': return <Smartphone size={16} />;
      default: return <Coins size={16} />;
    }
  };

  const handleEdit = (w: Wallet, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingWallet(w);
    setShowForm(true);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteId(id);
  };

  const confirmDelete = (cascade: boolean) => {
    if (deleteId) {
      deleteWallet(deleteId, cascade);
    }
  };

  const deletingWallet = walletsWithBalances.find(w => w.id === deleteId);

  return (
    <div className="flex flex-col gap-6 pt-4" onClick={() => setActiveMobileWalletId(null)}>
      <div>
        {/* Header Section */}
        <div className="flex justify-between items-center px-1 mb-2">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-main)] transition-colors">
              {isBN ? 'অ্যাকাউন্টস' : 'Accounts'}
            </h1>

            {/* View Toggle */}
            <div className="flex items-center gap-1 p-1 bg-[var(--surface-deep)] rounded-xl border border-[var(--border-glass)]">
              <button
                onClick={() => setViewMode('stack')}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'stack' ? 'bg-[var(--surface-glass)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                title="Stack View"
              >
                <Layers size={16} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[var(--surface-glass)] text-[var(--accent-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                title="Grid View"
              >
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>

          <button
            onClick={() => { setEditingWallet(undefined); setShowForm(true); }}
            className="p-2 rounded-xl shadow-lg shadow-[var(--accent-primary)]/20 active:scale-95 transition-transform text-white hover:opacity-90"
            style={{ backgroundColor: settings.accentColor }}
            aria-label="Add Wallet"
          >
            <Plus size={20} />
          </button>
        </div>

        <p className="text-sm text-[var(--text-muted)] font-medium px-1">
          Manage your sources of funds
        </p>
      </div>

      {/* Modern 3D Stack View */}
      {viewMode === 'stack' ? (
        <div className="px-2 pb-8">
          <WalletStack
            wallets={walletsWithBalances}
            onSelectWallet={handleWalletSelect}
            onEditWallet={setEditingWallet}
            onDeleteWallet={(id) => setDeleteId(id)}
            onAddWallet={() => setShowForm(true)}
          />
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 px-1">
          {walletsWithBalances.map(wallet => (
            <HolographicCard
              key={wallet.id}
              className={`relative overflow-hidden group border transition-all ${wallet.usesPrimaryIncome ? 'border-purple-500/10 bg-purple-500/5' : 'border-[var(--border-glass)]'} bg-[var(--surface-glass)] p-5 rounded-3xl cursor-pointer`}
              onClick={(e) => { e.stopPropagation(); setActiveMobileWalletId(wallet.id); }}
            >
              <div className="absolute top-0 right-0 w-48 h-48 blur-3xl -z-10 opacity-20" style={{ backgroundColor: wallet.color }} />

              {/* Card Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[var(--surface-deep)] text-[var(--text-muted)] border border-[var(--border-glass)] shadow-xl transition-colors" style={{ borderColor: `${wallet.color}40` }}>
                    {getChannelIcon(wallet.icon)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg flex items-center gap-2 text-[var(--text-main)] transition-colors leading-tight">
                      {wallet.name}
                      <ChevronRight size={14} className="text-[var(--text-muted)] group-hover:text-blue-500 transition-colors" />
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      {wallet.isPrimary && <span className="bg-blue-600/20 text-blue-500 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-widest">Primary</span>}
                      {wallet.usesPrimaryIncome && (
                        <span className="bg-purple-600/20 text-purple-400 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-widest flex items-center gap-1">
                          <Link2 size={10} /> Sub
                        </span>
                      )}
                      <span className="text-[var(--text-muted)] text-xs font-medium uppercase tracking-tighter ml-1">{wallet.currency}</span>
                    </div>
                  </div>
                </div>

                <div className={`flex gap-2 transition-all duration-300 transform ${activeMobileWalletId === wallet.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleWalletSelect(wallet); setActiveMobileWalletId(null); }}
                    className="w-9 h-9 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 border border-white/10 text-white transition-all shadow-sm hover:shadow-md backdrop-blur-md"
                    title="View Details"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleEdit(wallet, e); setActiveMobileWalletId(null); }}
                    className="w-9 h-9 flex items-center justify-center rounded-2xl bg-[var(--surface-sunken)] hover:bg-emerald-500/20 active:scale-95 border border-[var(--border-glass)] text-emerald-400 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] backdrop-blur-md"
                    style={{ borderColor: `${wallet.color}40` }}
                    title="Edit Wallet"
                  >
                    <Edit3 size={16} />
                  </button>
                  {!wallet.isPrimary && (
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(wallet.id, e); setActiveMobileWalletId(null); }}
                      className="w-9 h-9 flex items-center justify-center rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 active:scale-95 border border-rose-500/20 text-rose-500 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(244,63,94,0.3)] backdrop-blur-md"
                      title="Delete Wallet"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* Balance */}
              <div className="mb-6">
                <p className="text-sm text-[var(--text-muted)] font-medium mb-1 uppercase tracking-wider">Total Balance</p>
                <p className={`text-3xl font-extrabold tracking-tight transition-all duration-500 ${wallet.usesPrimaryIncome ? 'text-purple-300' : 'text-[var(--text-main)]'}`}>
                  {formatCurrency(wallet.currentBalance, wallet.currency)}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[var(--border-glass)]">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">
                    <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-500"><TrendingUp size={10} /></div>
                    Inflow
                  </div>
                  <p className="text-emerald-500 font-bold text-lg tabular-nums">
                    +{formatCurrency(wallet.totalIncome, wallet.currency)}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">
                    <div className="p-1 rounded-full bg-rose-500/10 text-rose-500"><TrendingDown size={10} /></div>
                    Outflow
                  </div>
                  <p className="text-rose-500 font-bold text-lg tabular-nums">
                    -{formatCurrency(wallet.totalExpenses, wallet.currency)}
                  </p>
                </div>
              </div>

              {/* Linked Channels List - Dynamic & Real-time */}
              {/* Using aggregateChannels ensures we see the recalculated balance including pending transactions */}
              {wallet.aggregateChannels && wallet.aggregateChannels.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[var(--border-glass)]">
                  <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest mb-2">Linked Accounts</p>
                  <div className="grid grid-cols-4 gap-2">
                    {wallet.aggregateChannels.map(channel => {
                      const config = channelTypes.find(c => c.id === channel.type);
                      if (!config) return null;
                      return (
                        <div key={channel.type} className="flex flex-col items-start gap-0.5 p-1.5 bg-[var(--surface-sunken)] border border-[var(--border-glass)] rounded-xl hover:border-blue-500/20 transition-colors overflow-hidden">
                          {/* Top Row: Icon + Name */}
                          <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                            <div className="opacity-70">
                              {(() => {
                                switch (config.iconName) {
                                  case 'Landmark': return <Landmark size={10} />;
                                  case 'CreditCard': return <CreditCard size={10} />;
                                  case 'Smartphone': return <Smartphone size={10} />;
                                  default: return <Coins size={10} />;
                                }
                              })()}
                            </div>
                            <span className="text-[9px] font-bold uppercase tracking-wide opacity-80 truncate block w-full">{config.name}</span>
                          </div>

                          {/* Bottom Row: Balance */}
                          <span className="text-xs font-bold tabular-nums text-[var(--text-main)] truncate block w-full">
                            {formatCurrency(channel.balance, wallet.currency).split('.')[0]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </HolographicCard>
          ))}

          <GlassCard
            onClick={() => { setEditingWallet(undefined); setShowForm(true); }}
            className="border-dashed border-[var(--border-glass)] flex flex-col items-center justify-center py-12 gap-4 text-[var(--text-muted)] cursor-pointer hover:bg-[var(--surface-glass)] transition-colors min-h-[300px] rounded-3xl"
          >
            <div className="p-4 bg-[var(--surface-deep)] rounded-full border border-[var(--border-glass)] shadow-inner">
              <Plus size={32} />
            </div>
            <p className="font-bold text-sm uppercase tracking-widest opacity-70">{isBN ? 'নতুন অ্যাকাউন্ট' : 'Add Wallet'}</p>
          </GlassCard>
        </div>
      )}



      {showForm && <WalletForm onClose={() => setShowForm(false)} editWallet={editingWallet} />}
      {selectedWallet && <WalletDetail wallet={selectedWallet} onClose={handleCloseDetail} />}

      <DynamicDeleteModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Delete Wallet"
        itemName={deletingWallet?.name || 'this wallet'}
        itemType="wallet"
        hasDependencies={true}
        dependencyText="This wallet has transactions linked to it. If you keep them, they will be marked as disconnected."
      />

      <div className="h-24" /> {/* Spacer for bottom nav */}
    </div >
  );
};

export default Wallets;
