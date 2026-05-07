// src/components/ui/CustomToast.tsx
'use client';

import { FiCheckCircle, FiXCircle } from 'react-icons/fi';

export function CustomToast({
                              message,
                              type = 'success',
                            }: {
  message: string;
  type?: 'success' | 'error';
}) {
  const isSuccess = type === 'success';

  return (
    <div className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-md
      ${isSuccess ? 'bg-green-400 text-black' : 'bg-red-500 text-white'}`}>
      {isSuccess ? <FiCheckCircle size={20} /> : <FiXCircle size={20} />}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}
