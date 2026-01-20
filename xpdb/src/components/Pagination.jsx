import '../styles/pagination.css'
/**
 * Pagination component to render prev and next buttons for pagination.
 * 
 * @param {number} page - current page number
 * @param {number} totalPages - total number of pages
 * @param {function} onPageChange - callback function to change the page
 */
export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Prev
      </button>
      <span>{page} / {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
