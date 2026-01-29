import axios from "axios";
import { useEffect, useState } from "react";
import ModalHasilUjian from "../component/ModalHasilUjian";
import { useNavigate, useParams } from "react-router-dom";

const DaftarUjian = () => {
  const [questions, setQuestions] = useState([]);
  const [duration, setDuration] = useState(0);
  const [totalSoal, setTotalSoal] = useState(0);
  const [title, setTitle] = useState("");
  const [answers, setAnswers] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [hasilUjian, setHasilUjian] = useState({});
  const navigate = useNavigate();
  const { idUser } = useParams();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get("http://103.59.94.67:8011/exams", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const exam = response.data[0];

        setTitle(exam.title);
        setDuration(exam.durationMinutes);
        setTotalSoal(exam.questionCount);
        setQuestions(exam.questions);
      } catch (error) {
        console.error(error);
      }
    };

    getData();
  }, [token]);

  const handleChange = (questionId, type, value, optionIndex = null) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        optionIndex: type === "multiple_choice" ? optionIndex : null,
        textAnswer: type === "essay" ? value : null,
      },
    }));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        answers: Object.keys(answers).map((key) => ({
          questionId: Number(key),
          optionIndex: answers[key].optionIndex,
          textAnswer: answers[key].textAnswer,
        })),
      };

      const response = await axios.post(
        `http://103.59.94.67:8011/exams/${idUser}/submit`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      setHasilUjian(response.data);
      setShowModal(true);
    } catch (error) {
      console.error(error);
      alert("Gagal submit jawaban");
    }
  };

  const handleExit = () => {
    navigate("/");
    localStorage.removeItem("token");
  };

  return (
    <>
      <ModalHasilUjian
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        hasil={hasilUjian}
      />
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
          <div className="mb-6 border-b pb-4">
            <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
            <p className="text-sm text-gray-600 mt-1">
              Durasi: {duration} menit · Total Soal: {totalSoal}
            </p>
          </div>

          <div className="space-y-6">
            {questions.map((q, index) => (
              <div key={q.id} className="border rounded-lg p-4">
                <p className="font-semibold text-gray-800 mb-3">
                  {index + 1}. {q.text}
                </p>

                {q.type === "multiple_choice" && (
                  <div className="space-y-2">
                    {q.options.map((opt, i) => (
                      <label
                        key={i}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          checked={answers[q.id]?.optionIndex === i}
                          onChange={() =>
                            handleChange(q.id, "multiple_choice", opt, i)
                          }
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "essay" && (
                  <textarea
                    rows="4"
                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Tulis jawaban Anda di sini..."
                    value={answers[q.id]?.textAnswer || ""}
                    onChange={(e) =>
                      handleChange(q.id, "essay", e.target.value)
                    }
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 text-right">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Jawaban
            </button>
            <button
              onClick={handleExit}
              className="bg-blue-600 text-white px-6 py-2 ms-2 rounded-lg hover:bg-blue-700 transition"
            >
              Keluar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DaftarUjian;
