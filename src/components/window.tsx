import { useRef, type PropsWithChildren } from 'react';

const MIN_WIDTH = 300;
const MIN_HEIGHT = 300;

export const Window = ({ children }: PropsWithChildren) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className='border-border/50 relative aspect-video place-self-center h-[90vh] w-[90vw] overflow-auto rounded-lg border p-2 shadow-lg sm:p-4'
      style={{
        minHeight: MIN_HEIGHT,
        minWidth: MIN_WIDTH,
      }}
    >
      <div className='bg-secondary/20 border-border/50 group h-full select-none overflow-hidden rounded-md border'>
        {children}
      </div>
    </div>
  );
};
