import React, { useState } from 'react';
import { WalletWithBalance, useFinance } from '../../store/FinanceContext';
import { Wallet } from '../../types';
import { HolographicCard } from '../ui/HolographicCard';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, Plus, Layers, ChevronLeft, ChevronRight, Landmark, CreditCard, Smartphone, Coins, Link2, Eye, Edit3, Clock, Activity, Zap, Trash2 } from 'lucide-react';

interface WalletStackProps {
    wallets: WalletWithBalance[];
    onSelectWallet: (wallet: WalletWithBalance) => void;
    onEditWallet: (wallet: Wallet) => void;
    onDeleteWallet: (id: string) => void;
    onAddWallet: () => void;
}

export const WalletStack: React.FC<WalletStackProps> = ({
    wallets,
    onSelectWallet,
    onEditWallet,
    onDeleteWallet,
    onAddWallet
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Initial selection
    React.useEffect(() => {
        if (wallets.length > 0 && !selectedId) {
            setSelectedId(wallets[0].id);
        }
    }, [wallets, selectedId]);

    // If no wallets, show empty state (omitted for brevity, same as before)
    if (!wallets || wallets.length === 0) {
        // ... (Empty state logic)
        return (
            <div className="flex flex-col items-center justify-center h-48 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <div className="p-4 bg-white/5 rounded-full mb-3">
                    <Layers size={24} className="text-white/40" />
                </div>
                <p className="text-white/60 font-medium text-sm mb-4">No wallets yet</p>
                <button
                    onClick={onAddWallet}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-xl transition-colors text-xs font-bold uppercase tracking-wider"
                >
                    <Plus size={14} /> Create First Wallet
                </button>
            </div>
        );
    }

    const activeWalletIndex = wallets.findIndex(w => w.id === selectedId);
    const activeWallet = wallets[activeWalletIndex !== -1 ? activeWalletIndex : 0];

    const cycleWallet = (direction: 'next' | 'prev') => {
        if (isExpanded) return;
        const total = wallets.length;
        let newIndex = activeWalletIndex;

        if (direction === 'next') {
            newIndex = (activeWalletIndex + 1) % total;
        } else {
            newIndex = (activeWalletIndex - 1 + total) % total;
        }

        setSelectedId(wallets[newIndex].id);
    };

    return (
        <div className="relative min-h-[280px] perspective-[1200px] group select-none">

            {/* Controls */}
            <div className="absolute top-0 right-0 z-50 flex gap-2">
                {/* ... (Existing controls) */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white/70 transition-all active:scale-95 border border-white/5"
                    title={isExpanded ? "Collapse Stack" : "Expand Stack"}
                >
                    <Layers size={18} />
                </button>
                <button
                    onClick={onAddWallet}
                    className="p-2 bg-blue-500/20 hover:bg-blue-500/30 backdrop-blur-md rounded-full text-blue-400 transition-all active:scale-95 border border-blue-500/20"
                    title="Add Wallet"
                >
                    <Plus size={18} />
                </button>
            </div>

            {/* Navigation Arrows (Only in Collapsed Mode) */}
            {!isExpanded && wallets.length > 1 && (
                <>
                    <button
                        onClick={(e) => { e.stopPropagation(); cycleWallet('prev'); }}
                        className="hidden md:block absolute left-0 top-[45%] -translate-y-1/2 -ml-3 z-[200] p-3 rounded-full bg-black/40 border border-white/20 text-white hover:bg-black/60 hover:scale-110 backdrop-blur-xl transition-all active:scale-95 shadow-2xl group-hover:opacity-100 opacity-0"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); cycleWallet('next'); }}
                        className="hidden md:block absolute right-0 top-[45%] -translate-y-1/2 -mr-3 z-[200] p-3 rounded-full bg-black/40 border border-white/20 text-white hover:bg-black/60 hover:scale-110 backdrop-blur-xl transition-all active:scale-95 shadow-2xl group-hover:opacity-100 opacity-0"
                    >
                        <ChevronRight size={24} />
                    </button>
                </>
            )}

            {/* Stack Container */}
            <div className={`relative transition-all duration-500 ease-spring ${isExpanded ? 'mt-12 mb-32' : 'mt-4'}`}>
                <AnimatePresence mode='popLayout'>
                    {wallets.map((wallet, index) => {
                        // Logic mainly for sorting relative to selected
                        // We want selected to be 0 z-index high, others behind

                        // BUT standard deck shuffle logic:
                        // Selected is top. 
                        // If we cycle, the underlying array order doesn't change, but we want the visual order to shift.
                        // Actually, let's keep array order fixed but change visual props based on selectedId.

                        const isSelected = selectedId === wallet.id;

                        // We calculate "visual index" relative to selected
                        let visualOffset = 0;
                        if (!isExpanded) {
                            // Find distance from active
                            const rawDist = index - activeWalletIndex;
                            // Wrap for circular deck? Or simple stack?
                            // Simple stack: Selected is top. Others are simply behind based on original index?
                            // User wants to "swipe to see next".

                            // Let's make "Selected" always render on top.
                            // Others render behind.
                        }

                        // Revised Stack Logic for "Deck" behavior
                        // We map visual order such that active is at index 0 (top)
                        // This requires sorting the render list?
                        // Or just manipulating zIndex and Y/Scale.

                        const isActive = wallet.id === selectedId;

                        // Determine simple stack position for collapsed mode
                        // If we want "Next" to mean "Active changes", we just highlight different card.

                        const zIndex = isActive ? 100 : wallets.length - index;
                        const scale = isActive ? 1 : 1 - (index * 0.05);
                        const opacity = isActive ? 1 : 1 - (index * 0.15);
                        const yPos = isActive ? 0 : (index * 10) + 15;


                        // Use a drag gesture to cycle
                        const onDragEnd = (event: any, info: any) => {
                            if (isExpanded) return;
                            if (info.offset.x > 100) {
                                cycleWallet('prev');
                            } else if (info.offset.x < -100) {
                                cycleWallet('next');
                            }
                        };

                        // Expanded Grid Mode
                        if (isExpanded) {
                            return (
                                <motion.div
                                    key={wallet.id}
                                    layoutId={wallet.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        y: index * 180,
                                        rotateX: 0,
                                        z: 0,
                                        x: 0
                                    }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    className="absolute w-full top-0 left-0"
                                    style={{ zIndex: wallets.length - index }}
                                >
                                    <HolographicCard
                                        className="h-[210px] w-full hover:shadow-2xl transition-all duration-500 border border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden group/holographic"
                                        style={{ boxShadow: `0 10px 40px -10px ${wallet.color}40` }}
                                    >
                                        <WalletContent
                                            wallet={wallet}
                                            onViewDetails={() => {
                                                setSelectedId(wallet.id);
                                                setIsExpanded(false);
                                                onSelectWallet(wallet); // Trigger actual selection
                                            }}
                                            onEdit={() => onEditWallet(wallet)}
                                            onDelete={() => onDeleteWallet(wallet.id)}
                                            isExpandedGrid={true} // Indicate it's in expanded grid mode
                                        />
                                    </HolographicCard>
                                </motion.div>
                            );
                        }

                        // Collapsed Stack Mode with Swipe
                        return (
                            <motion.div
                                key={wallet.id}
                                layoutId={wallet.id}
                                animate={{
                                    y: isActive ? 0 : (index * 8) + 10,
                                    scale: isActive ? 1 : Math.max(0.8, 1 - (Math.abs(index - activeWalletIndex) * 0.05)), // Scale down further away cards
                                    z: isActive ? 0 : -index * 20,
                                    rotateX: isActive ? 0 : 5,
                                    opacity: isActive ? 1 : (index > activeWalletIndex ? 1 - ((index - activeWalletIndex) * 0.2) : 0) // Hide cards "before" active? No, show stack behind.
                                }}
                                // Only draggable if active
                                drag={isActive ? "x" : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.2}
                                onDragEnd={onDragEnd}
                                whileTap={{ cursor: "grabbing" }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                className="absolute w-full top-0 left-0 origin-bottom"
                                style={{
                                    zIndex: isActive ? 50 : wallets.length - index, // Active on top, others stacked by index
                                    display: (index < activeWalletIndex) && !isExpanded ? 'none' : 'block' // Hide "previous" cards in stack? Logic choice. Let's stack them all behind?
                                    // Better logic: Always stack everything. Active is popped.
                                }}
                                onClick={() => {
                                    if (!isActive) {
                                        setSelectedId(wallet.id);
                                    }
                                    // Removed auto-edit on click as per user request
                                }}
                            >
                                <HolographicCard
                                    className={`h-[210px] w-full cursor-pointer transition-all duration-500 border border-white/20 backdrop-blur-xl rounded-3xl overflow-hidden group/holographic ${isActive ? 'shadow-2xl' : 'shadow-lg grayscale-[30%]'}`}
                                    style={{
                                        background: `linear-gradient(135deg, ${wallet.color}25 0%, ${wallet.color}05 100%)`,
                                        boxShadow: isActive ? `0 20px 50px -15px ${wallet.color}60` : `0 10px 30px -10px rgba(0,0,0,0.5)`,
                                        borderColor: isActive ? `${wallet.color}40` : 'rgba(255,255,255,0.1)'
                                    }}
                                >
                                    {/* Swipe Indicator Hint */}
                                    {isActive && wallets.length > 1 && (
                                        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                                            <ChevronLeft className="text-white/20" />
                                            <ChevronRight className="text-white/20" />
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                                    <WalletContent
                                        wallet={wallet}
                                        isSelected={isActive}
                                        onViewDetails={() => {
                                            if (isActive) {
                                                onSelectWallet(wallet);
                                            } else {
                                                setSelectedId(wallet.id);
                                            }
                                        }}
                                        onEdit={() => onEditWallet(wallet)}
                                    />
                                </HolographicCard>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>



        </div>
    );
};

// Internal sub-component for card content
const WalletContent = ({
    wallet,
    isSelected = true,
    onViewDetails,
    onEdit,
    onDelete,
    isExpandedGrid = false
}: {
    wallet: WalletWithBalance,
    isSelected?: boolean,
    onViewDetails?: () => void,
    onEdit?: () => void,
    onDelete?: () => void,
    isExpandedGrid?: boolean
}) => {
    const { channelTypes, state } = useFinance();
    const [isTimeTravelActive, setIsTimeTravelActive] = useState(false);
    const [timeTravelDays, setTimeTravelDays] = useState(0);

    // Filter commitments for this wallet
    const relevantCommitments = state.commitments.filter(c =>
        c.status === 'ACTIVE' &&
        (c.walletId === wallet.id || !c.walletId)
    );

    // Calculate Projected Balance
    const projectedBalance = React.useMemo(() => {
        if (timeTravelDays === 0) return wallet.currentBalance;

        let projected = wallet.currentBalance;
        const today = new Date();
        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + timeTravelDays);

        relevantCommitments.forEach(c => {
            const nextDate = new Date(c.nextDate);
            if (nextDate <= futureDate && nextDate >= today) {
                projected -= c.amount;
            }
        });
        return projected;
    }, [wallet.currentBalance, timeTravelDays, relevantCommitments]);

    // Subscription Radar Logic
    const subscriptions = React.useMemo(() => {
        return relevantCommitments.filter(c => c.isRecurring);
    }, [relevantCommitments]);

    // Safe-to-Spend Logic
    const { safeBalance, safetyRatio } = React.useMemo(() => {
        const today = new Date();
        const thirtyDaysLater = new Date(today);
        thirtyDaysLater.setDate(today.getDate() + 30);

        const totalCommitments30Days = relevantCommitments.reduce((sum, c) => {
            const nextDate = new Date(c.nextDate);
            if (nextDate <= thirtyDaysLater && nextDate >= today) {
                return sum + c.amount;
            }
            return sum;
        }, 0);

        const safe = wallet.currentBalance - totalCommitments30Days;
        const ratio = wallet.currentBalance > 0 ? (safe / wallet.currentBalance) * 100 : 0;

        return {
            safeBalance: safe,
            safetyRatio: Math.max(0, Math.min(100, ratio))
        };
    }, [wallet.currentBalance, relevantCommitments]);

    const getChannelIcon = (type: string) => {
        const config = channelTypes.find(c => c.id === type);
        if (!config) return <Coins size={12} />;

        switch (config.iconName) {
            case 'Landmark': return <Landmark size={12} />;
            case 'CreditCard': return <CreditCard size={12} />;
            case 'Smartphone': return <Smartphone size={12} />;
            default: return <Coins size={12} />;
        }
    };

    return (
        <div className="relative h-full p-4 px-5 flex flex-col justify-between z-20">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg border border-white/20"
                        style={{ backgroundColor: wallet.color }}
                    >
                        <span className="text-white font-bold text-lg">{wallet.name.charAt(0)}</span>
                    </div>
                    <div>
                        <h3 className="text-white font-black text-xl leading-tight drop-shadow-sm transition-colors group-hover/holographic:text-white">{wallet.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-white/80 text-[10px] font-bold uppercase tracking-[0.15em]">{wallet.currency} • {wallet.isPrimary ? 'Primary' : 'Savings'}</p>
                            {wallet.usesPrimaryIncome && (
                                <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-purple-500/20 border border-purple-500/30 backdrop-blur-md">
                                    <Link2 size={8} className="text-purple-300" />
                                    <span className="text-[9px] font-bold text-purple-200 uppercase tracking-widest leading-none">Sub</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {/* Right side actions */}
                <div className="flex items-center gap-2">
                    {/* Time Travel Toggle */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsTimeTravelActive(!isTimeTravelActive);
                            setTimeTravelDays(0);
                        }}
                        className={`p-1.5 rounded-full transition-all shadow-sm z-50 flex items-center justify-center ${isTimeTravelActive ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'bg-white/10 text-white/60 hover:text-white border border-white/10'}`}
                        title="Time Travel Balance"
                    >
                        <Clock size={14} className={isTimeTravelActive ? "animate-pulse" : ""} />
                    </button>

                    {isExpandedGrid && (
                        <div className="flex gap-1">
                            <button
                                onClick={(e) => { e.stopPropagation(); if (onViewDetails) onViewDetails(); }}
                                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/10 text-white transition-all shadow-sm hover:shadow-md z-50 flex items-center justify-center"
                                title="View Details"
                            >
                                <Eye size={14} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); if (onEdit) onEdit(); }}
                                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/10 text-white transition-all shadow-sm hover:shadow-md z-50 flex items-center justify-center"
                                title="Edit Wallet"
                            >
                                <Edit3 size={14} />
                            </button>
                            {!wallet.isPrimary && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); if (onDelete) onDelete(); }}
                                    className="p-1.5 rounded-full bg-rose-500/20 hover:bg-rose-500/30 active:scale-95 border border-rose-500/30 text-rose-400 transition-all shadow-sm hover:shadow-md z-50 flex items-center justify-center"
                                    title="Delete Wallet"
                                >
                                    <Trash2 size={14} />
                                </button>
                            )}
                        </div>
                    )}

                    {!isExpandedGrid && (
                        <div className="flex items-center gap-1">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onViewDetails) onViewDetails();
                                }}
                                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/10 text-white transition-all shadow-sm hover:shadow-md z-50 flex items-center justify-center"
                                title="View Details"
                            >
                                <Eye size={14} />
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onEdit) onEdit();
                                }}
                                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/10 text-white transition-all shadow-sm hover:shadow-md z-50 flex items-center justify-center"
                                title="Edit Wallet"
                            >
                                <Edit3 size={14} />
                            </button>
                        </div>
                    )}

                    {wallet.isPrimary && (
                        <div className="px-2 py-1 bg-amber-500/20 border border-amber-500/30 rounded-lg backdrop-blur-md h-7 flex items-center">
                            <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Main</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Content Body */}
            <div className="mt-2.5">
                {isTimeTravelActive ? (
                    <div className="space-y-4">
                        {/* Future Balance Display */}
                        <div>
                            <p className="text-cyan-400/80 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                                <Clock size={10} /> Projected Balance (+{timeTravelDays} days)
                            </p>
                            <div className="flex items-baseline gap-2">
                                <h2 className="text-3xl font-bold text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                                    {wallet.currency === 'BDT' ? '৳' : '$'} {projectedBalance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                </h2>
                                {projectedBalance !== wallet.currentBalance && (
                                    <span className={`text-xs font-bold ${projectedBalance < wallet.currentBalance ? 'text-red-400' : 'text-emerald-400'}`}>
                                        {projectedBalance < wallet.currentBalance ? '-' : '+'}{Math.abs(wallet.currentBalance - projectedBalance).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Time Slider */}
                        <div className="relative pt-2" onClick={e => e.stopPropagation()}>
                            <input
                                type="range"
                                min="0"
                                max="30"
                                value={timeTravelDays}
                                onChange={(e) => setTimeTravelDays(parseInt(e.target.value))}
                                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                            />
                            <div className="flex justify-between mt-1 text-[9px] text-cyan-200/50 font-medium uppercase tracking-wider">
                                <span>Today</span>
                                <span>15 Days</span>
                                <span>30 Days</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Normal Balance Display */
                    <div className="flex justify-between items-end">
                        <div className="space-y-0.5">
                            <p className="text-white/70 text-[10px] font-black tracking-[0.2em] uppercase mb-1">Current Balance</p>
                            <h2 className="text-4xl font-black text-white tracking-tighter tabular-nums drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                                {wallet.currency === 'BDT' ? '৳' : '$'}
                                {wallet.currentBalance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                            </h2>
                            {/* Safe to Spend Text */}
                            <p className={`text-[10px] font-black tracking-[0.1em] uppercase flex items-center gap-1.5 drop-shadow-sm ${safetyRatio > 70 ? 'text-emerald-300' :
                                safetyRatio > 30 ? 'text-amber-300' : 'text-rose-300'
                                }`}>
                                <Activity size={10} strokeWidth={3} /> SAFE TO USE: {wallet.currency === 'BDT' ? '৳' : '$'}{safeBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                            </p>
                        </div>

                        {/* Channel Icons */}
                        <div className="flex -space-x-1.5 pb-1">
                            {wallet.channels && wallet.channels.length > 0 && wallet.channels.map((channel, index) => (
                                <div
                                    key={channel.id}
                                    className="w-7 h-7 rounded-full bg-white/20 border border-white/30 backdrop-blur-xl flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
                                    style={{ zIndex: wallet.channels.length - index }}
                                    title={channel.type}
                                >
                                    {getChannelIcon(channel.type)}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Safe-to-Spend Progress Bar */}
            {!isTimeTravelActive && (
                <div className="mt-2 text-[10px] font-bold">
                    <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden border border-white/10 backdrop-blur-md">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${safetyRatio}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={`h-full shadow-[0_0_15px_rgba(255,255,255,0.2)] ${safetyRatio > 70 ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-300' :
                                safetyRatio > 30 ? 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300' :
                                    'bg-gradient-to-r from-rose-500 via-red-500 to-rose-400'
                                }`}
                        />
                    </div>
                </div>
            )}

            {/* Subscription Radar Pill */}
            {!isTimeTravelActive && subscriptions.length > 0 && (
                <div className="mt-2 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 z-30">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/30 border border-blue-400/40 backdrop-blur-xl shrink-0 shadow-[0_8px_16px_rgba(0,0,0,0.2)]">
                        <div className="relative flex items-center justify-center">
                            <motion.div
                                animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute w-3 h-3 bg-blue-300 rounded-full"
                            />
                            <div className="w-2 h-2 bg-blue-200 rounded-full z-10 shadow-[0_0_8px_rgba(191,219,254,0.8)]" />
                        </div>
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.1em]">{subscriptions.length} Active</span>
                    </div>
                    {subscriptions.slice(0, 2).map(sub => (
                        <div key={sub.id} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md shrink-0 shadow-sm">
                            <Zap size={10} className="text-amber-300 fill-amber-300/20" />
                            <span className="text-[10px] font-bold text-white/90 truncate max-w-[70px]">{sub.name}</span>
                        </div>
                    ))}
                    {subscriptions.length > 2 && (
                        <span className="text-[10px] font-black text-white/50 tracking-wider shrink-0">+{subscriptions.length - 2}</span>
                    )}
                </div>
            )}

            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        </div>
    );
};
