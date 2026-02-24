import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../types';

interface QuizProps {
    onComplete: (score: number) => void;
    onBack: () => void;
    onMoodChange: (mood: 'neutral' | 'happy' | 'sad') => void;
}

type AnswerState = 'idle' | 'selected' | 'verifying' | 'revealed';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const AUTO_ADVANCE_MS = 4000;

export const Quiz: React.FC<QuizProps> = ({ onComplete, onBack, onMoodChange }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [answerState, setAnswerState] = useState<AnswerState>('idle');
    const [score, setScore] = useState(0);
    const [feedbackText, setFeedbackText] = useState('');

    const question = QUIZ_QUESTIONS[currentIndex];
    const isLast = currentIndex === QUIZ_QUESTIONS.length - 1;
    const progressPct = Math.round((currentIndex / QUIZ_QUESTIONS.length) * 100);

    // Reset per-question state when question changes
    useEffect(() => {
        setSelectedOption(null);
        setAnswerState('idle');
        setFeedbackText('');
        onMoodChange('neutral');
    }, [currentIndex]);

    const handleConfirm = useCallback(() => {
        if (selectedOption === null || answerState !== 'selected') return;

        setAnswerState('verifying');
        onMoodChange('neutral');

        // Wait 3 seconds before revealing the result
        setTimeout(() => {
            const isCorrect = selectedOption === question.correctAnswer;
            const newScore = isCorrect ? score + 1 : score;

            setAnswerState('revealed');
            setFeedbackText(isCorrect ? 'Correct! Well done.' : 'Oops! Good try.');
            onMoodChange(isCorrect ? 'happy' : 'sad');

            if (isCorrect) setScore(newScore);

            // Give them 2 seconds to read the feedback before moving on
            setTimeout(() => {
                if (isLast) {
                    onComplete(newScore);
                } else {
                    setCurrentIndex(i => i + 1);
                }
            }, 2000);
        }, 3000);
    }, [selectedOption, answerState, question, score, isLast, onComplete, onMoodChange]);

    const getOptionStyle = (idx: number) => {
        if (answerState === 'idle' || answerState === 'selected' || answerState === 'verifying') {
            if (selectedOption === idx) {
                return `border-gold-primary bg-gold-primary/10 scale-[1.02] ring-2 ring-gold-primary/20 shadow-xl shadow-gold-primary/5 ${answerState === 'verifying' ? 'animate-pulse' : ''}`;
            }
            return 'border-white/5 bg-forest-alt hover:border-gold-primary/30 hover:bg-forest-alt/60 cursor-pointer';
        }
        // State: revealed
        if (idx === question.correctAnswer) {
            return 'border-gold-primary bg-gold-primary/20 shadow-lg shadow-gold-primary/10';
        }
        if (idx === selectedOption && idx !== question.correctAnswer) {
            return 'border-red-900/50 bg-red-900/10';
        }
        return 'border-white/5 bg-forest-alt/30 opacity-40 blur-[0.5px]';
    };

    return (
        <div className="min-h-screen bg-forest-night pt-20 pb-16 px-4 md:px-8 flex flex-col items-center relative overflow-hidden">
            {/* Architectural Frame */}
            <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

            <div className="w-full max-w-3xl relative z-10">

                {/* Back */}
                <button
                    onClick={onBack}
                    className="text-gold-soft/40 hover:text-gold-primary mb-8 font-sans text-xs font-medium transition-all uppercase tracking-widest"
                >
                    ← Back to Details
                </button>

                {/* Progress bar */}
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-3">
                        <span className="font-sans font-medium text-[10px] tracking-[0.3em] uppercase text-gold-primary">
                            Phase {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                        </span>
                        <span className="font-serif italic text-gold-soft/40 text-sm tracking-wide">{progressPct}% Complete</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gold-primary rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(194,161,74,0.3)]"
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>
                </div>

                {/* Question Card */}
                <div className="bg-forest-card backdrop-blur-3xl rounded-sm border border-white/5 shadow-2xl p-8 md:p-14 mb-8 relative overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />

                    {/* Question */}
                    <p className="font-display font-medium text-gold-header text-2xl md:text-4xl min-h-[100px] mb-12 leading-tight relative z-10">
                        {question.question}
                    </p>

                    {/* Options grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                        {question.options.map((opt, idx) => (
                            <button
                                key={idx}
                                disabled={answerState === 'revealed'}
                                onClick={() => {
                                    if (answerState === 'revealed') return;
                                    setSelectedOption(idx);
                                    setAnswerState('selected');
                                }}
                                className={`flex items-center gap-5 p-5 rounded-sm border text-left transition-all duration-300 ${getOptionStyle(idx)}`}
                            >
                                {/* Letter circle */}
                                <div className={`w-9 h-9 rounded-sm flex items-center justify-center font-sans font-bold text-xs tracking-tighter shrink-0 transition-all duration-500 ${answerState === 'revealed' && idx === question.correctAnswer
                                    ? 'bg-gold-primary text-forest-night'
                                    : answerState === 'revealed' && idx === selectedOption
                                        ? 'bg-red-500 text-white'
                                        : selectedOption === idx
                                            ? 'bg-gold-primary text-forest-night shadow-lg shadow-gold-primary/20'
                                            : 'bg-white/5 text-gold-soft/40 border border-white/5'
                                    }`}>
                                    {answerState === 'revealed' && idx === question.correctAnswer
                                        ? <Check size={16} strokeWidth={3} />
                                        : answerState === 'revealed' && idx === selectedOption && idx !== question.correctAnswer
                                            ? <X size={16} strokeWidth={3} />
                                            : OPTION_LETTERS[idx]}
                                </div>
                                <span className="font-serif italic text-lg text-gold-soft transition-colors">{opt}</span>
                            </button>
                        ))}
                    </div>

                    {/* Feedback text */}
                    {answerState === 'revealed' && (
                        <p className={`mt-10 text-center font-serif italic text-xl animate-fade-in ${selectedOption === question.correctAnswer ? 'text-gold-primary' : 'text-red-400'
                            }`}>
                            {feedbackText}
                        </p>
                    )}
                </div>

                {/* Confirm & Next button / Verifying state */}
                {answerState !== 'revealed' && (
                    <button
                        onClick={handleConfirm}
                        disabled={selectedOption === null || answerState === 'verifying'}
                        className={`w-full py-5 rounded-sm font-display font-medium text-xl flex items-center justify-center gap-4 transition-all duration-500 active:scale-[0.98] ${answerState === 'verifying'
                            ? 'bg-white/5 text-white/20'
                            : selectedOption !== null
                                ? 'bg-gold-primary text-forest-night shadow-2xl shadow-gold-primary/10 hover:-translate-y-1 hover:bg-gold-soft'
                                : 'bg-white/5 text-white/10 cursor-not-allowed'
                            }`}
                    >
                        {answerState === 'verifying' ? (
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-white/10 border-t-gold-primary rounded-full animate-spin" />
                                <span className="text-sm uppercase tracking-[0.2em] font-sans">Analyzing Data...</span>
                            </div>
                        ) : (
                            <>
                                <span className="tracking-wide">{isLast ? 'Complete Mission' : 'Verify & Proceed'}</span>
                                <ArrowRight size={22} className="opacity-60" />
                            </>
                        )}
                    </button>
                )}

                {/* Auto-advancing indicator */}
                {answerState === 'revealed' && (
                    <div className="flex justify-center mt-6">
                        <div className="flex items-center gap-3 text-gold-soft/20 font-sans text-[10px] font-medium uppercase tracking-[0.3em]">
                            <div className="w-4 h-4 border-2 border-white/5 border-t-gold-primary rounded-full animate-spin" />
                            {isLast ? 'Preparing Certificate...' : 'Initializing Next Phase...'}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
