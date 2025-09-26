import { useState, useEffect } from 'react';
import { Typography } from '@mui/material';

interface StreamingTypingProps {
  text: string;
  speed?: number;
}

const StreamingTyping = ({ text, speed = 50 }: StreamingTypingProps) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let index = 0;
    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index === text.length) {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed]);

  return <Typography variant="body1">{displayedText}</Typography>;
};

export default StreamingTyping;
