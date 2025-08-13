import { useState, useEffect } from 'react';
import axios from 'axios';
import Book from './Book.tsx';

interface BookData {
  book_image: string;
  book_image_height: number;
  book_image_width: number;
  book_url: string;
  description: string;
  google_book_id: string;
  publisher: string;
  published_date: string;
}

const Landing = () => {
  const [books, setBooks] = useState<BookData[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('fiction');
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);

    // const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
    const apiKey = import.meta.env.VITE_NYT_API_KEY;
    if (!apiKey || apiKey === 'your_api_key_here') {
      setError('Google Books API key not configured. Please check your environment variables.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=${apiKey}`
      );
      //`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&orderBy=newest&key=${apiKey}`

      if (response.data.results.lists) {
        setBooks([
            ...response.data.results.lists[0].books,
            ...response.data.results.lists[1].books,
            ...response.data.results.lists[2].books
        ])
      }
    //   setBooks(response.data.results.lists[0].books || []);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to fetch books. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(searchQuery);
  }, []);

  return (
    <div className="flex flex-wrap gap-4">
        {
            books.map(book => (
                <Book book={book} />
            ))
        }
    </div>
  );
};

export default Landing;