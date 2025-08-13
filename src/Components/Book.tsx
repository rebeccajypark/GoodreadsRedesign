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

interface BookProps {
  book: BookData;
}

const Book = ({ book }: BookProps) => {
  const coverImage = book.book_image;

  return (
    <div className="rounded-lg overflow-hidden">
      {/* Book Cover */}
      <div className="aspect-[3/4] bg-gray-200 flex items-center justify-center w-30">
        {coverImage ? (
          <img
            src={coverImage}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        {/* <div className={`text-center p-4 ${coverImage ? 'hidden' : ''}`}>
          <div className="w-16 h-20 bg-gray-300 mx-auto mb-2 rounded"></div>
          <p className="text-gray-500 text-sm">No cover available</p>
        </div> */}
      </div>
    </div>
  );
};

export default Book;