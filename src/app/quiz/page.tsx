
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle } from 'lucide-react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Confetti from 'react-confetti';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';


export default function QuizPage() {
  const { language } = useLanguage();
  const langContent = content[language];
  const quizQuestions = langContent.quizQuestions;
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState<{width: number | undefined, height: number | undefined}>({width: undefined, height: undefined});

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    
    window.addEventListener("resize", handleResize);
    handleResize();
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    setShowExplanation(false);
    setIsCorrect(null);
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    setSelectedAnswer('');
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
      if (score + (selectedAnswer === quizQuestions[currentQuestion].correctAnswer ? 1 : 0) === quizQuestions.length) {
        setShowConfetti(true);
      }
    }
  };

  const handleSubmit = () => {
    const correct = selectedAnswer === quizQuestions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    setShowExplanation(true);
  };
  
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setScore(0);
    setShowResult(false);
    setIsCorrect(null);
    setShowExplanation(false);
    setShowConfetti(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-2xl mx-auto shadow-2xl">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-center">{langContent.quizTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              {showConfetti && windowSize.width && windowSize.height && <Confetti width={windowSize.width} height={windowSize.height} />}
              {showResult ? (
                <div className="text-center">
                  <h3 className="text-2xl font-bold">{langContent.quizCompletedTitle}</h3>
                  <p className="text-lg mt-2">{langContent.quizScore} <span className="font-bold text-primary">{score}</span> / <span className="font-bold">{quizQuestions.length}</span></p>
                  <div className="mt-6">
                     {score === quizQuestions.length ? (
                        <p className="text-green-600 font-semibold text-xl">{langContent.quizResultPerfect}</p>
                     ) : score >= quizQuestions.length / 2 ? (
                        <p className="text-blue-600 font-semibold text-lg">{langContent.quizResultGood}</p>
                     ) : (
                        <p className="text-red-600 font-semibold text-lg">{langContent.quizResultReview}</p>
                     )}
                  </div>
                  <Button onClick={restartQuiz} className="mt-8">
                    {langContent.quizPlayAgainButton}
                  </Button>
                </div>
              ) : (
                <div>
                  <div className="mb-4">
                    <p className="font-semibold text-lg">{currentQuestion + 1}. {quizQuestions[currentQuestion].question}</p>
                  </div>
                  <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3" disabled={showExplanation}>
                    {quizQuestions[currentQuestion].options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                  
                  {showExplanation && (
                    <div className={`mt-4 p-4 rounded-md ${isCorrect ? 'bg-green-100 dark:bg-green-900 border-l-4 border-green-500' : 'bg-red-100 dark:bg-red-900 border-l-4 border-red-500'}`}>
                      <div className="flex items-center">
                         {isCorrect ? <CheckCircle className="h-5 w-5 text-green-500 mr-2" /> : <XCircle className="h-5 w-5 text-red-500 mr-2" />}
                         <p className="font-bold">{isCorrect ? langContent.quizCorrect : langContent.quizIncorrect}</p>
                      </div>
                      <p className="text-sm mt-2">{quizQuestions[currentQuestion].explanation}</p>
                    </div>
                  )}

                  <div className="mt-6 flex justify-end">
                    {showExplanation ? (
                       <Button onClick={handleNext}>
                         {currentQuestion === quizQuestions.length - 1 ? langContent.quizFinishButton : langContent.quizNextButton}
                       </Button>
                    ) : (
                       <Button onClick={handleSubmit} disabled={!selectedAnswer}>
                         {langContent.quizSubmitButton}
                       </Button>
                    )}
                  </div>
                  <div className="mt-4 text-sm text-muted-foreground text-center">
                    {langContent.quizQuestionProgress} {currentQuestion + 1} / {quizQuestions.length}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
