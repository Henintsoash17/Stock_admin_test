import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ClientForm from '@/Components/ClientForm';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ClientCreate({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        address: '',
        notes: '',
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('clients.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Nouveau client</h2>}>
            <Head title="Nouveau client" />

            <div className="py-10 sm:py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                    <form onSubmit={submit} className="bg-white shadow-sm sm:rounded-xl border border-slate-100 p-6 space-y-6">
                        <ClientForm data={data} setData={setData} errors={errors} />

                        <div className="flex gap-2">
                            <PrimaryButton disabled={processing}>Enregistrer</PrimaryButton>
                            <Link href={route('clients.index')} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">Annuler</Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
