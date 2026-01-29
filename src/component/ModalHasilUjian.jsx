import React from "react";

const ModalHasilUjian = ({ isOpen, onClose, hasil }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          🎉 Hasil Ujian
        </h2>

        <div className="space-y-3 text-gray-700">
          <div className="flex justify-between">
            <span>Score</span>
            <span className="font-semibold">{hasil.score}</span>
          </div>

          <div className="flex justify-between">
            <span>Jawaban Benar</span>
            <span className="font-semibold">{hasil.correctCount}</span>
          </div>

          <div className="flex justify-between">
            <span>Total Soal</span>
            <span className="font-semibold">{hasil.total}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};

export default ModalHasilUjian;
