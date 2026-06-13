import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ClientForm from '@/Components/ClientForm';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ClientEdit({ auth, client }) {
    const { data, setData, put, processing, errors } = useForm({
        name: client.name ?? '',
        email: client.email ?? '',
        phone: client.phone ?? '',
        company: client.company ?? '',
        address: client.address ?? '',
        notes: client.notes ?? '',
        is_active: !!client.is_active,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('clients.update', client.id));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Éditer client</h2>}>
            <Head title="Éditer client" />

            <div className="py-10 sm:py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                    <form onSubmit={submit} className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6 space-y-6">
                        <ClientForm data={data} setData={setData} errors={errors} />

                        <div className="flex gap-2">
                            <PrimaryButton disabled={processing}>Mettre à jour</PrimaryButton>
                            <Link href={route('clients.index')} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">Retour</Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
