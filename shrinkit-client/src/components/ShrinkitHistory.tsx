import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, IconButton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

type HistoryItem = {
  original: string;
  short: string;
  time: number;
};

type ChildProps = {
  isShrinked: boolean;
};

const ShrinkitHistory: React.FC<ChildProps> = ({isShrinked}) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    const hist: HistoryItem[] = JSON.parse(localStorage.getItem('shrinkit_history') || '[]');
    setHistory(hist);
    console.log(hist);
  }, [isShrinked]);

  const handleCopy = (short: string, idx: number) => {
    navigator.clipboard.writeText(short).then(() => setCopiedIdx(idx));
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  if (!history.length) return null;

  return (
    <div>
      <Typography 
        variant="h6" 
        className="mt-2 mb-3 font-semibold"
        sx={{
          fontWeight: 700,
          background: 'linear-gradient(to right, #0891b2, #14b8a6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          mb: 2,
          letterSpacing: '-0.025em',
        }}
      >
        Recent Links
      </Typography>
      <div className="flex flex-col gap-3">
        {history.map((item, idx) => (
          <Card 
            key={item.time} 
            className="transition-all hover:shadow-lg bg-white/80 border border-cyan-100 hover:border-orange-200"
            sx={{
              '&:hover': {
                transform: 'translateY(-2px)',
              },
            }}
          >
            <CardContent className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <Typography variant="body2" className="text-teal-700 truncate font-mono font-semibold">
                  {item.short}
                </Typography>
                <div className="flex items-center gap-1">
                  <IconButton 
                    size="small" 
                    onClick={() => handleCopy(item.short, idx)}
                    sx={{ 
                      color: '#0891b2',
                      '&:hover': { 
                        backgroundColor: '#ecfeff' 
                      } 
                    }}
                  >
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                  {copiedIdx === idx && (
                    <span className="text-xs text-emerald-600 font-medium">Copied!</span>
                  )}
                </div>
              </div>
              <Typography variant="caption" className="text-teal-600 truncate">
                {item.original}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ShrinkitHistory;


// import React, { useEffect, useState } from 'react';
// import { Card, CardContent, Typography, IconButton } from '@mui/material';
// import ContentCopyIcon from '@mui/icons-material/ContentCopy';

// type HistoryItem = {
//   original: string;
//   short: string;
//   time: number;
// };

// const ShrinkitHistory: React.FC = () => {
//   const [history, setHistory] = useState<HistoryItem[]>([]);
//   const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

//   useEffect(() => {
//     const hist: HistoryItem[] = JSON.parse(localStorage.getItem('shrinkit_history') || '[]');
//     setHistory(hist);
//     console.log(hist);
//   }, []);

//   const handleCopy = (short: string, idx: number) => {
//     navigator.clipboard.writeText(short).then(() => setCopiedIdx(idx));
//     setTimeout(() => setCopiedIdx(null), 1500);
//   };

//   if (!history.length) return null;

//   return (
//     <div>
//       <Typography variant="h6" className="mt-2 mb-3 font-semibold text-indigo-700 font-bold"
//         sx={{
//                 fontWeight: 700,
//                 WebkitBackgroundClip: 'text',
//                 backgroundClip: 'text',
//                 mb: 1.5,
//                 letterSpacing: '-0.025em',
//               }}
//       >
//         Recent Links
//       </Typography>
//       <div className="flex flex-col gap-3">
//         {history.map((item, idx) => (
//           <Card key={item.time} className="transition-shadow hover:shadow-lg bg-white/80">
//             <CardContent className="flex flex-col gap-1">
//               <div className="flex items-center justify-between">
//                 <Typography variant="body2" className="text-teal-700 truncate font-mono">
//                   {item.short}
//                 </Typography>
//                 <IconButton size="small" onClick={() => handleCopy(item.short, idx)}>
//                   <ContentCopyIcon fontSize="small" />
//                 </IconButton>
//                 {copiedIdx === idx && (
//                   <span className="ml-2 text-xs text-green-700">Copied!</span>
//                 )}
//               </div>
//               <Typography variant="caption" className="text-slate-500 truncate">
//                 {item.original}
//               </Typography>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ShrinkitHistory;
