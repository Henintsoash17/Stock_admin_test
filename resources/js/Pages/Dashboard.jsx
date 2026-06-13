import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, stats, lowStockProducts, latestMouvements }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-10 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
                        <StatCard title="Produits" value={stats.products_total} />
                        <StatCard title="Produits actifs" value={stats.products_active} />
                        <StatCard title="Clients" value={stats.clients_total} />
                        <StatCard title="Mouvements" value={stats.stock_mouvements_total} />
                        <StatCard title="Stock bas" value={stats.low_stock_count} />
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        <section className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-900">Produits en stock bas</h3>
                                <Link href={route('products.index')} className="text-sm font-medium text-slate-700 hover:text-slate-900">
                                    Voir les produits
                                </Link>
                            </div>

                            {lowStockProducts.length === 0 ? (
                                <p className="text-sm text-slate-500">Aucun produit en alerte stock.</p>
                            ) : (
                                <div className="space-y-3">
                                    {lowStockProducts.map((product) => (
                                        <div key={product.id} className="rounded-lg border border-slate-200 p-3 bg-slate-50/50">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium text-slate-900">{product.name}</p>
                                                    <p className="text-xs text-slate-500">{product.code}</p>
                                                </div>
                                                <span className="text-xs font-semibold rounded-full bg-rose-100 text-rose-700 px-2.5 py-1">
                                                    {product.stock_actuel} / {product.stock_bas}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6">
                            <h3 className="text-lg font-semibold text-slate-900 mb-4">Derniers mouvements</h3>

                            {latestMouvements.length === 0 ? (
                                <p className="text-sm text-slate-500">Aucun mouvement de stock enregistré.</p>
                            ) : (
                                <div className="space-y-3">
                                    {latestMouvements.map((mouvement) => (
                                        <div key={mouvement.id} className="rounded-lg border border-slate-200 p-3 bg-slate-50/50">
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="font-medium text-slate-900">
                                                    {mouvement.product?.name ?? 'Produit supprimé'}
                                                </p>
                                                <span
                                                    className={
                                                        'text-xs font-semibold px-2.5 py-1 rounded-full ' +
                                                        (mouvement.type === 'entrée'
                                                            ? 'bg-emerald-100 text-emerald-700'
                                                            : 'bg-amber-100 text-amber-700')
                                                    }
                                                >
                                                    {mouvement.type}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-600">
                                                Qté: {mouvement.quantite} | Stock après: {mouvement.balance_after}
                                            </p>
                                            <p className="text-xs text-slate-600">
                                                Par: {mouvement.user?.name ?? 'Système'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function StatCard({ title, value }) {
    return (
        <article className="bg-gradient-to-br from-slate-900 to-slate-700 text-white shadow-sm sm:rounded-xl p-5">
            <p className="text-xs uppercase tracking-wide text-slate-300">{title}</p>
            <p className="mt-3 text-3xl font-bold">{value}</p>
        </article>
    );
}
