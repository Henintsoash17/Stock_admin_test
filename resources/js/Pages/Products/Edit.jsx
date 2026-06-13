import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ProductForm from '@/Components/ProductForm';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ProductEdit({ auth, product, mouvements = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        code: product.code ?? '',
        name: product.name ?? '',
        description: product.description ?? '',
        prix_unitaire: product.prix_unitaire ?? '',
        stock_actuel: product.stock_actuel ?? 0,
        stock_bas: product.stock_bas ?? 0,
        is_active: !!product.is_active,
    });

    const mouvementForm = useForm({
        product_id: product.id,
        type: 'entrée',
        quantite: 1,
        note: '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('products.update', product.id));
    };

    const submitMouvement = (e) => {
        e.preventDefault();
        mouvementForm.post(route('stock-mouvements.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Éditer produit</h2>}>
            <Head title="Éditer produit" />

            <div className="py-10 sm:py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <form onSubmit={submit} className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6 space-y-6">
                        <ProductForm data={data} setData={setData} errors={errors} />

                        <div className="flex gap-2">
                            <PrimaryButton disabled={processing}>Mettre à jour</PrimaryButton>
                            <Link href={route('products.index')} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">Retour</Link>
                        </div>
                    </form>

                    <form onSubmit={submitMouvement} className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6 space-y-4">
                        <h3 className="font-semibold text-slate-900">Ajouter un mouvement de stock</h3>
                        <div className="grid md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Type</label>
                                <select
                                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm"
                                    value={mouvementForm.data.type}
                                    onChange={(e) => mouvementForm.setData('type', e.target.value)}
                                >
                                    <option value="entrée">Entrée</option>
                                    <option value="sortie">Sortie</option>
                                </select>
                            </div>
                            <MouvementField label="Quantité" value={mouvementForm.data.quantite} type="number" onChange={(v) => mouvementForm.setData('quantite', v)} error={mouvementForm.errors.quantite} />
                            <MouvementField label="Note" value={mouvementForm.data.note} onChange={(v) => mouvementForm.setData('note', v)} error={mouvementForm.errors.note} />
                        </div>
                        <PrimaryButton disabled={mouvementForm.processing}>Enregistrer mouvement</PrimaryButton>
                    </form>

                    <section className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6 space-y-4">
                        <h3 className="font-semibold text-slate-900">Historique des mouvements</h3>

                        {mouvements.length === 0 ? (
                            <p className="text-sm text-slate-500">Aucun mouvement enregistré pour ce produit.</p>
                        ) : (
                            <div className="space-y-2">
                                {mouvements.map((mouvement) => (
                                    <div key={mouvement.id} className="rounded-lg border border-slate-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                        <div className="text-sm text-slate-700">
                                            <span className="font-medium">Qté:</span> {mouvement.quantite} | <span className="font-medium">Stock après:</span> {mouvement.balance_after}
                                        </div>
                                        <div className="text-xs text-slate-500">
                                            {mouvement.user?.name ?? 'Système'}
                                        </div>
                                        <span className={[
                                            'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold',
                                            mouvement.type === 'entrée' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
                                        ].join(' ')}>
                                            {mouvement.type}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function MouvementField({ label, error, onChange, ...props }) {
    return (
        <div>
            <label className="block text-sm font-medium text-slate-700">{label}</label>
            <input
                {...props}
                className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm"
                onChange={(e) => onChange(e.target.value)}
            />
            {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
        </div>
    );
}
