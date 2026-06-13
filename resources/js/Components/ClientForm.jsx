import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';

export default function ClientForm({ data, setData, errors }) {
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Nom" name="name" value={data.name} setData={setData} errors={errors} />
                <Field label="Email" name="email" value={data.email} setData={setData} errors={errors} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Téléphone" name="phone" value={data.phone} setData={setData} errors={errors} />
                <Field label="Entreprise" name="company" value={data.company} setData={setData} errors={errors} />
            </div>

            <Field label="Adresse" name="address" value={data.address} setData={setData} errors={errors} />

            <div>
                <InputLabel value="Notes" />
                <textarea
                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                    rows={4}
                    value={data.notes ?? ''}
                    onChange={(e) => setData('notes', e.target.value)}
                />
                <InputError message={errors.notes} className="mt-2" />
            </div>

            <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
                <input
                    type="checkbox"
                    checked={!!data.is_active}
                    onChange={(e) => setData('is_active', e.target.checked)}
                    className="rounded border-slate-300 text-slate-900"
                />
                <span className="text-sm text-slate-700">Client actif</span>
            </label>
        </div>
    );
}

function Field({ label, name, value, setData, errors, type = 'text' }) {
    return (
        <div>
            <InputLabel value={label} />
            <TextInput
                type={type}
                value={value ?? ''}
                className="mt-1 block w-full rounded-lg"
                onChange={(e) => setData(name, e.target.value)}
            />
            <InputError message={errors[name]} className="mt-2" />
        </div>
    );
}
