import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M215 120.4a83.8 83.8 0 0 1-72.2 82.5c-43.7 9.4-83-18.4-92.4-62.1s18.4-83 62.1-92.4a83.8 83.8 0 0 1 97.4 21.9L170 109.8a36 36 0 1 0-39.7 54.3A35.8 35.8 0 0 0 162.2 148l39-39.1a84.8 84.8 0 0 1 13.8 11.5z"
      />
    </svg>
  );
}
