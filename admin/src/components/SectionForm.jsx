import { useForm } from 'react-hook-form';

export const SectionForm = ({ defaultValues, onSubmit, onCancel }) => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: defaultValues || {
            title: '',
            description: '',
            details: '',
            color: '#00ffff'
        }
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                <input
                    {...register('title', { required: true })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-cyan-500 outline-none"
                />
                {errors.title && <span className="text-red-500 text-xs">Required</span>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                <input
                    {...register('description', { required: true })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-cyan-500 outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Details</label>
                <textarea
                    {...register('details')}
                    rows={4}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-cyan-500 outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Color</label>
                <input
                    type="color"
                    {...register('color')}
                    className="w-full h-10 bg-gray-900 border border-gray-700 rounded-lg cursor-pointer"
                />
            </div>

            <div className="flex justify-end gap-3 mt-6">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-gray-400 hover:text-white"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-cyan-600 hover:bg-cyan-500 px-6 py-2 rounded-lg font-medium transition-colors"
                >
                    Save
                </button>
            </div>
        </form>
    );
};
