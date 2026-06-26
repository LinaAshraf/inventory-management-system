import { useEffect, useState } from 'react';

export default function CodeAnimation() {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Inventory Management System';
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < fullText.length) {
        setDisplayedText(fullText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayedText(fullText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (charIndex === fullText.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (charIndex === 0 && isDeleting) {
        setIsDeleting(false);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, fullText]);

  return (
    <div className="font-mono text-sm text-gray-400">
      <span className="text-green-400">$</span>{' '}
      <span className="text-blue-400">echo</span>{' '}
      <span className="text-yellow-400">"{displayedText}"</span>
      <span className="animate-pulse">|</span>
    </div>
  );
}

