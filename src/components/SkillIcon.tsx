import type { SkillItem } from '../data/portfolioData';

interface SkillIconProps {
  id: SkillItem['id'];
}

export function SkillIcon({ id }: SkillIconProps) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
          <path
            d="M7 5L9.4 31.6L20 35L30.6 31.6L33 5H7Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 11.5H13L13.7 18.8H26.1L25.4 26.2L20 27.9L14.6 26.2L14.2 22.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
          <path
            d="M7 5L9.4 31.6L20 35L30.6 31.6L33 5H7Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 11.5H27.5L26.9 18.2H15.2M26.9 18.2L26 26.5L20 28.4L14 26.5L13.6 22.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'scss':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect
            x="5.5"
            y="5.5"
            width="29"
            height="29"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M15 15.5C15 13.5 12.2 13.5 11.2 15.2C10.2 17 15.5 18.8 14.5 21.8C13.6 24.4 9.8 24.2 9.5 21.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M22.8 15.2C21.2 13.8 18.5 14.3 18.2 17.8C17.9 21.3 20.5 23.8 23 22.3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M30.5 15.5C30.5 13.5 27.7 13.5 26.7 15.2C25.7 17 31 18.8 30 21.8C29.1 24.4 25.3 24.2 25 21.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11 28H29"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect
            x="5.5"
            y="5.5"
            width="29"
            height="29"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M17.5 16V26.2C17.5 28.4 16 29.6 14 29.6C12.7 29.6 11.7 29 11.1 28"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M28.5 18.2C27.8 16.8 26.4 16.2 24.8 16.3C22.8 16.4 21.6 17.7 21.6 19.3C21.6 21 22.8 21.8 25.1 22.5C27.5 23.2 28.9 24.1 28.9 26.1C28.9 28.2 27.2 29.6 24.8 29.6C22.7 29.6 21.1 28.6 20.4 27.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
          <ellipse
            cx="20"
            cy="20"
            rx="15.5"
            ry="10"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 24.5L12 16.5H15C16.5 16.5 17.3 17.4 17 19C16.7 20.6 15.6 21.5 14 21.5H11.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.8 22.5L20.3 13.5M19.8 17.5H22.2C23.3 17.5 23.9 18.2 23.7 19.3L23.1 22.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25.5 24.5L27 16.5H30C31.5 16.5 32.3 17.4 32 19C31.7 20.6 30.6 21.5 29 21.5H26.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
          <circle cx="20" cy="20" r="2.6" fill="currentColor" />
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="5.8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="5.8"
            transform="rotate(60 20 20)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="5.8"
            transform="rotate(120 20 20)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}
