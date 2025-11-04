import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

type ChildProps = {
  setIsShrinked: React.Dispatch<React.SetStateAction<boolean>>;
};

const ShrinkitForm: React.FC<ChildProps> = ({ setIsShrinked }) => {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShortUrl(null);
    setCopied(false);

    if (!url.match(/^https?:\/\/.+/)) {
      setError('Enter a valid URL (must start with http:// or https://)');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/url/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.shortUrl) throw new Error(data.message || 'Something went wrong');
      setShortUrl(data.shortUrl);
      const history = JSON.parse(localStorage.getItem('shrinkit_history') || '[]');

      // Check if this original URL already exists in history
      const existingIndex = history.findIndex((item: any) => item.original === url);

      if (existingIndex !== -1) {
        // URL already exists, move it to the top
        const existingItem = history.splice(existingIndex, 1)[0];
        history.unshift(existingItem);
      } else {
        // New URL, add it to the top
        history.unshift({ original: url, short: data.shortUrl, time: Date.now() });
      }
      localStorage.setItem('shrinkit_history', JSON.stringify(history.slice(0, 5)));
      setIsShrinked(prev => !prev); // Notify parent about the new shortening
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleCopy = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl).then(() => setCopied(true));
    }
  };

  return (
    <form onSubmit={handleShorten} className="flex flex-col gap-5 mb-6 shadow-md rounded-xl p-6 bg-white/70 backdrop-blur-md border border-cyan-100">
      <TextField
        fullWidth
        label="Paste your URL"
        placeholder="https://example.com"
        value={url}
        onChange={e => setUrl(e.target.value)}
        disabled={loading}
        variant="outlined"
        size="medium"
        className="bg-white rounded-xl"
        sx={{
          '& .MuiOutlinedInput-root': {
            '&.Mui-focused fieldset': {
              borderColor: '#14b8a6',
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#14b8a6',
          },
        }}
      />
      <Button
        variant="contained"
        type="submit"
        disabled={loading}
        className="h-12 rounded-lg font-bold tracking-wide"
        sx={{ 
          background: 'linear-gradient(to right, #0891b2, #0d9488, #49fab9ff)',
          '&:hover': {
            background: 'linear-gradient(to right, #097b97ff, #0e8178ff, #40dca3ff)',
          },
          boxShadow: '0 4px 12px rgba(6, 182, 212, 0.3)',
        }}
      >
        {loading ? <CircularProgress size={28} color="inherit" /> : 'Shorten'}
      </Button>
      {shortUrl && (
        <Alert
          icon={false}
          severity="success"
          className="bg-cyan-50 flex items-center justify-between border border-cyan-200"
          action={
            <Button 
              onClick={handleCopy} 
              size="small" 
              startIcon={<ContentCopyIcon />}
              sx={{ color: '#0891b2' }}
            >
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          }
        >
          <strong className="text-cyan-700 font-medium">{shortUrl}</strong>
        </Alert>
      )}
      {error && (
        <Alert severity="error" className="bg-orange-50 text-orange-800 border border-orange-200">
          {error}
        </Alert>
      )}
    </form>
  );
};

export default ShrinkitForm;


// import React, { useState } from 'react';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import CircularProgress from '@mui/material/CircularProgress';
// import Alert from '@mui/material/Alert';
// import ContentCopyIcon from '@mui/icons-material/ContentCopy';

// const ShrinkitForm: React.FC = () => {
//   const [url, setUrl] = useState('');
//   const [shortUrl, setShortUrl] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [copied, setCopied] = useState(false);

//   const handleShorten = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     setShortUrl(null);
//     setCopied(false);

//     if (!url.match(/^https?:\/\/.+/)) {
//       setError('Enter a valid URL (must start with http:// or https://)');
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(`${import.meta.env.VITE_API_URL}/url/shorten`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ url: url.trim() }),
//       });
//       const data = await res.json();
//       console.log("Data:", data);
//       if (!res.ok || !data.shortUrl) throw new Error(data.message || 'Something went wrong');
//       setShortUrl(data.shortUrl);
//       const history = JSON.parse(localStorage.getItem('shrinkit_history') || '[]');
//       history.unshift({ original: url, short: data.shortUrl, time: Date.now() });
//       localStorage.setItem('shrinkit_history', JSON.stringify(history.slice(0, 5)));
//     } catch (err: any) {
//       setError(err.message);
//     }
//     setLoading(false);
//   };

//   const handleCopy = () => {
//     if (shortUrl) {
//       navigator.clipboard.writeText(shortUrl).then(() => setCopied(true));
//     }
//   };

//   return (
//     <form onSubmit={handleShorten} className="flex flex-col gap-5 mb-6 shadow-md rounded-xl p-6 bg-white/70 backdrop-blur-md">
//       <TextField
//         fullWidth
//         label="Paste your URL"
//         placeholder="https://example.com"
//         value={url}
//         onChange={e => setUrl(e.target.value)}
//         disabled={loading}
//         variant="outlined"
//         size="medium"
//         className="bg-white rounded-xl"
//       />
//       <Button
//         variant="contained"
//         type="submit"
//         disabled={loading}
//         className="h-12 rounded-lg font-bold tracking-wide"
//         sx={{ 
//           background: 'linear-gradient(to top right, #6366f1, #2dd4bf)',
//           '&:hover': {
//             background: 'linear-gradient(to top right, #4f46e5, #14b8a6)',
//           }
//         }}
//       >
//         {loading ? <CircularProgress size={28} color="inherit" /> : 'Shorten'}
//       </Button>
//       {shortUrl && (
//         <Alert
//           icon={false}
//           severity="success"
//           className="bg-teal-100 text-teal-800 flex items-center justify-between"
//           action={
//             <Button onClick={handleCopy} size="small" startIcon={<ContentCopyIcon />}>
//               {copied ? 'Copied!' : 'Copy'}
//             </Button>
//           }
//         >
//           <strong className="text-teal-700 font-medium">{shortUrl}</strong>
//         </Alert>
//       )}
//       {error && (
//         <Alert severity="error" className="bg-rose-100 text-rose-800">
//           {error}
//         </Alert>
//       )}
//     </form>
//   );
// };

// export default ShrinkitForm;
