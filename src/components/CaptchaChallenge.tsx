import React, { useEffect, useState } from 'react';
import { RefreshCw, Check } from 'lucide-react';
import { Button } from './ui/Button';
interface CaptchaChallengeProps {
  onVerify: (token: string) => void;
  onError?: (error: string) => void;
}
export function CaptchaChallenge({
  onVerify,
  onError
}: CaptchaChallengeProps) {
  const [challenge, setChallenge] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  useEffect(() => {
    generateChallenge();
  }, []);
  const generateChallenge = () => {
    // Generate a simple math challenge
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operators = ['+', '-', '×'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    setChallenge(`${num1} ${operator} ${num2}`);
    setUserInput('');
    setIsVerified(false);
  };
  const calculateAnswer = (challenge: string): number => {
    const parts = challenge.split(' ');
    const num1 = parseInt(parts[0]);
    const operator = parts[1];
    const num2 = parseInt(parts[2]);
    switch (operator) {
      case '+':
        return num1 + num2;
      case '-':
        return num1 - num2;
      case '×':
        return num1 * num2;
      default:
        return 0;
    }
  };
  const handleVerify = () => {
    const correctAnswer = calculateAnswer(challenge);
    const userAnswer = parseInt(userInput);
    if (userAnswer === correctAnswer) {
      setIsVerified(true);
      // Generate a simple token (in production, this would be from the server)
      const token = btoa(`captcha-${Date.now()}-${Math.random()}`);
      onVerify(token);
    } else {
      onError?.('Incorrect answer. Please try again.');
      generateChallenge();
    }
  };
  return <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
            {isVerified ? <Check className="w-5 h-5 text-green-600 dark:text-green-400" /> : <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                ?
              </span>}
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {isVerified ? 'Verified' : "Verify you're human"}
          </span>
        </div>
        {!isVerified && <button onClick={generateChallenge} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors" title="New challenge">
            <RefreshCw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>}
      </div>

      {!isVerified && <div className="space-y-3">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              What is:
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {challenge} = ?
            </p>
          </div>

          <div className="flex gap-2">
            <input type="number" value={userInput} onChange={e => setUserInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleVerify()} placeholder="Your answer" className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            <Button onClick={handleVerify} disabled={!userInput}>
              Verify
            </Button>
          </div>
        </div>}

      {isVerified && <div className="text-center py-2">
          <p className="text-sm text-green-600 dark:text-green-400 font-medium">
            ✓ Successfully verified
          </p>
        </div>}
    </div>;
}