import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Link } from "react-router-dom";
import {
    BarChart3,
    Globe,
    DollarSign,
    Star,
    TrendingUp,
    TrendingDown,
    MapPin,
    Calendar,
    Plane,
    Home,
    PieChart,
    Settings,
    Activity,
    ChevronRight,
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell,
    PieChart as RPieChart,
    Pie,
} from "recharts";
import Header from "@/components/Header";

// Sample analytics data
const monthlyTrips = [
    { month: "Jan", trips: 4 },
    { month: "Feb", trips: 6 },
    { month: "Mar", trips: 8 },
    { month: "Apr", trips: 12 },
    { month: "May", trips: 15 },
    { month: "Jun", trips: 22 },
    { month: "Jul", trips: 28 },
    { month: "Aug", trips: 25 },
    { month: "Sep", trips: 18 },
    { month: "Oct", trips: 20 },
    { month: "Nov", trips: 16 },
    { month: "Dec", trips: 24 },
];

const popularDestinations = [
    { name: "Paris", trips: 156, color: "hsl(25, 100%, 55%)" },
    { name: "Tokyo", trips: 134, color: "hsl(35, 95%, 50%)" },
    { name: "Bali", trips: 98, color: "hsl(280, 80%, 60%)" },
    { name: "New York", trips: 87, color: "hsl(15, 90%, 55%)" },
    { name: "Dubai", trips: 76, color: "hsl(45, 100%, 50%)" },
];

const budgetBreakdown = [
    { name: "Flights", value: 35, color: "hsl(25, 100%, 55%)" },
    { name: "Hotels", value: 28, color: "hsl(35, 95%, 50%)" },
    { name: "Food", value: 20, color: "hsl(280, 80%, 60%)" },
    { name: "Activities", value: 12, color: "hsl(15, 90%, 55%)" },
    { name: "Transport", value: 5, color: "hsl(260, 60%, 50%)" },
];

const recentTrips = [
    { destination: "Paris, France", date: "Feb 15, 2026", budget: "$2,400", status: "Completed", statusColor: "text-green-400 bg-green-400/10" },
    { destination: "Tokyo, Japan", date: "Feb 10, 2026", budget: "$3,800", status: "Completed", statusColor: "text-green-400 bg-green-400/10" },
    { destination: "Bali, Indonesia", date: "Feb 05, 2026", budget: "$1,900", status: "In Progress", statusColor: "text-accent bg-accent/10" },
    { destination: "London, UK", date: "Jan 28, 2026", budget: "$2,100", status: "Completed", statusColor: "text-green-400 bg-green-400/10" },
    { destination: "Dubai, UAE", date: "Jan 20, 2026", budget: "$4,200", status: "Planned", statusColor: "text-primary bg-primary/10" },
];

const sidebarItems = [
    { icon: Home, label: "Overview", active: true },
    { icon: Activity, label: "Trip Activity", active: false },
    { icon: Globe, label: "Destinations", active: false },
    { icon: PieChart, label: "Budget", active: false },
    { icon: Settings, label: "Settings", active: false },
];

const statCards = [
    {
        label: "Total Trips",
        value: "198",
        change: "+12%",
        trending: "up" as const,
        icon: Plane,
    },
    {
        label: "Countries Visited",
        value: "24",
        change: "+3",
        trending: "up" as const,
        icon: Globe,
    },
    {
        label: "Budget Saved",
        value: "$4,820",
        change: "+23%",
        trending: "up" as const,
        icon: DollarSign,
    },
    {
        label: "Avg Rating",
        value: "4.8",
        change: "+0.2",
        trending: "up" as const,
        icon: Star,
    },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-card p-3 !bg-card/95 backdrop-blur-xl border border-border/50">
                <p className="text-xs text-muted-foreground mb-1">{label}</p>
                <p className="text-sm font-semibold text-foreground">{payload[0].value} trips</p>
            </div>
        );
    }
    return null;
};

