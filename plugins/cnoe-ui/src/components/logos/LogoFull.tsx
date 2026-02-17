import React from 'react';
import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    height: 40,
  },
  icon: {
    width: 32,
    height: 32,
  },
  text: {
    display: 'flex',
    flexDirection: 'column' as const,
    lineHeight: 1.1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 700,
    fontFamily: '"DM Sans", sans-serif',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    color: '#8B8DFF',
    fontSize: 10,
    fontWeight: 500,
    fontFamily: '"DM Sans", sans-serif',
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
  },
});

export const LogoFull = () => {
  const classes = useStyles();
  return (
    <div className={classes.root}>
      <svg className={classes.icon} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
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
      <div className={classes.text}>
        <span className={classes.title}>Compass</span>
        <span className={classes.subtitle}>Global Payments</span>
      </div>
    </div>
   );
};