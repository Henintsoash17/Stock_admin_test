import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Pagination from '@/Components/Pagination';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, router, useForm } from '@inertiajs/react';

export default function ProductsIndex({ auth, products, filters }) {
    const { data, setData } = useForm({
        search: filters.search ?? '',
        active: filters.active ?? '',
    });

    const submitFilter = (e) => {
        e.preventDefault();

        router.get(route('products.index'), data, {
            preserveState: true,
            replace: true,
        });
    };

    const resetFilter = () => {
        setData({ search: '', active: '' });
        router.get(route('products.index'));
    };

    const destroyProduct = (product) => {
        if (!window.confirm(`Supprimer le produit ${product.name} ?`)) {
            return;
        }

        router.delete(route('products.destroy', product.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Produits</h2>}
        >
            <Head title="Produits" />

            <div className="py-10 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6">
                        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <form onSubmit={submitFilter} className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                                <input
                                    type="text"
                                    className="rounded-lg border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                                    value={data.search}
                                    onChange={(e) => setData('search', e.target.value)}
                                    placeholder="Recherche par nom ou code"
                                />
                                <select
                                    className="rounded-lg border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                                    value={data.active}
                                    onChange={(e) => setData('active', e.target.value)}
                                >
                                    <option value="">Tous</option>
                                    <option value="1">Actifs</option>
                                    <option value="0">Inactifs</option>
                                </select>
                                <div className="flex gap-2">
                                    <PrimaryButton type="submit">Filtrer</PrimaryButton>
                                    <button type="button" onClick={resetFilter} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">
                                        Réinitialiser
                                    </button>
                                </div>
                            </form>
                            <Link href={route('products.create')} className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800">
                                Nouveau produit
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white shadow-sm sm:rounded-xl border border-slate-100 overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50 text-left text-slate-700">
                                <tr>
                                    <th className="p-3">Code</th>
                                    <th className="p-3">Nom</th>
                                    <th className="p-3">Prix</th>
                                    <th className="p-3">Stock</th>
                                    <th className="p-3">Statut</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.data.map((product) => (
                                    <tr key={product.id} className="border-t border-slate-100 hover:bg-slate-50/70">
                                        <td className="p-3 font-medium text-slate-800">{product.code}</td>
                                        <td className="p-3 text-slate-800">{product.name}</td>
                                        <td className="p-3 text-slate-700">{product.prix_unitaire}</td>
                                        <td className="p-3 text-slate-700">{product.stock_actuel}</td>
                                        <td className="p-3">
                                            <span className={[
                                                'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold',
                                                product.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700',
                                            ].join(' ')}>
                                                {product.is_active ? 'Actif' : 'Inactif'}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <div className="flex gap-2">
                                                <Link
                                                    href={route('products.edit', product.id)}
                                                    className="px-3 py-1 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
                                                >
                                                    Éditer
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => destroyProduct(product)}
                                                    className="px-3 py-1 rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50"
                                                >
                                                    Supprimer
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-4">
                        <Pagination links={products.links} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
