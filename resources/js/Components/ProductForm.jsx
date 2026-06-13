import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';

export default function ProductForm({ data, setData, errors }) {
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Code" name="code" value={data.code} setData={setData} errors={errors} />
                <Field label="Nom" name="name" value={data.name} setData={setData} errors={errors} />
            </div>

            <div>
                <InputLabel value="Description" />
                <textarea
                    className="mt-1 block w-full rounded-lg border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                    rows={4}
                    value={data.description ?? ''}
                    onChange={(e) => setData('description', e.target.value)}
                />
                <InputError message={errors.description} className="mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field
                    type="number"
                    step="0.01"
                    label="Prix unitaire"
                    name="prix_unitaire"
                    value={data.prix_unitaire}
                    setData={setData}
                    errors={errors}
                />
                <Field
                    type="number"
                    label="Stock actuel"
                    name="stock_actuel"
                    value={data.stock_actuel}
                    setData={setData}
                    errors={errors}
                />
                <Field
                    type="number"
                    label="Stock bas"
                    name="stock_bas"
                    value={data.stock_bas}
                    setData={setData}
                    errors={errors}
                />
            </div>

            <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
                <input
                    type="checkbox"
                    checked={!!data.is_active}
                    onChange={(e) => setData('is_active', e.target.checked)}
                    className="rounded border-slate-300 text-slate-900"
                />
                <span className="text-sm text-slate-700">Produit actif</span>
            </label>
        </div>
    );
}

function Field({ label, name, value, setData, errors, type = 'text', step }) {
    return (
        <div>
            <InputLabel value={label} />
            <TextInput
                type={type}
                step={step}
                value={value ?? ''}
                className="mt-1 block w-full rounded-lg"
                onChange={(e) => setData(name, e.target.value)}
            />
            <InputError message={errors[name]} className="mt-2" />
        </div>
    );
}
