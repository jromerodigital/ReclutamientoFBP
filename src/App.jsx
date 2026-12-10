import { useState } from 'react';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { StepContact } from './components/StepContact';
import { StepProfile } from './components/StepProfile';
import { StepSchedule } from './components/StepSchedule';
import { StepQuiz, QUIZ_QUESTIONS } from './components/StepQuiz';
import { ConfirmationPass } from './components/ConfirmationPass';
import { AdminPanel } from './components/AdminPanel';
import { submitApplication } from './services/applicationService';

const INITIAL_DATA = {
  fullName: '',
  phone: '',
  email: '',
  role: 'Asesor Comercial - Inmuebles',
  experience: '',
  cvFileName: '',
  cvText: '',
  interviewDateISO: '',
  interviewDateLabel: '',
  interviewTime: '',
  interviewTime24: '',
  quizAnswers: {},
  quizScore: 0,
};

const TOTAL_FORM_STEPS = 4;

export default function App() {
  // step 0 = Welcome, 1..3 = Form steps, 4 = Confirmation
  const [step, setStep] = useState(0);
  const [candidateData, setCandidateData] = useState(INITIAL_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);

  const updateField = (field, value) => {
    setCandidateData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleQuizAnswer = (questionId, optionId) => {
    setCandidateData((prev) => {
      const nextAnswers = { ...prev.quizAnswers, [questionId]: optionId };
      const score = QUIZ_QUESTIONS.reduce(
        (acc, q) => (nextAnswers[q.id] === q.correct ? acc + 1 : acc),
        0
      );
      return { ...prev, quizAnswers: nextAnswers, quizScore: score };
    });
    if (errors.quiz) {
      setErrors((prev) => ({ ...prev, quiz: '' }));
    }
  };

  const validateCurrentStep = () => {
    const nextErrors = {};

    if (step === 1) {
      if (!candidateData.fullName.trim() || candidateData.fullName.trim().length < 3) {
        nextErrors.fullName = 'Ingresa tus nombres y apellidos completos.';
      }
      if (!/^9\d{8}$/.test(candidateData.phone)) {
        nextErrors.phone = 'Ingresa un número celular válido de 9 dígitos (ej. 987654321).';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidateData.email.trim())) {
        nextErrors.email = 'Ingresa un correo electrónico válido.';
      }
    }

    if (step === 3) {
      if (Object.keys(candidateData.quizAnswers).length < QUIZ_QUESTIONS.length) {
        nextErrors.quiz = 'Responde las 5 preguntas para continuar.';
      }
    }

    if (step === 4) {
      if (!candidateData.interviewDateISO) {
        nextErrors.interviewDateISO = 'Selecciona un día para tu entrevista.';
      }
      if (!candidateData.interviewTime) {
        nextErrors.interviewTime = 'Selecciona un horario disponible.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = async () => {
    if (step === 0) {
      setStep(1);
      return;
    }

    if (!validateCurrentStep()) return;

    if (step < TOTAL_FORM_STEPS) {
      setStep((s) => s + 1);
      return;
    }

    // Final step -> submit
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await submitApplication(candidateData);
      setStep(5);
    } catch (err) {
      setSubmitError(err.message || 'No pudimos registrar tu postulación. Intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    setErrors({});
    setSubmitError('');
    setStep((s) => Math.max(0, s - 1));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (step >= 1 && step <= TOTAL_FORM_STEPS && !isSubmitting) {
        handleNext();
      }
    }
  };

  const progressPercent =
    step === 0 ? 0 : step >= 5 ? 100 : Math.round((step / TOTAL_FORM_STEPS) * 100);

  if (showAdmin) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] px-4 sm:px-6">
        <AdminPanel onClose={() => setShowAdmin(false)} />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#FAFAFA] flex flex-col"
      onKeyDown={handleKeyDown}
    >
      {/* Barra de progreso superior delgada */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200/70">
        <div
          className="h-full bg-[#057c3f] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Header minimalista en pasos del formulario */}
      {step >= 1 && step <= TOTAL_FORM_STEPS && (
        <header className="mx-auto flex w-full max-w-xl items-center justify-between px-5 pt-6">
          <img
            src={`${import.meta.env.BASE_URL}logo-fonbienes.png`}
            alt="Fonbienes Perú"
            className="h-7 w-auto object-contain"
          />
          <span className="text-xs font-medium text-slate-400">
            {progressPercent}% completado
          </span>
        </header>
      )}

      {/* Contenedor central */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 py-10 sm:py-14">
        {step === 0 && <WelcomeScreen onStart={() => setStep(1)} />}

        {step === 1 && (
          <StepContact
            data={candidateData}
            errors={errors}
            onChange={updateField}
          />
        )}

        {step === 2 && (
          <StepProfile data={candidateData} onChange={updateField} />
        )}

        {step === 3 && (
          <StepQuiz
            answers={candidateData.quizAnswers}
            errors={errors}
            onAnswer={handleQuizAnswer}
          />
        )}

        {step === 4 && (
          <StepSchedule
            data={candidateData}
            errors={errors}
            onChange={updateField}
          />
        )}

        {step === 5 && <ConfirmationPass data={candidateData} />}

        {submitError && (
          <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {submitError}
          </p>
        )}

        {/* Controles de navegación */}
        {step >= 1 && step <= TOTAL_FORM_STEPS && (
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Atrás
            </button>

            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-slate-400 sm:inline">
                presiona <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[11px]">Enter ↵</kbd>
              </span>
              <button
                type="button"
                onClick={handleNext}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[#057c3f] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#046835] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Agendando...
                  </>
                ) : step === TOTAL_FORM_STEPS ? (
                  <>
                    Confirmar entrevista
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Continuar
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="py-4 text-center">
        <button
          type="button"
          onClick={() => setShowAdmin(true)}
          className="text-xs text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
        >
          Acceso Admin
        </button>
      </footer>
    </div>
  );
}
