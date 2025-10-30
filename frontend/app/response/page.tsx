'use client';

import { useState } from 'react';
import { createResponse } from '@/lib/api';

export default function ResponseFormPage() {
  const [currentStep, setCurrentStep] = useState(3);
  const [selectedRating, setSelectedRating] = useState('Satisfied');
  const [formData, setFormData] = useState({
    survey_id: 1,
    participant_name: '',
    participant_email: '',
    participant_age: 0,
    participant_gender: '',
    response_data: {},
  });

  const progress = (currentStep / 5) * 100;

  const handleSubmit = async () => {
    try {
      const response = await createResponse({
        ...formData,
        response_data: { rating: selectedRating },
        completed: true,
      });
      console.log('Response submitted:', response);
      alert('Thank you! Your response has been submitted.');
    } catch (error) {
      console.error('Error submitting response:', error);
      alert('Error submitting response. Please try again.');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Background Gradient Glow */}
      <div className="absolute -top-1/4 left-0 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl animate-[spin_20s_linear_infinite] opacity-50"></div>
      <div className="absolute -bottom-1/4 right-0 w-1/2 h-1/2 bg-purple-500/20 rounded-full blur-3xl animate-[spin_25s_linear_infinite_reverse] opacity-50"></div>

      {/* Main Wizard Container */}
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Progress</p>
            <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{Math.round(progress)}%</p>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800/50">
            <div className="h-2 rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Glassmorphic Card */}
        <div className="relative w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-black/30 p-6 sm:p-8 shadow-2xl shadow-primary/10 backdrop-blur-lg">
          <header className="mb-8">
            {/* Breadcrumbs / Step Indicator */}
            <div className="flex flex-wrap gap-2 items-center text-sm font-medium">
              <a className="text-gray-500 dark:text-gray-400 hover:text-primary cursor-pointer">Personal</a>
              <span className="text-gray-400 dark:text-gray-500">/</span>
              <a className="text-gray-500 dark:text-gray-400 hover:text-primary cursor-pointer">Experience</a>
              <span className="text-gray-400 dark:text-gray-500">/</span>
              <span className="text-gray-900 dark:text-white font-bold">Feedback</span>
              <span className="text-gray-400 dark:text-gray-500">/</span>
              <span className="text-gray-500 dark:text-gray-400">Suggestions</span>
              <span className="text-gray-400 dark:text-gray-500">/</span>
              <span className="text-gray-500 dark:text-gray-400">Final</span>
            </div>

            {/* Headline Text */}
            <h1 className="text-gray-900 dark:text-white tracking-tight text-3xl sm:text-4xl font-bold leading-tight pt-4">
              How would you rate your overall experience?
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Your feedback helps us improve our platform for everyone.
            </p>
          </header>

          <main>
            {/* Radio List */}
            <div className="flex flex-col gap-3">
              {['Very Unsatisfied', 'Unsatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'].map((rating) => (
                <label
                  key={rating}
                  className={`flex cursor-pointer items-center gap-4 rounded-lg border-2 border-solid p-4 transition-all hover:border-primary dark:hover:border-primary focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/50 ${
                    selectedRating === rating
                      ? 'border-primary bg-primary/10 dark:bg-primary/20'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="experience-rating"
                    value={rating}
                    checked={selectedRating === rating}
                    onChange={(e) => setSelectedRating(e.target.value)}
                    className="h-5 w-5 appearance-none border-2 border-gray-400 dark:border-gray-600 bg-transparent rounded-full checked:bg-primary checked:border-primary focus:outline-none focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="text-base font-medium text-gray-800 dark:text-gray-200">{rating}</span>
                </label>
              ))}
            </div>
          </main>

          <footer className="mt-8 pt-6 border-t border-gray-200/80 dark:border-gray-700/60">
            {/* Button Group */}
            <div className="flex flex-col-reverse sm:flex-row gap-3 justify-between items-center">
              <button
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                className="flex w-full sm:w-auto items-center justify-center rounded-lg h-12 px-5 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-base font-bold leading-normal transition-colors hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                <span className="material-symbols-outlined mr-2">arrow_back</span>
                <span className="truncate">Previous</span>
              </button>
              <button
                onClick={() => {
                  if (currentStep < 5) {
                    setCurrentStep(currentStep + 1);
                  } else {
                    handleSubmit();
                  }
                }}
                className="flex w-full sm:w-auto items-center justify-center rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal shadow-lg shadow-primary/30 transition-transform hover:scale-105"
              >
                <span className="truncate">{currentStep < 5 ? 'Next' : 'Submit'}</span>
                <span className="material-symbols-outlined ml-2">
                  {currentStep < 5 ? 'arrow_forward' : 'check_circle'}
                </span>
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
