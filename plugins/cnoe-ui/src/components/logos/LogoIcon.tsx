import React from 'react';
import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  svg: {
    width: 28,
    height: 28,
  },
});

export const LogoIcon = () => {
  const classes = useStyles();
  return (
    <svg className={classes.svg} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" stroke="#262AFF" strokeWidth="2.5" fill="none" />
      <circle cx="20" cy="20" r="3" fill="#262AFF" />
      <path d="M20 5 L20 15" stroke="#262AFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 25 L20 35" stroke="#5B5EFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 20 L15 20" stroke="#5B5EFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 20 L35 20" stroke="#262AFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M9.4 9.4 L15.8 15.8" stroke="#5B5EFF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24.2 24.2 L30.6 30.6" stroke="#5B5EFF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.4 30.6 L15.8 24.2" stroke="#5B5EFF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24.2 15.8 L30.6 9.4" stroke="#5B5EFF" strokeWidth="1.5" strokeLinecap="round" />
      <polygon points="20,2 22,8 18,8" fill="#262AFF" />
    </svg>
   );
};