const Dashboard = () => {
    const [activeSidebar, setActiveSidebar] = useState("Overview");

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
        },
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
        },
    };

    return (
        <div className="min-h-screen relative">
            <Header />

            <div className="pt-20 sm:pt-24 flex flex-col lg:flex-row min-h-screen">
                {/* Sidebar — desktop */}
                <aside className="hidden lg:flex flex-col w-64 xl:w-72 shrink-0 px-4 py-6 border-r border-border/30">
                    <div className="mb-8 px-4">
                        <h2 className="text-lg font-bold font-display text-foreground">Analytics</h2>
                        <p className="text-xs text-muted-foreground mt-1">Track your travel data</p>
                    </div>
                    <nav className="space-y-1">
                        {sidebarItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => setActiveSidebar(item.label)}
                                className={`sidebar-link w-full ${activeSidebar === item.label ? "active" : ""}`}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </button>
                        ))}
                    </nav>
                    <div className="mt-auto pt-6 px-4">
                        <Link
                            to="/"
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <ChevronRight className="w-4 h-4 rotate-180" />
                            Back to Home
                        </Link>
                    </div>
                </aside>

                {/* Main content */}
                <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 overflow-x-hidden">
                    {/* Page heading */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 sm:mb-8"
                    >
                        <h1 className="text-2xl sm:text-3xl font-bold font-display text-foreground">
                            Dashboard <span className="gradient-text">Overview</span>
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">Your travel analytics at a glance</p>
                    </motion.div>

                    {/* Stat cards */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6 sm:mb-8"
                    >
                        {statCards.map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={cardVariants}
                                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                className="stat-card"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                                        <stat.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trending === "up"
                                            ? "text-green-400 bg-green-400/10"
                                            : "text-red-400 bg-red-400/10"
                                        }`}>
                                        {stat.trending === "up" ? (
                                            <TrendingUp className="w-3 h-3" />
                                        ) : (
                                            <TrendingDown className="w-3 h-3" />
                                        )}
                                        {stat.change}
                                    </div>
                                </div>
                                <p className="text-2xl sm:text-3xl font-bold font-display text-foreground">{stat.value}</p>
                                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Charts row */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8"
                    >
                        {/* Trip activity area chart — spans 2 cols */}
                        <motion.div variants={cardVariants} className="chart-container xl:col-span-2">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                                <div>
                                    <h3 className="text-base sm:text-lg font-semibold font-display text-foreground">Trip Activity</h3>
                                    <p className="text-xs text-muted-foreground">Trips planned over the past year</p>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-3 h-3 rounded-full bg-primary" />
                                    <span className="text-muted-foreground text-xs">Monthly trips</span>
                                </div>
                            </div>
                            <div className="w-full h-56 sm:h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={monthlyTrips} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="tripGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="hsl(25, 100%, 55%)" stopOpacity={0.4} />
                                                <stop offset="100%" stopColor="hsl(25, 100%, 55%)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(260, 25%, 22%)" strokeOpacity={0.3} />
                                        <XAxis
                                            dataKey="month"
                                            tick={{ fill: "hsl(30, 15%, 60%)", fontSize: 11 }}
                                            axisLine={{ stroke: "hsl(260, 25%, 22%)" }}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            tick={{ fill: "hsl(30, 15%, 60%)", fontSize: 11 }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Area
                                            type="monotone"
                                            dataKey="trips"
                                            stroke="hsl(25, 100%, 55%)"
                                            strokeWidth={2.5}
                                            fill="url(#tripGradient)"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Budget Breakdown pie */}
                        <motion.div variants={cardVariants} className="chart-container">
                            <h3 className="text-base sm:text-lg font-semibold font-display text-foreground mb-1">Budget Breakdown</h3>
                            <p className="text-xs text-muted-foreground mb-4">Average spending by category</p>
                            <div className="w-full h-44 sm:h-48">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RPieChart>
                                        <Pie
                                            data={budgetBreakdown}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={45}
                                            outerRadius={75}
                                            paddingAngle={4}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {budgetBreakdown.map((entry, index) => (
                                                <Cell key={index} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            formatter={(value: number) => [`${value}%`, ""]}
                                            contentStyle={{
                                                background: "hsl(235, 30%, 11%)",
                                                border: "1px solid hsl(260, 25%, 22%)",
                                                borderRadius: "8px",
                                                fontSize: "12px",
                                                color: "hsl(35, 100%, 97%)",
                                            }}
                                        />
                                    </RPieChart>
                                </ResponsiveContainer>
                            </div>
                            {/* Legend */}
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2">
                                {budgetBreakdown.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2 text-xs">
                                        <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.color }} />
                                        <span className="text-muted-foreground truncate">{item.name} ({item.value}%)</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Bottom row: Popular destinations + Recent trips */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5"
                    >
                        {/* Popular Destinations bar chart */}
                        <motion.div variants={cardVariants} className="chart-container">
                            <h3 className="text-base sm:text-lg font-semibold font-display text-foreground mb-1">Popular Destinations</h3>
                            <p className="text-xs text-muted-foreground mb-4">Most planned destinations</p>
                            <div className="w-full h-52 sm:h-60">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={popularDestinations}
                                        layout="vertical"
                                        margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(260, 25%, 22%)" strokeOpacity={0.3} horizontal={false} />
                                        <XAxis
                                            type="number"
                                            tick={{ fill: "hsl(30, 15%, 60%)", fontSize: 11 }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            type="category"
                                            dataKey="name"
                                            tick={{ fill: "hsl(30, 15%, 60%)", fontSize: 12 }}
                                            axisLine={false}
                                            tickLine={false}
                                            width={60}
                                        />
                                        <Tooltip
                                            formatter={(value: number) => [`${value} trips`, ""]}
                                            contentStyle={{
                                                background: "hsl(235, 30%, 11%)",
                                                border: "1px solid hsl(260, 25%, 22%)",
                                                borderRadius: "8px",
                                                fontSize: "12px",
                                                color: "hsl(35, 100%, 97%)",
                                            }}
                                        />
                                        <Bar dataKey="trips" radius={[0, 6, 6, 0]} barSize={18}>
                                            {popularDestinations.map((entry, index) => (
                                                <Cell key={index} fill={entry.color} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Recent Trips table */}
                        <motion.div variants={cardVariants} className="chart-container">
                            <h3 className="text-base sm:text-lg font-semibold font-display text-foreground mb-1">Recent Trips</h3>
                            <p className="text-xs text-muted-foreground mb-4">Your latest travel plans</p>
                            <div className="overflow-x-auto -mx-2 px-2">
                                <table className="w-full text-sm min-w-[400px]">
                                    <thead>
                                        <tr className="border-b border-border/30">
                                            <th className="text-left py-2.5 text-xs font-medium text-muted-foreground">Destination</th>
                                            <th className="text-left py-2.5 text-xs font-medium text-muted-foreground hidden sm:table-cell">Date</th>
                                            <th className="text-left py-2.5 text-xs font-medium text-muted-foreground">Budget</th>
                                            <th className="text-right py-2.5 text-xs font-medium text-muted-foreground">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentTrips.map((trip, index) => (
                                            <motion.tr
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.05 * index }}
                                                className="border-b border-border/15 hover:bg-secondary/30 transition-colors"
                                            >
                                                <td className="py-3">
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                                                        <span className="text-foreground font-medium text-xs sm:text-sm">{trip.destination}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3 hidden sm:table-cell">
                                                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                                                        <Calendar className="w-3 h-3" />
                                                        {trip.date}
                                                    </div>
                                                </td>
                                                <td className="py-3 text-foreground text-xs sm:text-sm font-medium">{trip.budget}</td>
                                                <td className="py-3 text-right">
                                                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${trip.statusColor}`}>
                                                        {trip.status}
                                                    </span>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </motion.div>
                </main>
            </div>

            {/* Mobile bottom nav */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-t border-border/30 px-2 py-2 safe-area-pb">
                <div className="flex items-center justify-around">
                    {sidebarItems.slice(0, 4).map((item) => (
                        <button
                            key={item.label}
                            onClick={() => setActiveSidebar(item.label)}
                            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-all text-xs ${activeSidebar === item.label
                                    ? "text-primary"
                                    : "text-muted-foreground"
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="text-[10px]">{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
